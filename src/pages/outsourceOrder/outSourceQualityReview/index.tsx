import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { BaseButton, BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import Table from '@/components/table';
import { useLoading } from '@/hooks';
import { contractManageStore, tabsStore } from '@/stores';
import BaseModalButton from '@/components/baseModalButton';
import ApprovedModalButton from './approvedModalButton';
import Email from './email';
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
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({});

    // 待提交列表
    const getReviewList = useCallback(async () => {
        try {
            const res = await request.post(apiMap.qualityList + activeKey, {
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
                        storage_code: item.o_ordertask.storage_code,
                        project_code: item.o_ordertask.project_code,
                        customer_name: item.l_sampleorder.customer_name,
                        sale_name: item.l_sampleorder.sale_name,
                        total_num: item.l_sampleorder.total_num,
                        name_cn: item.m_product.name_cn,
                        outsource_unit: item.m_outsource.outsource_unit,
                        contact_name: item.m_outsource.contact_name,
                        operate_user_name: item.pl_operaterecord.operate_user_name,
                        remark: item.pl_operaterecord.remark,
                        operate_time: item.pl_operaterecord.operate_time,
                        is_send: item.o_ordertask.is_send,
                        detection_level: item.o_ordertask.detection_level,
                        detection_time: item.o_ordertask.detection_time,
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

    const onSelectChange = useCallback((selectedRowKeys: any) => {
        setSelectedRowKeys(selectedRowKeys);
    }, []);

    const downloadList = async () => {
        try {
            const { status, data } = await request.post(apiMap.qualityExport, {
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

    const tabItems = useMemo(() => {
        return [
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
                        {getPermission('pms_operation_outsourcing_order_quality_approve') && (
                            <ApprovedModalButton
                                ids={selectedRowKeys}
                                refreshList={getReviewList}
                                resetKeys={() => setSelectedRowKeys([])}
                            />
                        )}

                        {getPermission('pms_operation_outsourcing_order_quality_send') && (
                            <Email selectedRowKeys={selectedRowKeys} list={getReviewList} />
                        )}

                        {getPermission('pms_operation_outsourcing_order_quality_terminate') && (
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
                        {getPermission('pms_operation_outsourcing_order_quality_email') && (
                            <Email
                                buttonIcon="icon-mailing"
                                buttonText="发送邮件"
                                title="发送邮件"
                                okText="发送邮件"
                                isNeedSubmitButton={false}
                                selectedRowKeys={selectedRowKeys}
                                list={getReviewList}
                            />
                        )}
                    </Table>
                ),
            },
            {
                key: '3',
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
                    />
                ),
            },
        ];
    }, [dataSource, columns, loading, setPagesObj, getReviewList, selectedRowKeys, pagesObj, listData]);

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
