import React, { useEffect, useState } from 'react';
import { Input, message } from 'antd';
import { BaseModal, BaseButton } from '@/uiComponents';
import { FormInstance } from 'antd/lib';
import request, { apiMap } from '@/server';
import dayjs from 'dayjs';
import { contractManageStore, tabsStore } from '@/stores';

interface IProps {
    form: FormInstance;
    resultList: any;
    type: 'save' | 'submit';
}

const Index: React.FC<IProps> = (props) => {
    const { billApplicationDetail } = contractManageStore;
    const { removeTabKeys } = tabsStore;
    const { form, resultList, type } = props;
    const [open, setOpen] = useState<boolean>(false);
    const [inputValue, setInputValue] = useState<string>('');
    const [id, setId] = useState<string>('');

    useEffect(() => {
        if (billApplicationDetail.type !== 'create') {
            setId(billApplicationDetail.ids?.[0] || '');
        }
    }, [billApplicationDetail]);
    const transTime = (val: Date) => {
        return dayjs(val).format('YYYY-MM-DD');
    };

    const saveForm = async () => {
        try {
            // 当type为submit时进行表单校验，为save时直接获取表单值
            const formValues = type === 'submit' ? await form.validateFields() : form.getFieldsValue();
            if (formValues) {
                const res = await request.post(apiMap.saveStatement, {
                    datas: {
                        statement: {
                            ...formValues,
                            id: id || undefined,
                            build_date: transTime(formValues.build_date),
                            reconcile_start: transTime(formValues.reconcile_start),
                            reconcile_end: transTime(formValues.reconcile_end),
                        },
                        stateContractList: resultList.contractInfo,
                        stateInvoiceList: resultList.invoiceInfo,
                        stateProposalTaskList: resultList.proposalTaskInfo,
                        node: 'apply',
                        flag: type === 'submit' ? true : false,
                        remark: type === 'submit' ? inputValue : undefined,
                    },
                });
                const { status, msg, data } = res;
                if (status.value === 200) {
                    message.success(type === 'submit' ? '提交成功' : '保存成功');
                    setOpen(false);
                    if (type === 'save') {
                        setId(data.id);
                    } else {
                        billApplicationDetail?.list?.();
                        removeTabKeys('billApplicationDetail');
                    }
                } else {
                    message.error(msg);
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
                open={open}
                onOk={saveForm}
                onCancel={() => setOpen(false)}
            >
                <span>{type === 'submit' ? '确定要把单据提交到下一个页面吗？' : '确定保存吗？'}</span>
                {type === 'submit' && (
                    <Input
                        value={inputValue}
                        placeholder={'请输入备注信息'}
                        onChange={(e) => setInputValue(e.target.value)}
                    />
                )}
            </BaseModal>
        </>
    );
};

export default Index;
