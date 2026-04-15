import React, { useCallback, useEffect, useState } from 'react';
import { BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import Table from '@/components/table';
import { useLoading } from '@/hooks';
import UpdateReleaseMethodButton from './updateReleaseMethodButton';
import AddLinkButton from './addLinkButton';
import BaseModalButton from '@/components/baseModalButton';
import SendEmail from './sendEmail';
import { columns } from './data';
import { getPermission } from '@/utils/tools';

const Index = () => {
    const [activeKey, setActiveKey] = useState<string>('230');
    const [loading, withLoading] = useLoading();
    const [dataSource, setDataSource] = useState<ObjType[]>([]);
    const [listData, setListData] = useState<TableListType>();
    const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
    const [selectedRows, setSelectedRows] = useState<ObjType[]>([]);
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({});

    // 待释放列表
    const getReviewList = useCallback(async () => {
        try {
            const res = await request.post(apiMap.getDataReleaseList + activeKey, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            const { status, data } = res;
            if (status.value === 200) {
                const dataArr = data.result.map((item: ObjType) => {
                    return {
                        id: item.p_release.id,
                        status: item.p_release.status,
                        content: item.p_release.content,
                        result_type: item.p_release.result_type,
                        data_type: item.p_release.data_type,
                        is_cloud: item.o_proposalanalysis.is_cloud,
                        contract_num: item.o_proposaltask.contract_num,
                        customer_name: item.o_proposaltask.customer_name,
                        sale_man: item.m_contract.sale_man,
                        task_code: item.o_proposaltask.task_code,
                        settlement_code: item.p_settlement.settlement_code,
                        storage_codes: item.o_proposaltask.storage_codes,
                        name_cn: item.m_productline.name_cn,
                        analysis_credit_amount: item.m_contract.analysis_credit_amount,
                        data_free_credit_amount: item.m_contract.data_free_credit_amount,
                        operate_user_name: item.pl_operaterecord.operate_user_name,
                        operate_time: item.pl_operaterecord.operate_time,
                        completion_amount: item.completion_amount,
                        rec_amt: item.rec_amt,
                        completion_time: item.completion_time,
                        sale_area: item.sale_area,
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
        setPagesObj({
            page: 1,
            size: 100,
        });
        setRequestParams({});
    }, []);

    const onSelectChange = (selectedRowKeys: any, rows: ObjType[]) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(rows);
    };

    const tabItems = [
        {
            key: '230',
            label: '待释放',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns('1')}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getReviewList}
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
                    {getPermission('pms_operation_data_release_submit') && (
                        <SendEmail ids={selectedRowKeys} selectedRows={selectedRows} />
                    )}
                    {getPermission('pms_operation_data_release_modifyType') && (
                        <UpdateReleaseMethodButton
                            selectedKeys={selectedRowKeys}
                            refreshList={() => getReviewList()}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}
                    {getPermission('pms_operation_data_release_addLink') && (
                        <AddLinkButton
                            selectedKeys={selectedRowKeys}
                            refreshList={() => getReviewList()}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}
                </Table>
            ),
        },
        {
            key: '231',
            label: '已释放',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns('2')}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getReviewList}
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
                    {getPermission('pms_operation_data_release_reRelease') && (
                        <BaseModalButton
                            selectedKeys={selectedRowKeys}
                            buttonName={'重新释放'}
                            buttonType={'success'}
                            buttonIcon={'icon-release'}
                            modalTitle={'重新释放'}
                            modalTitleIcon={'icon-r_release'}
                            modalText={'确认是否提交到待释放吗？'}
                            requestUrl={apiMap.releaseAgain}
                            operateText={'重新释放'}
                        />
                    )}
                </Table>
            ),
        },
    ];

    useEffect(() => {
        withLoading(getReviewList());
    }, [activeKey, pagesObj, requestParams]);

    return (
        <div className="global-container">
            <BaseTabs activeKey={activeKey} onChange={tabChange} items={tabItems} />
        </div>
    );
};

export default Index;
