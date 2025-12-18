import React, { useState } from 'react';
import { Input, message } from 'antd';
import { BaseModal, BaseButton } from '@/uiComponents';
import { FormInstance } from 'antd/lib';
import request, { apiMap } from '@/server';
import { contractManageStore, tabsStore } from '@/stores';
import dayjs from 'dayjs';
import { toJS } from 'mobx';
import { ListDataType } from '..';

interface IProps {
    type: 'back' | 'pass';
    form?: FormInstance;
    resultList: ListDataType;
}

const Index: React.FC<IProps> = (props) => {
    const { removeTabKeys } = tabsStore;
    const { billReviewDetail } = contractManageStore;
    const { type, resultList, form } = props;
    const [open, setOpen] = useState<boolean>(false);
    const [inputValue, setInputValue] = useState<string>('');

    const transTime = (val: Date) => {
        return dayjs(val).format('YYYY-MM-DD');
    };

    const confirmPass = async () => {
        try {
            const values = await form?.validateFields();
            const { build_date, reconcile_end, reconcile_start, ...rest } = values;

            const { status, msg } = await request.post(apiMap.saveStatement, {
                datas: {
                    statement: {
                        ...rest,
                        id: toJS(billReviewDetail.ids)[0],
                        build_date: transTime(build_date),
                        reconcile_end: transTime(reconcile_end),
                        reconcile_start: transTime(reconcile_start),
                    },
                    stateContractList: resultList.contractInfo,
                    stateInvoiceList: resultList.invoiceInfo,
                    stateProposalTaskList: resultList.proposalTaskInfo,
                    node: 'approval',
                    flag: true,
                    remark: inputValue,
                },
            });
            if (status.value === 200) {
                message.success('审核成功');
                setOpen(false);
                removeTabKeys('billReviewDetail');
                billReviewDetail?.list?.();
            } else {
                message.error('审核失败:' + msg);
            }
        } catch (error) {
            console.log(error);
        }
    };

    const confirmBack = async () => {
        try {
            const { status } = await request.post(apiMap.retract, {
                ids: toJS(billReviewDetail.ids),
                datas: {
                    node: 'approval',
                    remark: inputValue,
                },
            });
            if (status.value === 200) {
                message.success('退回成功');
                setOpen(false);
                removeTabKeys('billReviewDetail');
                billReviewDetail?.list?.();
            } else {
                message.error('退回失败');
            }
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <>
            <BaseButton
                type={type === 'pass' ? 'cancel' : 'danger'}
                iconType="symbol"
                icon={type === 'pass' ? 'icon-statement_review' : 'icon-statement_recall'}
                style={{ marginRight: '10px' }}
                onClick={() => setOpen(true)}
            >
                {type === 'pass' ? '审核通过' : '退回'}
            </BaseButton>
            <BaseModal
                title={type === 'pass' ? '审核操作' : '退回操作'}
                titleIcon={type === 'pass' ? 'icon-blue_statement_review' : 'icon-red_statement_recall'}
                open={open}
                onOk={type === 'pass' ? confirmPass : confirmBack}
                onCancel={() => setOpen(false)}
            >
                <span>{type === 'pass' ? '确定要审核通过吗？' : '确定退回吗？'}</span>
                <Input
                    value={inputValue}
                    placeholder={'请输入备注信息'}
                    style={{ marginTop: '10px' }}
                    onChange={(e) => setInputValue(e.target.value)}
                />
            </BaseModal>
        </>
    );
};

export default Index;
