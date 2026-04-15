import React, { useCallback, useEffect, useState } from 'react';
import { BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import Table from '@/components/table';
import { useLoading } from '@/hooks';
import BaseModalButton from '@/components/baseModalButton';
import SubmitModalButton from './submitModalButton';
import HardDiskUpdateButton from './hardDiskUpdateButton';
import CopySubmitModalButton from './copySubmitModalButton';
import { columns } from './data';
import { getPermission } from '@/utils/tools';

const Index = () => {
    const [activeKey, setActiveKey] = useState<string>('233');
    const [loading, withLoading] = useLoading();
    const [dataSource, setDataSource] = useState<ObjType[]>([]);
    const [listData, setListData] = useState<TableListType>();
    const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
    const [selectedRows, setSelectedRows] = useState<ObjType[]>([]);
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({
        p_release: {},
    });

    // 待释放列表
    const getCopyList = useCallback(async () => {
        try {
            const res = await request.post(apiMap.dataCopyList + activeKey, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            const { status, data } = res;
            if (status.value === 200) {
                const dataArr = data.result.map((item: ObjType) => {
                    return {
                        id: item.p_release.id,
                        content: item.p_release.content,
                        contract_num: item.o_proposaltask.contract_num,
                        customer_name: item.o_proposaltask.customer_name,
                        sale_man: item.o_proposaltask.sale_man,
                        task_code: item.o_proposaltask.task_code,
                        settlement_code: item.p_settlement.settlement_code,
                        storage_codes: item.o_proposaltask.storage_codes,
                        name_cn: item.m_productline.name_cn,
                        analysis_credit_amount: item.m_contract.analysis_credit_amount,
                        data_free_credit_amount: item.m_contract.data_free_credit_amount,
                        disk_code: item.p_oasend.disk_code,
                        disk_type: item.p_oasend.disk_type,
                        operate_user_name: item.pl_operaterecord.operate_user_name,
                        operate_time: item.pl_operaterecord.operate_time,
                        address: item.p_oasend.address,
                    };
                });
                setDataSource(dataArr);
                setListData(data);
            }
        } catch (err) {
            console.log(err);
        }
    }, [pagesObj, requestParams, activeKey]);

    const downloadList = async () => {
        try {
            const { status, data } = await request.post(apiMap.exportReleaseList + activeKey, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            if (status.value === 200) {
                window.open(data.url, '_self');
            }
        } catch (err) {
            console.log(err);
        }
    };

    const tabChange = useCallback((key: string) => {
        setActiveKey(key);
        setSelectedRowKeys([]);
        setSelectedRows([]);
        setPagesObj({
            page: 1,
            size: 100,
        });
        setRequestParams({ p_release: {} });
    }, []);

    const onSelectChange = useCallback((selectedRowKeys: any, selectedRows: any) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(selectedRows);
    }, []);

    const tabItems = [
        {
            key: '233',
            label: '待拷贝',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns('1')}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getCopyList}
                    onDownload={downloadList}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={'bottom'}
                    dataSource={dataSource}
                    scroll={{ x: 1800, y: screen.availHeight - 480 }}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                >
                    {getPermission('pms_operation_data_copy_submit') && (
                        <SubmitModalButton
                            selectedRows={selectedRows}
                            ids={selectedRowKeys}
                            refreshList={getCopyList}
                        />
                    )}
                </Table>
            ),
        },
        {
            key: '234',
            label: '拷贝中',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns('2')}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getCopyList}
                    onDownload={downloadList}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={'bottom'}
                    dataSource={dataSource}
                    scroll={{ x: 1000, y: screen.availHeight - 480 }}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                >
                    {getPermission('pms_operation_data_copy_submit') && (
                        <CopySubmitModalButton
                            selectedRows={selectedRows}
                            ids={selectedRowKeys}
                            refreshList={getCopyList}
                        />
                    )}
                    {getPermission('pms_operation_data_copy_diskChange') && (
                        <HardDiskUpdateButton ids={selectedRowKeys} />
                    )}
                </Table>
            ),
        },
        {
            key: '235',
            label: '已拷贝',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns('2')}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getCopyList}
                    onDownload={downloadList}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={'bottom'}
                    dataSource={dataSource}
                    scroll={{ x: 1000, y: screen.availHeight - 480 }}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                />
            ),
        },
    ];

    useEffect(() => {
        withLoading(getCopyList());
    }, [activeKey, pagesObj, requestParams]);

    return (
        <div className="global-container">
            <BaseTabs activeKey={activeKey} onChange={tabChange} items={tabItems} />
        </div>
    );
};

export default Index;
