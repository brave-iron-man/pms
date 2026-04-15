import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { BaseButton, BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import Table from '@/components/table';
import { useLoading } from '@/hooks';
import BaseModalButton from '@/components/baseModalButton';
import { columns } from './data';
import { getPermission } from '@/utils/tools';

interface Props {
    page?: string;
}

const codeMap: ObjType = {
    reverseWriteOffReview: {
        pass: 'pms_business_verification_reverse_audit_approve',
        return: 'pms_business_verification_reverse_audit_reject',
    },
    saleReverseWriteOffReview: {
        pass: 'pms_sale_verification_audit_pass',
        return: 'pms_sale_verification_audit_return',
    },
};

const Index = ({ page = 'reverseWriteOffReview' }: Props) => {
    const [activeKey, setActiveKey] = useState<string>('3');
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
            const res = await request.post(apiMap.writeOffApplyList + activeKey, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            const { status, data } = res;
            if (status.value === 200) {
                console.log(data);
                const dataArr = data.result.map((item: ObjType) => {
                    return {
                        id: item.p_cancelverification.id,
                        application_code: item.p_cancelverification.application_code,
                        sale_name: item.p_cancelverification.sale_name,
                        cancel_contract_code: item.p_cancelverification.cancel_contract_code,
                        cancel_customer_name: item.p_cancelverification.cancel_customer_name,
                        cancel_group_name: item.p_cancelverification.cancel_group_name,
                        cancel_contact_name: item.p_cancelverification.cancel_contact_name,
                        cancel_invoice_no: item.p_cancelverification.cancel_invoice_no,
                        cancel_amount: item.p_cancelverification.cancel_amount,
                        is_redo: item.p_cancelverification.is_redo,
                        redo_customer_name: item.p_cancelverification.redo_customer_name,
                        redo_invoice_no: item.p_cancelverification.redo_invoice_no,
                        redo_amount: item.p_cancelverification.redo_amount,
                        reason: item.p_cancelverification.reason,
                        operate_user_name: item.pl_operaterecord.operate_user_name,
                        remark: item.p_cancelverification.remark,
                        operate_time: item.pl_operaterecord.operate_time,
                        status: item.p_cancelverification?.status,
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

    const tabItems = useMemo(() => {
        return [
            {
                key: '3',
                label: '待审核',
                children: (
                    <Table
                        style={{ marginTop: '20px' }}
                        columns={columns('1', page)}
                        loading={loading}
                        listData={listData}
                        pageSize={pagesObj}
                        onRefresh={getReviewList}
                        requestParams={requestParams}
                        setRequestParams={setRequestParams}
                        paginationPosition={'bottom'}
                        dataSource={dataSource}
                        scroll={{ x: 2890, y: screen.availHeight - 480 }}
                        rowSelection={{
                            selectedRowKeys: selectedRowKeys,
                            onChange: onSelectChange,
                        }}
                        setPagesObj={setPagesObj}
                    >
                        {getPermission(codeMap[page].pass) && (
                            <BaseModalButton
                                buttonType={'primary'}
                                buttonName={'审核通过'}
                                buttonIcon={'icon-approve'}
                                modalTitleIcon={'icon-statement_submit'}
                                modalTitle={'审核操作'}
                                modalText={'确定要通过审核吗？'}
                                requestUrl={apiMap.writeOffReview}
                                is_remark={true}
                                inputField={'remark'}
                                otherParams={{ tab_status: 0 }}
                                refreshList={getReviewList}
                                selectedKeys={selectedRowKeys}
                                operateText={'审核'}
                                resetKeys={() => setSelectedRowKeys([])}
                            />
                        )}
                        {getPermission(codeMap[page].return) && (
                            <BaseModalButton
                                buttonType={'danger'}
                                buttonName={'退回'}
                                buttonIcon={'icon-del1'}
                                modalTitleIcon={'icon-del1'}
                                modalTitle={'删除操作'}
                                modalText={'确定要删除此单据吗？'}
                                requestUrl={apiMap.writeOffReview}
                                is_remark={true}
                                inputField={'remark'}
                                otherParams={{ tab_status: -1 }}
                                refreshList={getReviewList}
                                selectedKeys={selectedRowKeys}
                                operateText={'删除'}
                                resetKeys={() => setSelectedRowKeys([])}
                            />
                        )}
                    </Table>
                ),
            },
            {
                key: '4',
                label: '已审核',
                children: (
                    <Table
                        style={{ marginTop: '20px' }}
                        columns={columns('2', page)}
                        loading={loading}
                        listData={listData}
                        pageSize={pagesObj}
                        onRefresh={getReviewList}
                        requestParams={requestParams}
                        setRequestParams={setRequestParams}
                        paginationPosition={'bottom'}
                        dataSource={dataSource}
                        rowSelection={{
                            selectedRowKeys: selectedRowKeys,
                            onChange: onSelectChange,
                        }}
                        setPagesObj={setPagesObj}
                        scroll={{ x: 2890, y: screen.availHeight - 480 }}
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
