import React, { Fragment } from 'react';
import { BaseButton } from '@/uiComponents';
import { receivableManageStore, saleReceivableManageStore, tabsStore } from '@/stores';
import { message } from 'antd';
import { getPermission } from '@/utils/tools';

const invoicingArr = ['0', '2'];

const pageMap: ObjType = {
    receivableData: {
        detail: 'receivableDataDetail',
        setData: receivableManageStore.setReceivableData,
    },
    saleReceivableData: {
        detail: 'saleReceivableDataDetail',
        setData: saleReceivableManageStore.setSaleReceivableData,
    },
};

type Props = {
    page: string;
    activeKey: string;
    selectedRowKeys: React.Key[];
    selectedRows: Record<string, any>[];
    list: () => void;
};
const Index = ({ page, activeKey, selectedRowKeys, selectedRows, list }: Props) => {
    const { addTabKeys } = tabsStore;

    // 催开票和回款
    const onChange = (type: string) => {
        return () => {
            if (!selectedRowKeys.length) {
                message.warning('请选择要操作的数据！');
                return;
            }
            // 催发票要求当前合同下的开题应开票金额不能小于0(正常是大于等于0的但系统可能会出现负值，负值和0一样不允许催发票)
            if (type === 'payment') {
                const arr: string[] = [];
                const isAllProposalInvoiceAmount = selectedRows.every((item) => {
                    if (item.proposal_invoice_amount <= 0) {
                        arr.push(item.contract_code);
                    }
                    return item.proposal_invoice_amount > 0;
                });
                if (!isAllProposalInvoiceAmount) {
                    message.warning(`合同编号为${arr.join(',')}的开题应开票金额不能小于0`);
                    return;
                }
            } else if (type === 'invoice') {
                const arr: string[] = [];
                const isreceivableAmount = selectedRows.every((item) => {
                    if (
                        item.invoice_rec_amount <= 0 &&
                        item.proposal_rec_amount <= 0 &&
                        item.completed_rec_amount <= 0
                    ) {
                        arr.push(item.contract_code);
                    }
                    return item.invoice_rec_amount > 0 || item.proposal_rec_amount > 0 || item.completed_rec_amount > 0;
                });
                if (!isreceivableAmount) {
                    message.warning(`合同编号为${arr.join(',')}的应收金额不能小于0`);
                    return;
                }
            }
            pageMap[page].setData({
                type,
                list,
                activeKey,
                ids: selectedRowKeys,
            });
            addTabKeys(pageMap[page].detail);
        };
    };
    return (
        <Fragment>
            {invoicingArr.includes(activeKey) && getPermission('pms_business_receivable_data_invoice_remind') && (
                <BaseButton
                    type="primary"
                    style={{ marginRight: 16 }}
                    iconType="font"
                    icon="icon-urge_ticket"
                    onClick={onChange('payment')}
                >
                    催开票
                </BaseButton>
            )}
            {getPermission('pms_business_receivable_data_payment_remind') && (
                <BaseButton type="cancel" icon="icon-urge_playback" onClick={onChange('invoice')}>
                    催回款
                </BaseButton>
            )}
        </Fragment>
    );
};
export default Index;
