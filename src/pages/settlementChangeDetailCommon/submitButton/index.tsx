import React, { Fragment, useState } from 'react';
import { FormInstance, Input, message } from 'antd';
import { BaseButton, BaseModal } from '@/uiComponents';
import request, { apiMap } from '@/server';
import { getItem } from '@/utils/tools';
import { tabsStore } from '@/stores';
import { getAmountFields } from '../data';
import { getPermission } from '@/utils/tools';

const getTooltip = (type: string, checkResult: boolean) => {
    if (type === 'apply') {
        return {
            title: '确定要把单据提交到结算单审核页面',
            titleIcon: 'icon-choice',
        };
    } else {
        if (checkResult) {
            return {
                title: '确定要审核通过此单据',
                titleIcon: 'icon-approve1',
            };
        }
        return {
            title: '确定要审核拒绝此单据',
            titleIcon: 'icon-review_return',
        };
    }
};

interface Props {
    id: string;
    form: FormInstance;
    type: string;
    change_type: number;
    disabled: boolean;
    dataSource: ObjType[];
    list?: () => void;
}

const Index = ({ id, form, type, change_type, disabled, dataSource, list }: Props) => {
    const { removeTabKeys } = tabsStore;
    const [open, setOpen] = useState<boolean>(false);
    const [checkResult, setCheckResult] = useState<boolean>(false);
    const [inputValue, setInputValue] = useState<string>('');

    console.log(change_type);

    // 提交
    const settleChangeSubmit = async () => {
        const { userInfo } = getItem('userStore');
        const { status, msg } = await request.post(apiMap.settleChangeSubmit, {
            datas: {
                detail: dataSource,
                change_type,
                settlement_id: id,
                business_id: userInfo?.id,
                business_name: userInfo?.user_name,
            },
        });
        if (status.value === 200) {
            removeTabKeys(type === 'apply' ? 'settlementChangeApplyDetail' : 'settlementChangeReviewDetail');
            handleCancel();
            list?.();
        } else {
            message.error(msg);
        }
    };
    // 审核
    const checkSubmit = async () => {
        const obj: ObjType = {};
        if (checkResult && !change_type) {
            obj.detail = [];
            dataSource.forEach(({ detail_id, comm_point_changed, remark }) => {
                obj.detail.push({
                    id: detail_id,
                    comm_point_changed,
                    remark,
                });
            });
        }
        const { status, msg } = await request.post(apiMap.checkSubmit, {
            ids: [id],
            datas: {
                ...obj,
                check_result: checkResult,
                remark: inputValue || undefined,
            },
        });
        if (status.value === 200) {
            removeTabKeys(type === 'apply' ? 'settlementChangeApplyDetail' : 'settlementChangeReviewDetail');
            handleCancel();
            list?.();
        } else {
            message.error(msg);
        }
    };

    const validatorChange = (k: string) => {
        return () => {
            form.validateFields().then(() => {
                setOpen(true);
                setCheckResult(k === 'pass');
            });
        };
    };

    const handleCancel = () => {
        setInputValue('');
        setOpen(false);
    };

    return (
        <Fragment>
            {type === 'apply' ? (
                <BaseButton
                    disabled={disabled}
                    type="cancel"
                    icon="icon-choice"
                    iconType="font"
                    onClick={validatorChange('submit')}
                >
                    提交
                </BaseButton>
            ) : (
                <Fragment>
                    {getPermission('pms_operation_settlement_change_audit_approve') && (
                        <BaseButton
                            iconType="font"
                            type="primary"
                            icon="icon-approve1"
                            disabled={disabled}
                            style={{ marginRight: 16 }}
                            onClick={validatorChange('pass')}
                        >
                            审核通过
                        </BaseButton>
                    )}
                    {getPermission('pms_operation_settlement_change_audit_reject') && (
                        <BaseButton
                            disabled={disabled}
                            type="cancel"
                            icon="icon-review_return"
                            iconType="font"
                            onClick={validatorChange('refuse')}
                        >
                            审核不通过
                        </BaseButton>
                    )}
                </Fragment>
            )}
            <BaseModal
                open={open}
                onCancel={handleCancel}
                {...getTooltip(type, checkResult)}
                onOk={type === 'apply' ? settleChangeSubmit : checkSubmit}
            >
                <div style={{ display: 'flex' }}>
                    <span style={{ marginRight: 10, whiteSpace: 'nowrap' }}>备注</span>
                    <Input.TextArea
                        value={inputValue}
                        placeholder="请输入备注"
                        onChange={(e) => setInputValue(e.target.value)}
                    />
                </div>
            </BaseModal>
        </Fragment>
    );
};

export default Index;
