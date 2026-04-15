import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { BaseButton, BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import Table from '@/components/table';
import { useLoading } from '@/hooks';
import { writeOffManageStore, saleWriteOffManageStore, tabsStore } from '@/stores';
import BaseModalButton from '@/components/baseModalButton';
import { columns } from './data';
import { getPermission } from '@/utils/tools';

const pageMap: ObjType = {
    reverseWriteOffApply: {
        detail: 'reverseWriteOffApplyDetail',
        setData: writeOffManageStore.setReverseWriteOffApplyDetail,
    },
    saleReverseWriteOffApply: {
        detail: 'saleReverseWriteOffApplyDetail',
        setData: saleWriteOffManageStore.setSaleReverseWriteOffApplyDetail,
    },
};

const codeMap: ObjType = {
    reverseWriteOffApply: {
        create: 'pms_business_verification_reverse_apply_create',
        submit: 'pms_business_verification_reverse_apply_submit',
        delete: 'pms_business_verification_reverse_apply_delete',
        withdraw: 'pms_business_verification_reverse_apply_withdraw',
    },
    saleReverseWriteOffApply: {
        create: 'pms_sale_verification_apply_create',
        submit: 'pms_sale_verification_apply_submit',
        delete: 'pms_sale_verification_apply_delete',
        withdraw: 'pms_sale_verification_apply_withdraw',
    },
};

interface Props {
    page?: string;
}

const Index = ({ page = 'reverseWriteOffApply' }: Props) => {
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
    const [requestParams, setRequestParams] = useState<ObjType>({
        p_cancelverification: {},
    });

    const getSubmitList = useCallback(async () => {
        try {
            const res = await request.post(apiMap.writeOffApplyList + activeKey, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            const { status, data } = res;
            if (status.value === 200) {
                const dataArr = data.result.map((item: ObjType) => {
                    if (activeKey === '1') {
                        return {
                            id: item.p_cancelverification.id,
                            application_code: item.p_cancelverification.application_code,
                            sale_name: item.p_cancelverification.sale_name,
                            dept_name: item.p_cancelverification.dept_name,
                            contract_code: item.m_contract.contract_code,
                            customer_unit: item.m_customer.name_cn,
                            project_group: item.m_group.name_cn,
                            name_cn: item.m_contact.name_cn,
                            invoice_no: item.m_invoice.invoice_no,
                            cancel_amount: item.p_cancelverification.cancel_amount,
                            is_redo: item.p_cancelverification.is_redo,
                            redo_contract_code: item.contract2.contract_code,
                            redo_customer_name: item.customer2.name_cn,
                            redo_customer_group: item.group2.name_cn,
                            redo_invoice_no: item.invoice2.invoice_no,
                            redo_amount: item.p_cancelverification.redo_amount,
                            reason: item.p_cancelverification.reason,
                            operate_user_name: item.pl_operaterecord.operate_user_name,
                            remark: item.p_cancelverification.remark,
                            operate_time: item.pl_operaterecord.operate_time,
                            status: item.p_cancelverification?.status,
                        };
                    } else {
                        return {
                            id: item.p_cancelverification.id,
                            application_code: item.p_cancelverification.application_code,
                            sale_name: item.p_cancelverification.sale_name,
                            dept_name: item.p_cancelverification.dept_name,
                            cancel_contract_code: item.p_cancelverification.cancel_contract_code,
                            cancel_customer_name: item.p_cancelverification.cancel_customer_name,
                            cancel_group_name: item.p_cancelverification.cancel_group_name,
                            cancel_contact_name: item.p_cancelverification.cancel_contact_name,
                            cancel_invoice_no: item.p_cancelverification.cancel_invoice_no,
                            cancel_amount: item.p_cancelverification.cancel_amount,
                            is_redo: item.p_cancelverification.is_redo,
                            redo_contract_code: item.p_cancelverification.redo_contract_code,
                            redo_customer_name: item.p_cancelverification.redo_customer_name,
                            redo_group_name: item.p_cancelverification.redo_group_name,
                            redo_contact_name: item.p_cancelverification.redo_contact_name,
                            redo_invoice_no: item.p_cancelverification.redo_invoice_no,
                            redo_amount: item.p_cancelverification.redo_amount,
                            reason: item.p_cancelverification.reason,
                            operate_user_name: item.pl_operaterecord.operate_user_name,
                            operate_remark: item.pl_operaterecord.operate_remark,
                            operate_time: item.pl_operaterecord.operate_time,
                            status: item.p_cancelverification?.status,
                        };
                    }
                });
                setDataSource(dataArr);
                setListData(data);
            }
        } catch (err) {
            console.log(err);
        }
    }, [activeKey, pagesObj, requestParams]);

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

    const createApply = () => {
        pageMap[page].setData({
            ids: [],
            type: 'add',
        });
        setTimeout(() => addTabKeys(pageMap[page].detail));
    };

    const tabItems = useMemo(() => {
        return [
            {
                key: '1',
                label: '待提交',
                children: (
                    <Table
                        style={{ marginTop: '20px' }}
                        columns={columns('1', page, pageMap)}
                        loading={loading}
                        listData={listData}
                        pageSize={pagesObj}
                        onRefresh={getSubmitList}
                        requestParams={requestParams}
                        setRequestParams={setRequestParams}
                        paginationPosition={'bottom'}
                        dataSource={dataSource}
                        scroll={{ x: 3370, y: screen.availHeight - 480 }}
                        rowSelection={{
                            selectedRowKeys: selectedRowKeys,
                            onChange: onSelectChange,
                        }}
                        setPagesObj={setPagesObj}
                    >
                        {getPermission(codeMap[page].create) && (
                            <BaseButton
                                type="primary"
                                onClick={createApply}
                                icon={'icon-counter_write_off_apply_for'}
                                style={{ marginRight: '10px' }}
                            >
                                新建申请
                            </BaseButton>
                        )}
                        {getPermission(codeMap[page].submit) && (
                            <BaseModalButton
                                buttonType={'cancel'}
                                buttonName={'提交'}
                                buttonIcon={'icon-statement_submit'}
                                modalTitleIcon={'icon-statement_submit'}
                                modalTitle={'提交操作'}
                                modalText={'确定要把单据提交到下一个页面吗？'}
                                requestUrl={apiMap.submitFromList}
                                is_remark={true}
                                inputField={'remark'}
                                refreshList={getSubmitList}
                                selectedKeys={selectedRowKeys}
                                operateText={'提交'}
                                resetKeys={() => setSelectedRowKeys([])}
                            />
                        )}
                        {getPermission(codeMap[page].delete) && (
                            <BaseModalButton
                                buttonType={'danger'}
                                buttonName={'删除'}
                                buttonIcon={'icon-del1'}
                                modalTitleIcon={'icon-del1'}
                                modalTitle={'删除操作'}
                                modalText={'确定要删除此单据吗？'}
                                requestUrl={apiMap.writeOffApplyDelete}
                                is_remark={true}
                                inputField={'remark'}
                                refreshList={getSubmitList}
                                selectedKeys={selectedRowKeys}
                                operateText={'删除'}
                                resetKeys={() => setSelectedRowKeys([])}
                            />
                        )}
                    </Table>
                ),
            },
            {
                key: '2',
                label: '已提交',
                children: (
                    <Table
                        style={{ marginTop: '20px' }}
                        columns={columns('2', page, pageMap)}
                        loading={loading}
                        listData={listData}
                        pageSize={pagesObj}
                        onRefresh={getSubmitList}
                        requestParams={requestParams}
                        setRequestParams={setRequestParams}
                        paginationPosition={'bottom'}
                        dataSource={dataSource}
                        rowSelection={{
                            selectedRowKeys: selectedRowKeys,
                            onChange: onSelectChange,
                        }}
                        setPagesObj={setPagesObj}
                        scroll={{ x: 3290, y: screen.availHeight - 480 }}
                    >
                        {getPermission(codeMap[page].withdraw) && (
                            <BaseModalButton
                                buttonType={'cancel'}
                                buttonName={'撤回'}
                                buttonIcon={'icon-statement_submit'}
                                modalTitleIcon={'icon-statement_submit'}
                                modalTitle={'撤回操作'}
                                modalText={'确定要把单据撤回吗？'}
                                requestUrl={apiMap.unsubmit}
                                is_remark={true}
                                inputField={'remark'}
                                refreshList={getSubmitList}
                                selectedKeys={selectedRowKeys}
                                operateText={'撤回'}
                                resetKeys={() => setSelectedRowKeys([])}
                            />
                        )}
                    </Table>
                ),
            },
        ];
    }, [dataSource, columns, loading, setPagesObj, getSubmitList, selectedRowKeys, pagesObj, listData]);

    const getTableList = () => {
        withLoading(getSubmitList());
    };

    useEffect(() => {
        getTableList();
    }, [pagesObj, requestParams]);

    return (
        <div className="global-container">
            <BaseTabs activeKey={activeKey} onChange={tabChange} items={tabItems} />
        </div>
    );
};

export default Index;
