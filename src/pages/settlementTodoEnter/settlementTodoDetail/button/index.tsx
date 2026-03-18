import React, { useRef } from 'react';
import { FormInstance, message } from 'antd';
import Big from 'big.js';
import dayjs from 'dayjs';
import { BaseButton } from '@/uiComponents';
import request, { apiMap } from '@/server';
import { tabsStore } from '@/stores';

interface Props {
    form: FormInstance;
    disabled: boolean;
    emailData: ObjType;
    operationSettlement: ObjType[];
    customerSettlement: ObjType[];
    settlementBaseInfo: ObjType[];
    emailList: ObjType[];
    list?: () => void;
}
const Index = ({
    list,
    form,
    disabled,
    emailData,
    operationSettlement,
    customerSettlement,
    settlementBaseInfo,
    emailList,
}: Props) => {
    const { removeTabKeys } = tabsStore;
    const sendCodeRef = useRef<string[]>([]);

    console.log(emailList);

    // 提交
    const settlementSubmit = async () => {
        let sampleNumArr: string[] = [];
        let totalProposalAmountArr: string[] = [];
        const arr: ObjType[] = [];
        const businessSettle: ObjType = [];
        const customerSettle: ObjType = [];

        // 运营
        operationSettlement.forEach((item) => {
            businessSettle.push({
                ...item,
                sample_num: Number(item.sample_num.replace(/,/g, '')),
                total_proposal_amount: Number(item.total_proposal_amount.replace(/,/g, '')),
            });
        });

        // 邮件
        emailList.forEach(({ operate, send_count, proposaltask_id, id, ...rest }) => {
            arr.push({
                ...rest,
                id: id || null,
                proposaltask_id: proposaltask_id || null,
                send_num: typeof rest.send_num === 'string' ? Number(rest.send_num.replace(/,/g, '')) : rest.send_num,
            });
        });

        // 客户
        customerSettlement.forEach((item) => {
            customerSettle.push({
                ...item,
                sample_num:
                    typeof item.sample_num === 'string' ? Number(item.sample_num.replace(/,/g, '')) : item.sample_num,
                total_proposal_amount:
                    typeof item.total_proposal_amount === 'string'
                        ? Number(item.total_proposal_amount.replace(/,/g, ''))
                        : item.total_proposal_amount,
            });
            sampleNumArr.push((item.sample_num ?? 0).toString().replace(/,/g, ''));
            totalProposalAmountArr.push((item.total_proposal_amount ?? 0).toString().replace(/,/g, ''));
        });
        const sampleNum = sampleNumArr.reduce((pre, cur) => pre.plus(cur), new Big('0')).toString();
        const totalProposalAmount = totalProposalAmountArr.reduce((pre, cur) => pre.plus(cur), new Big('0')).toString();

        if (Number(settlementBaseInfo[0].settle_num.replace(/,/g, '')) !== Number(sampleNum)) {
            message.warning('客户结算列表开题样本数量错误，请修正！');
            return;
        } else if (Number(settlementBaseInfo[0].settle_amount.replace(/,/g, '')) !== Number(totalProposalAmount)) {
            message.warning('客户结算列表开题金额错误，请修正！');
            return;
        } else {
            for (let i = 0; i < emailList.length; i++) {
                if (!emailData[emailList[i].task_code]) {
                    message.warning(`邮件列表下单号为${emailList[i].task_code}没有编辑邮件信息，请填写邮件信息！`);
                    return;
                }
            }
        }

        const { data, status, msg } = await request.post(apiMap.settlementSubmit, {
            datas: {
                emailList: arr,
                customerSettle,
                businessSettle,
                baseInfoMap: {
                    ...settlementBaseInfo[0],
                    settle_num: Number(settlementBaseInfo[0].settle_num.replace(/,/g, '')),
                    settle_amount: Number(settlementBaseInfo[0].settle_amount.replace(/,/g, '')),
                },
            },
        });

        if (status.value === 200) {
            console.log(emailList);
            emailList.forEach((item) => {
                console.log(item);
                if (item?.task_code?.startsWith('JS')) {
                    emailData[item.task_code].main.content = emailData[item.task_code].main.content.replaceAll(
                        '{{url}}',
                        import.meta.env.VITE_WEBSITE_BASE_URL + `/pms/settlementConfirmation/${data.settlement_id}`,
                    );
                } else {
                    emailData[item.task_code].main.content = emailData[item.task_code].main.content.replace(
                        '{{send_date}}',
                        dayjs().format('YYYY-MM-DD'),
                    );
                }
                emailData[item.task_code].main.content = emailData[item.task_code].main.content.replace(
                    /<table style="[^"]*">/g,
                    '<table style="width: 100%; border-collapse: collapse; font-size: 12px; font-family: 微软雅黑; border: 1px solid #000;">',
                );
                emailData[item.task_code].main.content = emailData[item.task_code].main.content.replace(
                    /<td\s+([^>]*?)style\s*=\s*(["'])(.*?)\2([^>]*)>/g,
                    (match: string, before: string, quote: string, oldStyle: string, after: string) =>
                        `<td ${before} style="width: auto; text-align: center; border: 1px solid #000;" ${after}>`,
                    // '<td colSpan="1" rowSpan="1" style="width: auto; text-align: center; border: 1px solid #000;">',
                );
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
            }),
        );
        if (fileInfo?.length) {
            fileInfo.forEach((file: any) => {
                formData.append('files', file);
            });
        }
        request
            .post(apiMap.settlementEmailSend + `?task_code=${task_code}`, formData, {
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
        console.log(sendCodeRef.current);
        console.log(emailList);
        if (sendCodeRef.current.length === emailList.length) {
            removeTabKeys('settlementTodoDetail');
            list?.();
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
