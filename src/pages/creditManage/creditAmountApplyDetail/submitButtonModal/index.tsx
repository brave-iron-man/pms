import React, { useState } from 'react';
import { Input, message } from 'antd';
import { BaseModal, BaseButton } from '@/uiComponents';
import { FormInstance } from 'antd/lib';
import request, { apiMap } from '@/server';
import dayjs from 'dayjs';
import { decimalNumRe, negativeDecimalNumRe } from '@/utils/regular';
import { tabsStore } from '@/stores';
import { set } from 'mobx';

interface IProps {
    form: FormInstance;
    type: 'save' | 'submit';
    baseInfo: ObjType;
    node: 'apply' | 'approval';
    selectedSale: ObjType;
    selectedOrder: ObjType;
    credit_type: 0 | 1 | 2;
    targetId?: string;
    setTargetId: (id: string) => void;
    contractId?: string;
    getDetailData?: (ids: string[]) => void;
    list?: () => void;
}

const Index: React.FC<IProps> = (props) => {
    const {
        form,
        type,
        baseInfo,
        node,
        selectedSale,
        selectedOrder,
        credit_type,
        contractId,
        getDetailData,
        targetId,
        setTargetId,
        list,
    } = props;
    const detailKey = tabsStore.activeKey;
    const { removeTabKeys } = tabsStore;
    const [open, setOpen] = useState<boolean>(false);
    const [inputValue, setInputValue] = useState<string>('');

    const getTooltip = () => {
        // 申请信用金额
        const apply_credit_amount = form.getFieldValue('apply_credit_amount')?.toString()?.replace(/,/g, '') || 0;
        // 预计开题金额/结题单总金额
        const proposal_amount = form.getFieldValue('proposal_amount')?.toString()?.replace(/,/g, '') || 0;
        const isCreditGreaterProposal = apply_credit_amount > proposal_amount;
        return (
            <span>
                <span style={{ color: 'red' }}>
                    {isCreditGreaterProposal
                        ? credit_type
                            ? '申请信用额大于结题单总金额，'
                            : '申请信用金额大于预计开题金额，'
                        : ''}
                </span>
                {type === 'submit' ? '确定要把单据提交到下一个页面吗？' : '确定保存吗？'}
            </span>
        );
    };
    const transTime = (val: Date) => {
        return dayjs(val).format('YYYY-MM-DD');
    };

    const saveForm = async () => {
        try {
            // 当type为submit时进行表单校验，为save时直接获取表单值
            // const formValues = type === 'submit' ? await form.validateFields() : form.getFieldsValue();
            const formValues = form.getFieldsValue();
            if (formValues) {
                if (type === 'save') {
                    if (typeof formValues.apply_credit_amount === 'string' && formValues.apply_credit_amount) {
                        if (!negativeDecimalNumRe.test(formValues.apply_credit_amount.replace(/,/g, ''))) {
                            message.warning('请输入正确的申请信用金额！');
                            return;
                        }
                    }
                    if (typeof formValues.proposal_amount === 'string' && formValues.proposal_amount) {
                        if (!negativeDecimalNumRe.test(formValues.proposal_amount.replace(/,/g, ''))) {
                            message.warning('请输入正确的开题金额！');
                            return;
                        }
                    }
                }

                const { status, msg } = await request.post(apiMap.saveCreditTask, {
                    datas: {
                        creditTask: {
                            ...baseInfo,
                            ...formValues,
                            id: targetId,
                            depart_id: selectedSale.dept_id || baseInfo.depart_id,
                            apply_user_id: selectedSale.id,
                            detail_id: '',
                            sampleorder_id: '',
                            proposaltask_id: '',
                            [selectedOrder.field]: selectedOrder.id,
                            contract_id: contractId,
                            credit_type: credit_type,
                            apply_user: selectedSale.user_name,
                            apply_credit_amount: +formValues.apply_credit_amount,
                            proposal_amount: +formValues.proposal_amount,
                            verif_date: transTime(formValues.verif_date),
                        },
                        node: node,
                        remark: inputValue,
                        flag: type === 'submit' ? true : false,
                    },
                });
                if (status.value === 200) {
                    message.success(type === 'submit' ? '提交成功' : '保存成功');
                    if (type === 'save') {
                        setTargetId(msg);
                        getDetailData?.([msg]);
                    } else {
                        removeTabKeys(detailKey);
                    }
                    list?.();
                    setOpen(false);
                } else {
                    message.error(msg);
                }
                setInputValue('');
            }
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <>
            <BaseButton
                type={type === 'submit' ? 'cancel' : 'success'}
                iconType="symbol"
                icon={type === 'submit' ? 'icon-submitc' : 'icon-save'}
                style={{ marginRight: '10px' }}
                onClick={() => {
                    if (type === 'save') {
                        if (credit_type === 0) {
                            if (!form.getFieldValue('storage_code')) {
                                message.warning('入库单号不能为空！');
                                return;
                            }
                        } else {
                            if (!form.getFieldValue('task_code')) {
                                message.warning('开题单号不能为空！');
                                return;
                            }
                        }
                        setOpen(true);
                    } else {
                        form.validateFields().then(() => {
                            setOpen(true);
                        });
                    }
                }}
            >
                {type === 'submit' ? '提交' : '保存'}
            </BaseButton>
            <BaseModal
                title={type === 'submit' ? '提交操作' : '保存操作'}
                titleIcon={type === 'submit' ? 'icon-submitc' : 'icon-save'}
                open={open}
                onOk={saveForm}
                onCancel={() => setOpen(false)}
            >
                <div style={{ marginBottom: '10px' }}>{getTooltip()}</div>
                <Input.TextArea
                    value={inputValue}
                    placeholder={'请输入备注信息'}
                    onChange={(e) => setInputValue(e.target.value)}
                />
            </BaseModal>
        </>
    );
};

export default Index;
