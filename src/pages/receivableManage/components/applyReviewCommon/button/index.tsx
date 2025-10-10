import React, { Fragment } from 'react';
import { message } from 'antd';
import { BaseButton } from '@/uiComponents';
import ButtonRemarkModal from '@/components/buttonRemarkModal';
import request, { apiMap } from '@/server';
import { tabsStore, receivableManageStore } from '@/stores';
import { getPermission } from '@/utils/tools';

interface Apply {
    activeKey: string;
    selectedRowKeys: React.Key[];
    list: () => void;
}

const apis: Record<string, string> = {
    submit: apiMap.badDebtApplyListSubmit,
    delete: apiMap.badDebtApplyListDelete,
    withdraw: apiMap.badDebtApplyListWithdraw,
};
const ApplyButton = ({ activeKey, selectedRowKeys, list }: Apply) => {
    const { addTabKeys } = tabsStore;
    const { setBadDebtApply } = receivableManageStore;

    // 提交、删除、撤回
    const onChange = (type: string) => {
        return async (remark?: string) => {
            const { status, msg } = await request.post(apis[type], {
                ids: selectedRowKeys,
                datas: {
                    remark,
                },
            });
            if (status.value === 200) {
                list();
            } else {
                message.error(msg);
            }
        };
    };
    return activeKey === '0' ? (
        <Fragment>
            {getPermission('pms_business_receivable_bad_debt_apply_create') && (
                <BaseButton
                    type="primary"
                    icon="icon-bad_debt_apply"
                    iconType="font"
                    style={{ marginRight: 16 }}
                    onClick={() => {
                        setBadDebtApply({
                            list,
                            type: 'create',
                            disabled: false,
                        });
                        addTabKeys('badDebtApplyDetail');
                    }}
                >
                    新建申请
                </BaseButton>
            )}
            {getPermission('pms_business_receivable_bad_debt_apply_submit') && (
                <ButtonRemarkModal
                    text="提交"
                    type="cancel"
                    icon="icon-bad_debt_submit"
                    title="确定要把单据提交到下一个页面"
                    titleIcon="icon-bad_debt_submit"
                    selectedRowKeys={selectedRowKeys}
                    list={onChange('submit')}
                />
            )}
            {getPermission('pms_business_receivable_bad_debt_apply_delete') && (
                <ButtonRemarkModal
                    text="删除"
                    type="danger"
                    icon="icon-bad_debt_del"
                    title="确定要删除此单据"
                    titleIcon="icon-bad_debt_del"
                    selectedRowKeys={selectedRowKeys}
                    list={onChange('delete')}
                />
            )}
        </Fragment>
    ) : (
        getPermission('pms_business_receivable_bad_debt_apply_withdraw') && (
            <ButtonRemarkModal
                text="撤回"
                type="cancel"
                icon="icon-bad_debt_back"
                title="确定要把已提交的单据撤回"
                titleIcon="icon-bad_debt_back"
                selectedRowKeys={selectedRowKeys}
                list={onChange('withdraw')}
            />
        )
    );
};

interface Review {
    activeKey: string;
    selectedRowKeys: React.Key[];
    list: () => void;
}
const ReviewButton = ({ activeKey, selectedRowKeys, list }: Review) => {
    // 退回
    const badDebtAuditList = async (remark?: string) => {
        const { status, msg } = await request.post(apiMap.badDebtAuditList, {
            ids: selectedRowKeys,
            datas: {
                remark,
                tab_status: -1, // 0，通过；-1，驳回
            },
        });
        if (status.value === 200) {
            list();
        } else {
            message.error(msg);
        }
    };
    return (
        activeKey === '0' &&
        getPermission('pms_business_receivable_bad_debt_audit_reject') && (
            <ButtonRemarkModal
                text="退回"
                type="danger"
                icon="icon-back1-copy"
                title="确定要把订单退回到上一个页面"
                titleIcon="icon-c_back-copy"
                selectedRowKeys={selectedRowKeys}
                list={badDebtAuditList}
            />
        )
    );
};

interface Props {
    type: string;
    activeKey: string;
    selectedRowKeys: React.Key[];
    list: () => void;
}
const Index = ({ type, activeKey, selectedRowKeys, list }: Props) => {
    return type === 'review' ? (
        <ReviewButton activeKey={activeKey} selectedRowKeys={selectedRowKeys} list={list} />
    ) : (
        <ApplyButton activeKey={activeKey} selectedRowKeys={selectedRowKeys} list={list} />
    );
};

export default Index;
