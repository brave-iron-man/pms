import React, { useCallback, useEffect, useState } from 'react';
import { BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import Table from '@/components/table';
import { useLoading } from '@/hooks';
import { tabsStore, analyzeManageStore } from '@/stores';
import BaseModalButton from '@/components/baseModalButton';
import { columns } from './data';
import { getPermission } from '@/utils/tools';

const Index = () => {
    const { addTabKeys } = tabsStore;
    const { setAnalyzeTodoList } = analyzeManageStore;
    const [activeKey, setActiveKey] = useState<string>('180');
    const [loading, withLoading] = useLoading();
    const [dataSource, setDataSource] = useState<ObjType[]>([]);
    const [listData, setListData] = useState<TableListType>();
    const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({
        o_proposaltask: {
            data_status: {
                value: 0,
                is_null: -1,
                is_precision: 1,
            },
        },
        pl_operaterecord: {
            operate_type: {
                value: 1120,
                is_null: -1,
                is_precision: 1,
            },
            tab_status: {
                value: 180,
                is_null: -1,
                is_precision: 1,
            },
        },
    });

    // 待提交列表
    const getReviewList = useCallback(async () => {
        try {
            const res = await request.post(apiMap.getAnalysisList, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            const { status, data } = res;
            if (status.value === 200) {
                const dataArr = data.result.map((item: ObjType) => {
                    return {
                        id: item.m_project.id,
                        task_code: addHighlightEntrance(item),
                        storage_codes: item.o_proposaltask.storage_codes,
                        pending_type: item.o_proposaltask.pending_type,
                        contract_num: item.o_proposaltask.contract_num,
                        name_cn: item.m_product.name_cn,
                        customer_name: item.o_proposaltask.customer_name,
                        sale_man: item.o_proposaltask.sale_man,
                        analysis_type: item.o_proposalanalysis.analysis_type,
                        operate_remark: item.pl_operaterecord.operate_remark,
                        operate_user_name: item.pl_operaterecord.operate_user_name,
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

    const addHighlightEntrance = (item: ObjType) => {
        return (
            <span
                className="global-highlight-entry"
                onClick={() => {
                    setAnalyzeTodoList({
                        web_operate_type: 3,
                        proposal_id: item.o_proposaltask.id,
                        disabled: activeKey === '182' || activeKey === '183',
                        // analyzeTodoType: item.o_proposaltask.outsource_code
                        //     ? 3
                        //     : item.o_proposaltask.is_copy === 1
                        //     ? 2
                        //     : 1,
                        list: getReviewList,
                    });
                    addTabKeys('analyzeTodoListDetail');
                }}
            >
                {item.o_proposaltask.task_code}
            </span>
        );
    };

    const tabChange = useCallback((key: string) => {
        setActiveKey(key);
        setRequestParams({
            o_proposaltask: {
                data_status: {
                    value: 0,
                    is_null: -1,
                    is_precision: 1,
                },
            },
            pl_operaterecord: {
                operate_type: {
                    value: 1120,
                    is_null: -1,
                    is_precision: 1,
                },
                tab_status: {
                    value: parseInt(key),
                    is_null: -1,
                    is_precision: 1,
                },
            },
        });
        setSelectedRowKeys([]);
        setPagesObj({
            page: 1,
            size: 100,
        });
    }, []);

    const onSelectChange = useCallback((selectedRowKeys: any) => {
        setSelectedRowKeys(selectedRowKeys);
    }, []);

    const downloadList = async () => {
        try {
            const { status, data } = await request.post(apiMap.exportAnalysisList, {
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

    const tabItems = [
        {
            key: '180',
            label: '待处理(自产)',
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
                    scroll={{ x: 1800, y: 'calc(100vh - 340px)' }}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                >
                    {getPermission('pms_operation_analysis_todo_terminate') && (
                        <BaseModalButton
                            buttonType={'danger'}
                            buttonName={'终止并结算'}
                            buttonIcon={'icon-delete'}
                            modalTitleIcon={'icon-r_termination'}
                            modalTitle={'终止并结算操作'}
                            modalText={'确定要终止并结算该单据吗？'}
                            requestUrl={apiMap.qualitySettle}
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
            key: '181',
            label: '待处理(委外)',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns('2')}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getReviewList}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={'bottom'}
                    dataSource={dataSource}
                    scroll={{ x: 1800, y: 'calc(100vh - 340px)' }}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                />
            ),
        },
        {
            key: '182',
            label: '已处理',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns('2')}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getReviewList}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={'bottom'}
                    dataSource={dataSource}
                    scroll={{ x: 1800, y: 'calc(100vh - 340px)' }}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                />
            ),
        },
        {
            key: '183',
            label: '已终止',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns('2')}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getReviewList}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={'bottom'}
                    dataSource={dataSource}
                    scroll={{ x: 1800, y: 'calc(100vh - 340px)' }}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                >
                    {getPermission('pms_operation_analysis_todo_submit') && (
                        <BaseModalButton
                            buttonType={'cancel'}
                            buttonName={'提交'}
                            buttonIcon={'icon-zengzhishenhe'}
                            modalTitleIcon={'icon-c_zengzhishenhe'}
                            modalTitle={'提交操作'}
                            modalText={'确定要提交吗？'}
                            requestUrl={apiMap.writeOffReview}
                            is_remark={true}
                            inputField={'remark'}
                            refreshList={getReviewList}
                            selectedKeys={selectedRowKeys}
                            operateText={'审核'}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}

                    {getPermission('pms_operation_analysis_todo_terminate') && (
                        <BaseModalButton
                            buttonType={'danger'}
                            buttonName={'终止并结算'}
                            buttonIcon={'icon-delete'}
                            modalTitleIcon={'icon-r_termination'}
                            modalTitle={'终止并结算操作'}
                            modalText={'确定要终止并结算该单据吗？'}
                            requestUrl={apiMap.qualitySettle}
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
