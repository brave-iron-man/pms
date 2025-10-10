import React, { useCallback, useEffect, useState } from 'react';
import { BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import Table from '@/components/table';
import BaseModalButton from '@/components/baseModalButton';
import { useLoading } from '@/hooks';
import { columns } from './data';
import { getPermission } from '@/utils/tools';

const Index = () => {
    const [activeKey, setActiveKey] = useState<string>('113');
    const [loading, withLoading] = useLoading();
    const [dataSource, setDataSource] = useState<ObjType[]>([]);
    const [listData, setListData] = useState<TableListType>();
    const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({
        o_proposaltask: {},
    });

    const getExamineList = useCallback(async () => {
        try {
            const res = await request.post(apiMap.exceptionAnalysisList + activeKey, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            const { status, data } = res;
            if (status.value === 200) {
                const dataArr = data.result.map((item: ObjType) => {
                    return {
                        id: item.o_proposaltask.id,
                        task_code: item.o_proposaltask.task_code,
                        storage_codes: item.o_proposaltask.storage_codes,
                        task_level: item.o_proposaltask.task_level,
                        analysis_finish_time: item.o_proposaltask.analysis_finish_time,
                        analysis_type: item.o_proposaltask.analysis_type,
                        contract_num: item.o_proposaltask.contract_num,
                        customer_name: item.o_proposaltask.customer_name,
                        sale_man: item.o_proposaltask.sale_man,
                        name_cn: item.m_product.name_cn,
                        support_man: item.o_proposaltask.support_man,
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
    }, [activeKey, pagesObj, requestParams]);

    const downloadList = async () => {
        try {
            const { status, data } = await request.post(apiMap.exportAnalysisExceptionReviewList, {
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

    const tabItems = [
        {
            key: '113',
            label: '待审核(重开题)',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getExamineList}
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
                    {getPermission('pms_operation_proposal_exception_analysis_approve') && (
                        <BaseModalButton
                            buttonType={'cancel'}
                            buttonName={'审核'}
                            buttonIcon={'icon-approve1'}
                            modalTitleIcon={'icon-outsource_audit'}
                            modalTitle={'审核操作'}
                            modalText={'确定要审核通过此单据吗？'}
                            requestUrl={apiMap.analysisExceptionReview}
                            is_remark={true}
                            inputField={'outsource'}
                            refreshList={getExamineList}
                            selectedKeys={selectedRowKeys}
                            operateText={'审核'}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}

                    {getPermission('pms_operation_proposal_exception_analysis_terminate') && (
                        <BaseModalButton
                            buttonType={'danger'}
                            buttonName={'终止并结算'}
                            buttonIcon={'icon-termination'}
                            modalTitleIcon={'icon-r_termination'}
                            modalTitle={'终止并结算操作'}
                            modalText={'确定对单据进行终止并结算吗？'}
                            requestUrl={apiMap.analysisExceptionTerminate}
                            is_remark={true}
                            inputField={'remark'}
                            refreshList={getExamineList}
                            selectedKeys={selectedRowKeys}
                            operateText={'终止并结算'}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}

                    {/* 涉及lims */}
                    {/* {getPermission('pms_operation_proposal_exception_analysis_reject') && (
                        <BaseModalButton
                            buttonType={'danger'}
                            buttonName={'退回'}
                            buttonIcon={'icon-back3'}
                            modalTitleIcon={'icon-r_back'}
                            modalTitle={'退回操作'}
                            modalText={'确定要把单据退回到上一个页面吗？'}
                            requestUrl={apiMap.copyToAnalysis}
                            is_remark={true}
                            inputField={'remark'}
                            refreshList={getExamineList}
                            selectedKeys={selectedRowKeys}
                            operateText={'退回'}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )} */}
                </Table>
            ),
        },
        {
            key: '114',
            label: '待审核(重生产)',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getExamineList}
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
                    {getPermission('pms_operation_proposal_exception_analysis_approve') && (
                        <BaseModalButton
                            buttonType={'cancel'}
                            buttonName={'审核'}
                            buttonIcon={'icon-approve1'}
                            modalTitleIcon={'icon-outsource_audit'}
                            modalTitle={'审核操作'}
                            modalText={'确定要审核通过此单据吗？'}
                            requestUrl={apiMap.analysisExceptionReview}
                            is_remark={true}
                            inputField={'outsource'}
                            refreshList={getExamineList}
                            selectedKeys={selectedRowKeys}
                            operateText={'审核'}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}

                    {getPermission('pms_operation_proposal_exception_analysis_terminate') && (
                        <BaseModalButton
                            buttonType={'danger'}
                            buttonName={'终止并结算'}
                            buttonIcon={'icon-termination'}
                            modalTitleIcon={'icon-r_termination'}
                            modalTitle={'终止并结算操作'}
                            modalText={'确定对单据进行终止并结算吗？'}
                            requestUrl={apiMap.analysisExceptionTerminate}
                            is_remark={true}
                            inputField={'remark'}
                            refreshList={getExamineList}
                            selectedKeys={selectedRowKeys}
                            operateText={'终止并结算'}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}
                </Table>
            ),
        },
        {
            key: '115',
            label: '已审核',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getExamineList}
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
                />
            ),
        },
        {
            key: '116',
            label: '已终止',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getExamineList}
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
                />
            ),
        },
    ];

    useEffect(() => {
        withLoading(getExamineList());
    }, [pagesObj, requestParams]);

    return (
        <div className="global-container">
            <BaseTabs activeKey={activeKey} onChange={tabChange} items={tabItems} />
        </div>
    );
};

export default Index;
