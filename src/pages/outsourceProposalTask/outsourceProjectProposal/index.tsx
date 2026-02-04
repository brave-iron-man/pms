import React, { useCallback, useEffect, useState, Fragment } from 'react';
import { Popover } from 'antd';
import { BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import Table from '@/components/table';
import { useLoading } from '@/hooks';
import { tabsStore, outsourceManageStore } from '@/stores';
import BaseModalButton from '@/components/baseModalButton';
import CopyOrderModalButton from './copyOrderModalButton';
import ProposalButton from './proposalButton';
import ChainProjectButton from './chaingProjectButton';
import { columns } from './data';
import { getPermission } from '@/utils/tools';

const Index = () => {
    const { addTabKeys } = tabsStore;
    const { setOutsourceProjectProposal } = outsourceManageStore;
    const [activeKey, setActiveKey] = useState<string>('1');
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
        o_ordertask: {},
        pl_operaterecord: {
            operate_time: {
                order_type: 'DESC',
            },
        },
    });

    // 待提交列表
    const getReviewList = useCallback(async () => {
        try {
            const res = await request.post(apiMap.outsourceProjectProposalList + activeKey, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            const { status, data } = res;
            if (status.value === 200) {
                console.log(data);
                const dataArr = data.result.map((item: ObjType) => {
                    return {
                        id: item.o_ordertask.id,
                        order_id: item.o_ordertask.order_id,
                        storage_code: item.l_sampleorder.storage_code,
                        contract_code: item.m_contract.contract_code,
                        name_cn: item.m_contract.name_cn,
                        project_code: item.l_sampleorder.project_code,
                        customer_name: item.l_sampleorder.customer_name,
                        sale_name: item.l_sampleorder.sale_name,
                        total_num: item.l_sampleorder.total_num,
                        un_proposal_num: item.o_ordertask.un_proposal_num,
                        result: item.o_ordertask.result,
                        detection_time: item.o_ordertask.detection_time,
                        is_topspeed: item.l_sampleorder.is_topspeed,
                        product_name: item.m_product.name_cn,
                        productline_name: item.m_productline.name_cn,
                        order_type: item.l_sampleorder.order_type,
                        outsource_unit: item.m_outsource.name_cn,
                        update_username: item.pl_operaterecord.update_username,
                        remark: item.pl_operaterecord.remark,
                        update_time: item.pl_operaterecord.update_time,
                        operate_user_name: item.pl_operaterecord.operate_user_name,
                        operate_remark: item.pl_operaterecord.remark,
                        operate_time: item.pl_operaterecord.operate_time,
                        proposal_codes: getProposalCodes(
                            item.o_ordertask.proposal_codes,
                            item.o_ordertask.proposal_ids,
                        ),
                    };
                });
                setDataSource(dataArr);
                setListData(data);
            }
        } catch (err) {
            console.log(err);
        }
    }, [pagesObj, requestParams, activeKey]);

    const tabChange = useCallback((key: string) => {
        setActiveKey(key);
        setRequestParams({});
        setSelectedRowKeys([]);
        setPagesObj({
            page: 1,
            size: 100,
        });
    }, []);

    const downloadList = async () => {
        try {
            const { status, data } = await request.post(apiMap.exportOutsourceProjectProposalList + activeKey, {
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

    const getProposalCodes = (proposalCodes: string, proposalIds: string) => {
        const codes = proposalCodes?.split(';') || [];
        const ids = proposalIds?.split(';') || [];
        const arr = codes.map((item, i) => (
            <div style={{ color: '#1677ff' }}>
                <a
                    key={item}
                    onClick={(e) => {
                        e.preventDefault();
                        setOutsourceProjectProposal({
                            disabled: true,
                            proposal_id: ids[i],
                        });
                        addTabKeys('outsourceProjectProposalDetail');
                    }}
                >
                    {item}
                </a>
                {codes.length - 1 === i ? '' : ';'}
            </div>
        ));
        return (
            <Popover content={<Fragment>{arr}</Fragment>}>
                <a
                    style={{
                        display: 'inline-block',
                        width: '100%',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                    }}
                >
                    {proposalCodes?.replace(/;/g, '; ')}
                </a>
            </Popover>
        );
    };

    const onSelectChange = useCallback((selectedRowKeys: any, selectedRows: any) => {
        setSelectedRows(selectedRows);
        setSelectedRowKeys(selectedRowKeys);
    }, []);

    const tabItems = [
        {
            key: '1',
            label: '待开题',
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
                    {getPermission('pms_operation_outsourcing_task_project_start') && (
                        <ProposalButton
                            selectedRows={selectedRows}
                            refreshList={getReviewList}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}

                    {getPermission('pms_operation_outsourcing_task_project_copy') && (
                        <CopyOrderModalButton
                            ids={selectedRowKeys}
                            refreshList={getReviewList}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}

                    {getPermission('pms_operation_outsourcing_task_project_terminate') && (
                        <BaseModalButton
                            buttonType={'danger'}
                            buttonName={'终止并结算'}
                            buttonIcon={'icon-del_samples'}
                            modalTitleIcon={'icon-r_termination'}
                            modalTitle={'终止并结算'}
                            modalText={'确定要终止并结算此单据吗？'}
                            requestUrl={apiMap.outsourceTerminateSettle}
                            is_remark={true}
                            inputField={'remark'}
                            refreshList={getReviewList}
                            selectedKeys={selectedRowKeys}
                            operateText={'终止并结算'}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}

                    {getPermission('pms_operation_outsourcing_task_project_change') && (
                        <ChainProjectButton
                            ids={selectedRowKeys}
                            refreshList={getReviewList}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}

                    {getPermission('pms_operation_outsourcing_task_project_reject') && (
                        <BaseModalButton
                            buttonType={'danger'}
                            buttonName={'退回'}
                            buttonIcon={'icon-r_back'}
                            modalTitleIcon={'icon-r_back'}
                            modalTitle={'退回操作'}
                            modalText={'确定要退回此单据吗？'}
                            requestUrl={apiMap.outsourceProjectBack}
                            is_remark={true}
                            inputField={'remark'}
                            refreshList={getReviewList}
                            selectedKeys={selectedRowKeys}
                            operateText={'退回'}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}
                </Table>
            ),
        },
        {
            key: '2',
            label: '部分开题',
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
                    {getPermission('pms_operation_outsourcing_task_project_start') && (
                        <ProposalButton
                            selectedRows={selectedRows}
                            refreshList={getReviewList}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}

                    {getPermission('pms_operation_outsourcing_task_project_terminate') && (
                        <BaseModalButton
                            buttonType={'danger'}
                            buttonName={'终止并结算'}
                            buttonIcon={'icon-del_samples'}
                            modalTitleIcon={'icon-r_termination'}
                            modalTitle={'终止并结算'}
                            modalText={'确定要终止并结算此单据吗？'}
                            requestUrl={apiMap.outsourceTerminateSettle}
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
            key: '3',
            label: '已开题',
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
            key: '4',
            label: '已终止',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns('1')}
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
