import React, { Fragment } from 'react';
import { message } from 'antd';
import ButtonRemarkModal from '@/components/buttonRemarkModal';
import { BaseButton } from '@/uiComponents';
import request, { apiMap } from '@/server';
import { tabsStore } from '@/stores';
import { getPermission } from '@/utils/tools';

type Apply = {
    type: string;
    module: string;
    typeMap: ObjType;
    activeKey: string;
    selectedRowKeys: React.Key[];
    list: () => void;
};

const apis: Record<string, string> = {
    submit: apiMap.getAdvanceApplySubmit,
    delete: apiMap.getAdvanceApplyDelete,
    retract: apiMap.getAdvanceApplyRetract,
    check: apiMap.getAdvanceApplyCheck,
    back: apiMap.getAdvanceApplyBack,
};
const ApplyButton = ({ type, module, typeMap, activeKey, selectedRowKeys, list }: Apply) => {
    const { addTabKeys } = tabsStore;

    const createChange = () => {
        addTabKeys(typeMap[module][type].detail);
        typeMap[module][type].setData({ type: 'create', activeKey, list });
    };

    // 提交、删除、撤回
    const onChange = (k: string) => {
        return async (remark?: string) => {
            const { status, msg } = await request.post(apis[k], {
                ids: selectedRowKeys,
                remark,
            });
            if (status.value === 200) {
                list?.();
            } else {
                message.error(msg);
            }
        };
    };
    return activeKey === '-1' ? (
        <Fragment>
            {getPermission('pms_business_advance_claim_apply_create') && (
                <BaseButton
                    type="primary"
                    icon="icon-bad_debt_apply"
                    iconType="font"
                    style={{ marginRight: 16 }}
                    onClick={createChange}
                >
                    新建申请
                </BaseButton>
            )}
            {getPermission('pms_business_advance_claim_apply_submit') && (
                <ButtonRemarkModal
                    text="提交"
                    type="cancel"
                    icon="icon-audit_submit"
                    title="确定要把单据提交到下一个页面"
                    selectedRowKeys={selectedRowKeys}
                    list={onChange('submit')}
                />
            )}
            {getPermission('pms_business_advance_claim_apply_delete') && (
                <ButtonRemarkModal
                    text="删除"
                    type="danger"
                    icon="icon-audit_del"
                    title="确定要删除此单据"
                    selectedRowKeys={selectedRowKeys}
                    list={onChange('delete')}
                />
            )}
        </Fragment>
    ) : (
        getPermission('pms_business_advance_claim_apply_withdraw') && (
            <ButtonRemarkModal
                text="撤回"
                type="cancel"
                icon="icon-audit_back"
                title="确定要把已提交的单据撤回"
                selectedRowKeys={selectedRowKeys}
                list={onChange('retract')}
            />
        )
    );
};

interface Props extends Apply {
    type: string;
    module: string;
    typeMap: ObjType;
}
const Index = ({ type, module, typeMap, activeKey, selectedRowKeys, list }: Props) => {
    // 审核通过、退回
    const checkBack = (k: string) => {
        return async (remark?: string) => {
            const { status, msg } = await request.post(apis[k], {
                ids: selectedRowKeys,
                remark,
            });

            if (status.value === 200) {
                list?.();
            } else {
                message.error(msg);
            }
        };
    };

    return type === 'apply' ? (
        <ApplyButton
            type={type}
            module={module}
            typeMap={typeMap}
            activeKey={activeKey}
            selectedRowKeys={selectedRowKeys}
            list={list}
        />
    ) : (
        activeKey === '-1' && (
            <Fragment>
                {getPermission('pms_business_advance_claim_audit_approve') && (
                    <ButtonRemarkModal
                        text="审核通过"
                        type="cancel"
                        icon="icon-audit_submit"
                        title="确定要把订单通过审核"
                        selectedRowKeys={selectedRowKeys}
                        list={checkBack('check')}
                    />
                )}
                {getPermission('pms_business_advance_claim_audit_reject') && (
                    <ButtonRemarkModal
                        text="退回"
                        type="danger"
                        icon="icon-back1-copy"
                        title="确定要把订单退回到上一个页面"
                        selectedRowKeys={selectedRowKeys}
                        list={checkBack('back')}
                    />
                )}
            </Fragment>
        )
    );
};

export default Index;
