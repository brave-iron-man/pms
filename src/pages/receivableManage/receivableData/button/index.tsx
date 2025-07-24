import React, { Fragment } from 'react';
import { BaseButton } from '@/uiComponents';
import { receivableManageStore, tabsStore } from '@/stores';
import { message } from 'antd';

const invoicingArr = ['0', '2'];

type Props = {
    activeKey: string;
    selectedRowKeys: React.Key[];
    selectedRows: Record<string, any>[];
    list: () => void;
};
const Index = ({ activeKey, selectedRowKeys, selectedRows, list }: Props) => {
    const { addTabKeys } = tabsStore;
    const { setReceivableData } = receivableManageStore;

    // 催开票和回款
    const onChange = (type: string) => {
        return () => {
            if (!selectedRowKeys.length) {
                message.warning('请选择要操作的数据！');
                return;
            }
            // 催发票要求当前合同下的开题应开票金额不能小于0(正常是大于等于0的但系统可能会出现负值，负值和0一样不允许催发票)
            if (type === 'invoice') {
                const arr: string[] = [];
                const isAllProposalInvoiceAmount = selectedRows.every((item) => {
                    if (item.proposal_invoice_amount <= 0) {
                        arr.push(item.contract_code);
                    }
                    return item.proposal_invoice_amount > 0;
                });
                if (!isAllProposalInvoiceAmount) {
                    message.warning(`合同编号号为${arr.join(',')}的开题应开票金额不能小于0}`);
                    return;
                }
            }
            setReceivableData({
                type,
                list,
                activeKey,
                ids: selectedRowKeys,
            });
            addTabKeys('receivableDataDetail');
        };
    };
    return (
        <Fragment>
            {invoicingArr.includes(activeKey) && (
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
            <BaseButton type="cancel" icon="icon-urge_playback" onClick={onChange('invoice')}>
                催回款
            </BaseButton>
        </Fragment>
    );
};
export default Index;
