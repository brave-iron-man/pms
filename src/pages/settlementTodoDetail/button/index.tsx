import React, { useRef } from 'react';
import { FormInstance, message } from 'antd';
import Big from 'big.js';
import { BaseButton } from '@/uiComponents';
import request, { apiMap } from '@/server';
import { tabsStore } from '@/stores';

interface Props {
    form: FormInstance;
    disabled: boolean;
    emailData: ObjType;
    customerSettlement: ObjType[];
    settlementBaseInfo: ObjType[];
    emailList: ObjType[];
}
const Index = ({ form, disabled, emailData, customerSettlement, settlementBaseInfo, emailList }: Props) => {
    const { removeTabKeys } = tabsStore;
    const sendCodeRef = useRef<string[]>([]);

    // 提交
    const settlementSubmit = async () => {
        let sampleNumArr: string[] = [];
        let totalProposalAmountArr: string[] = [];
        const arr: ObjType[] = [];
        emailList.forEach(({ operate, send_count, ...rest }) => {
            arr.push(rest);
        });
        customerSettlement.forEach((item) => {
            sampleNumArr.push(item.sample_num.toString());
            totalProposalAmountArr.push(item.total_proposal_amount.toString());
        });
        const sampleNum = sampleNumArr.reduce((pre, cur) => pre.plus(cur), new Big('0')).toString();
        const totalProposalAmount = totalProposalAmountArr.reduce((pre, cur) => pre.plus(cur), new Big('0')).toString();
        if (settlementBaseInfo[0].sample_num !== sampleNum) {
            message.error('客户结算列表开题样本数量错误，请修正！');
            return;
        } else if (settlementBaseInfo[0].total_proposal_amount !== totalProposalAmount) {
            message.error('客户结算列表开题金额错误，请修正！');
            return;
        } else {
            for (let i = 0; i < emailList.length; i++) {
                if (!emailData[emailList[i].task_code]) {
                    message.warning(`邮件列表下订单为${emailList[i].task_code}没有编辑邮件信息，请填写邮件信息！`);
                    return;
                }
            }
        }
        const { data, status, msg } = await request.post(apiMap.settlementSubmit, {
            datas: {
                emailList: arr,
                customerSettle: customerSettlement,
            },
        });

        if (status.value === 200) {
            emailList.forEach((item) => {
                settlementEmailSend({
                    type: item.type,
                    id: data.settlement_id,
                    task_code: item.task_code,
                    emailContent: emailData[item.task_code],
                });
            });
        } else {
            message.error(msg);
        }
    };
    // 邮件发送
    const settlementEmailSend = ({ id, type, task_code, emailContent }: ObjType) => {
        const { main, rest } = emailContent;
        const { fileInfo, ...other } = main;
        const formData = new FormData();
        formData.append('id', id);
        formData.append('code', task_code);
        formData.append('type', type);
        formData.append(
            'emailModel',
            JSON.stringify({
                ...other,
                ...rest,
            })
        );
        if (fileInfo?.length) {
            fileInfo.forEach((file: any) => {
                formData.append('files', file);
            });
        }
        request
            .post(apiMap.settlementEmailSend, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            })
            .then(({ status, msg }) => {
                if (status.value !== 200) {
                    message.error(msg);
                }
                removeTabChange(task_code);
            })
            .catch(() => {
                removeTabChange(task_code);
            });
    };
    const removeTabChange = (code: string) => {
        sendCodeRef.current.push(code);
        if (sendCodeRef.current.length === emailList.length) {
            removeTabKeys('settlementTodoDetail');
        }
    };
    const submitChange = () => {
        form.validateFields().then(() => {
            settlementSubmit();
        });
    };
    return (
        <BaseButton type="cancel" icon="icon-submitc" disabled={disabled} onClick={submitChange}>
            提交并发送
        </BaseButton>
    );
};
export default Index;
