import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { BaseButton, BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import Table from '@/components/table';
import { useLoading } from '@/hooks';
import { contractManageStore, tabsStore } from '@/stores';
import BaseModalButton from '@/components/baseModalButton';
import ReviewModalButton from './reviewModalButton';
import SelfProductModalButton from './selfProductModalButton';
import { columns } from './data';
import { getPermission } from '@/utils/tools';

const Index = () => {
    const { setBillApplicationDetail } = contractManageStore;
    const { addTabKeys } = tabsStore;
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
    });

    // 待提交列表
    const getReviewList = useCallback(async () => {
        try {
            const res = await request.post(apiMap.outsourceOrderReviewList + activeKey, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            const { status, data } = res;
            if (status.value === 200) {
                const dataArr = data.result.map((item: ObjType) => {
                    return {
                        id: item.o_ordertask.id,
                        storage_code: item.o_ordertask.storage_code,
                        contract_code: item.o_ordertask.contract_code,
                        project_code: item.o_ordertask.project_code,
                        customer_name: item.l_sampleorder.customer_name,
                        sale_name: item.l_sampleorder.sale_name,
                        total_num: item.l_sampleorder.total_num,
                        name_cn: item.m_product.name_cn,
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
            const { status, data } = await request.post(apiMap.exportOutsourceOrderReviewList, {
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

    const onSelectChange = useCallback((selectedRowKeys: any, selectedRows: any) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(selectedRows);
    }, []);

    const tabItems = [
        {
            key: '1',
            label: '待审核',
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
                    {getPermission('pms_operation_outsourcing_order_audit_approve') && (
                        <ReviewModalButton ids={selectedRowKeys} data={selectedRows[0]} refreshList={getReviewList} />
                    )}

                    {getPermission('pms_operation_outsourcing_order_audit_delete') && (
                        <BaseModalButton
                            buttonType={'danger'}
                            buttonName={'删除'}
                            buttonIcon={'icon-del2'}
                            modalTitleIcon={'icon-c_del'}
                            modalTitle={'删除操作'}
                            modalText={'确定要删除此单据吗？'}
                            requestUrl={apiMap.deleteOutsourceOrder}
                            is_remark={true}
                            inputField={'remark'}
                            refreshList={getReviewList}
                            selectedKeys={selectedRowKeys}
                            operateText={'删除'}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}

                    {getPermission('pms_operation_outsourcing_order_audit_transfer') && (
                        <SelfProductModalButton ids={selectedRowKeys} />
                    )}
                </Table>
            ),
        },
        {
            key: '2',
            label: '已审核',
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
            key: '3',
            label: '已删除',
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
                    scroll={{ x: 1800, y: 'calc(100vh - 340px)' }}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                >
                    <BaseModalButton
                        buttonType={'danger'}
                        buttonName={'退回'}
                        buttonIcon={'icon-del2'}
                        modalTitleIcon={'icon-c_del'}
                        modalTitle={'退回操作'}
                        modalText={'确定要退回委外订单吗？'}
                        requestUrl={apiMap.backOutsourceOrder}
                        is_remark={true}
                        inputField={'remark'}
                        refreshList={getReviewList}
                        selectedKeys={selectedRowKeys}
                        operateText={'退回'}
                        resetKeys={() => setSelectedRowKeys([])}
                    />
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
