import React, { useCallback, useEffect, useState } from 'react';
import { BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import Table from '@/components/table';
import BaseModalButton from '@/components/baseModalButton';
import { useLoading } from '@/hooks';
import { getColumns } from '@/pages/exceptHanding/experimentAbnormalExamine/data';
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
        pl_operaterecord: {
            operate_time: {
                order_type: 'DESC',
            },
        },
    });

    const getExamineList = useCallback(async () => {
        try {
            const res = await request.post(apiMap.exceptionAnalysisList + activeKey, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            const { status, data } = res;
            const list: any = [];
            if (status.value === 200) {
                data.result.forEach((item: ObjType) => {
                    const obj: ObjType = {};
                    getColumns('analyzeAbnormal').forEach((col: ObjType) => {
                        obj[col.dataIndex] = item[col.props.tableName][col.dataIndex];
                    });
                    list.push({
                        ...obj,
                        id: item.o_proposaltask.id,
                        customer_name: item.m_contact.name_cn,
                        exception_submit_node:
                            item.pl_operaterecordextend.exception_submit_node &&
                            item.pl_operaterecordextend.exception_submit_node.label,
                    });
                });
                setDataSource(list);
                setListData(data);
            }
        } catch (err) {
            console.log(err);
        }
    }, [activeKey, pagesObj, requestParams]);

    const downloadList = async () => {
        try {
            const { status, data } = await request.post(apiMap.exceptionAnalysisExport + activeKey, {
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
                    columns={getColumns('analyzeAbnormal')}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getExamineList}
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
                    {getPermission('pms_operation_proposal_exception_analysis_approve') && (
                        <BaseModalButton
                            buttonType={'cancel'}
                            buttonName={'审核通过'}
                            buttonIcon={'icon-approve1'}
                            modalTitleIcon={'icon-outsource_audit'}
                            modalTitle={'审核通过操作'}
                            modalText={'确定要审核通过此单据吗？'}
                            requestUrl={apiMap.exceptionAnalysisAudit}
                            is_remark={true}
                            inputField={'remark'}
                            refreshList={getExamineList}
                            selectedKeys={selectedRowKeys}
                            operateText={'审核通过'}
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
                            requestUrl={apiMap.exceptionAnalysisComplete}
                            is_remark={true}
                            inputField={'remark'}
                            refreshList={getExamineList}
                            selectedKeys={selectedRowKeys}
                            operateText={'终止并结算'}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}

                    {getPermission('pms_operation_proposal_exception_analysis_reject') && (
                        <BaseModalButton
                            buttonType={'danger'}
                            buttonName={'退回'}
                            buttonIcon={'icon-back3'}
                            modalTitleIcon={'icon-r_back'}
                            modalTitle={'退回操作'}
                            modalText={'确定要把单据退回到上一个页面吗？'}
                            requestUrl={apiMap.exceptionAnalysisBack}
                            is_remark={true}
                            inputField={'remark'}
                            otherParams={{ tag: 113 }}
                            refreshList={getExamineList}
                            selectedKeys={selectedRowKeys}
                            operateText={'退回'}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}
                </Table>
            ),
        },
        {
            key: '114',
            label: '待审核(重生产)',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={getColumns('analyzeAbnormal')}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getExamineList}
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
                    {getPermission('pms_operation_proposal_exception_analysis_approve') && (
                        <BaseModalButton
                            buttonType={'cancel'}
                            buttonName={'审核通过'}
                            buttonIcon={'icon-approve1'}
                            modalTitleIcon={'icon-outsource_audit'}
                            modalTitle={'审核通过操作'}
                            modalText={'确定要审核通过此单据吗？'}
                            requestUrl={apiMap.exceptionAnalysisAudit}
                            is_remark={true}
                            inputField={'remark'}
                            refreshList={getExamineList}
                            selectedKeys={selectedRowKeys}
                            operateText={'审核通过'}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}
                    {getPermission('pms_operation_proposal_exception_analysis_reject') && (
                        <BaseModalButton
                            buttonType={'danger'}
                            buttonName={'退回'}
                            buttonIcon={'icon-back3'}
                            modalTitleIcon={'icon-r_back'}
                            modalTitle={'退回操作'}
                            modalText={'确定要把单据退回到上一个页面吗？'}
                            requestUrl={apiMap.exceptionAnalysisBack}
                            is_remark={true}
                            inputField={'remark'}
                            otherParams={{ tag: 114 }}
                            refreshList={getExamineList}
                            selectedKeys={selectedRowKeys}
                            operateText={'退回'}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}
                </Table>
            ),
        },
        {
            key: '260',
            label: '待审核(终止)',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={getColumns('analyzeAbnormal')}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getExamineList}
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
                    {getPermission('pms_operation_proposal_exception_analysis_terminate') && (
                        <BaseModalButton
                            buttonType={'danger'}
                            buttonName={'终止并结算'}
                            buttonIcon={'icon-termination'}
                            modalTitleIcon={'icon-r_termination'}
                            modalTitle={'终止并结算操作'}
                            modalText={'确定对单据进行终止并结算吗？'}
                            requestUrl={apiMap.exceptionAnalysisComplete}
                            is_remark={true}
                            inputField={'remark'}
                            refreshList={getExamineList}
                            selectedKeys={selectedRowKeys}
                            operateText={'终止并结算'}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}
                    {getPermission('pms_operation_proposal_exception_analysis_reject') && (
                        <BaseModalButton
                            buttonType={'danger'}
                            buttonName={'退回'}
                            buttonIcon={'icon-back3'}
                            modalTitleIcon={'icon-r_back'}
                            modalTitle={'退回操作'}
                            modalText={'确定要把单据退回到上一个页面吗？'}
                            requestUrl={apiMap.exceptionAnalysisBack}
                            is_remark={true}
                            inputField={'remark'}
                            otherParams={{ tag: 260 }}
                            refreshList={getExamineList}
                            selectedKeys={selectedRowKeys}
                            operateText={'退回'}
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
                    columns={getColumns('analyzeAbnormal')}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getExamineList}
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
            key: '116',
            label: '已终止',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={getColumns('analyzeAbnormal')}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getExamineList}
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
        withLoading(getExamineList());
    }, [pagesObj, requestParams]);

    return (
        <div className="global-container">
            <BaseTabs activeKey={activeKey} onChange={tabChange} items={tabItems} />
        </div>
    );
};

export default Index;
