import React, { useCallback, useEffect, useState } from 'react';
import { BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import Table from '@/components/table';
import { useLoading } from '@/hooks';
import { tabsStore, outsourceManageStore } from '@/stores';
import BaseModalButton from '@/components/baseModalButton';
import { columns } from './data';
import { getPermission } from '@/utils/tools';

const Index = () => {
    const { addTabKeys } = tabsStore;
    const { setOutsourceDataReturn } = outsourceManageStore;
    const [activeKey, setActiveKey] = useState<string>('1');
    const [loading, withLoading] = useLoading();
    const [dataSource, setDataSource] = useState<ObjType[]>([]);
    const [listData, setListData] = useState<TableListType>();
    const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({
        pl_operaterecord: {
            operate_time: {
                order_type: 'DESC',
            },
        },
    });

    // 待提交列表
    const getReviewList = useCallback(async () => {
        try {
            const { status, data } = await request.post(apiMap.outsourceDataReturnList + activeKey, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });

            if (status.value === 200) {
                const dataArr = data.result.map((item: ObjType) => {
                    return {
                        id: item.o_proposaltask.id,
                        task_code: addHighlightEntrance(item),
                        out_code: item.o_proposaltask.out_code,
                        storage_codes: item.o_proposaltask.storage_codes,
                        contract_num: item.o_proposaltask.contract_num,
                        sub_project_code: item.o_proposaltask.sub_project_code,
                        customer_name: item.o_proposaltask.customer_name,
                        sale_man: item.o_proposaltask.sale_man,
                        sample_num: item.o_proposaltask.sample_num,
                        name_cn: item.m_project.name_cn,
                        task_level: item.o_proposaltask.task_level,
                        outsource_unit: item.o_proposaltask.name_cn,
                        proposal_time: item.o_proposaltask.proposal_time,
                        operate_user_name: item.pl_operaterecord.operate_user_name,
                        operate_remark: item.pl_operaterecord.operate_remark,
                        operate_time: item.pl_operaterecord.operate_time,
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
            const { status, data } = await request.post(apiMap.exportOutsourceDataReturnList + activeKey, {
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
        setRequestParams({});
        setSelectedRowKeys([]);
        setPagesObj({
            page: 1,
            size: 100,
        });
    }, []);

    const onSelectChange = useCallback((selectedRowKeys: any) => {
        setSelectedRowKeys(selectedRowKeys);
    }, []);

    const addHighlightEntrance = (item: ObjType) => {
        return (
            <span
                className="global-highlight-entry"
                onClick={() => {
                    setOutsourceDataReturn({
                        outsourceType: 2,
                        disabled: activeKey !== '1',
                        proposal_id: item.o_proposaltask.id,
                    });
                    addTabKeys('outsourceDataReturnDetail');
                }}
            >
                {item.o_proposaltask.task_code}
            </span>
        );
    };

    const tabItems = [
        {
            key: '1',
            label: '待处理',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns}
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
                    {getPermission('pms_operation_outsourcing_data_return_terminate') && (
                        <BaseModalButton
                            buttonType={'danger'}
                            buttonName={'终止并结算'}
                            buttonIcon={'icon-del_samples'}
                            modalTitleIcon={'icon-r_termination'}
                            modalTitle={'终止并结算'}
                            modalText={'确定要终止并结算此单据吗？'}
                            requestUrl={apiMap.finishOutsourceDataReturn}
                            is_remark={true}
                            inputField={'remark'}
                            refreshList={getReviewList}
                            selectedKeys={selectedRowKeys}
                            operateText={'终止并结算'}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}
                </Table>
            ),
        },
        {
            key: '2',
            label: '已处理',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns}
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
                />
            ),
        },
        {
            key: '3',
            label: '已终止',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns}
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
                />
            ),
        },
    ];

    useEffect(() => {
        withLoading(getReviewList());
    }, [pagesObj, requestParams]);

    return (
        <div className="global-container">
            <BaseTabs activeKey={activeKey} onChange={tabChange} items={tabItems} />
        </div>
    );
};

export default Index;
