import React, { useState } from 'react';
import { Input, message } from 'antd';
import { BaseModal, BaseButton } from '@/uiComponents';
import { FormInstance } from 'antd/lib';
import request, { apiMap } from '@/server';
import dayjs from 'dayjs';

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
    } = props;
    const [open, setOpen] = useState<boolean>(false);
    const [inputValue, setInputValue] = useState<string>('');

    const transTime = (val: Date) => {
        return dayjs(val).format('YYYY-MM-DD');
    };

    const saveForm = async () => {
        try {
            // 当type为submit时进行表单校验，为save时直接获取表单值
            const formValues = type === 'submit' ? await form.validateFields() : form.getFieldsValue();
            if (formValues) {
                const res = await request.post(apiMap.saveCreditTask, {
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
                const { status, msg } = res;
                if (status.value === 200) {
                    message.success(type === 'submit' ? '提交成功' : '保存成功');
                    if (type === 'save') {
                        setTargetId(msg);
                        getDetailData?.([msg]);
                    }
                    setOpen(false);
                } else {
                    message.error(type === 'submit' ? '提交失败' : '保存失败');
                }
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
                onClick={() => setOpen(true)}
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
                <span>{type === 'submit' ? '确定要把单据提交到下一个页面吗？' : '确定保存吗？'}</span>
                <Input
                    value={inputValue}
                    placeholder={'请输入备注信息'}
                    onChange={(e) => setInputValue(e.target.value)}
                />
            </BaseModal>
        </>
    );
};

export default Index;
