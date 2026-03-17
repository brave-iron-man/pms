import React, { useEffect, Fragment, useState } from 'react';
import { Form, Input, message, Select } from 'antd';
import { Drawer, BaseButton } from '@/uiComponents';
import Editor from '@/components/editor';
import MultiEmailInput from '@/components/multiEmailInput';
import FilesLocalUpload from '@/components/filesLocalUpload';
import request, { apiMap } from '@/server';
import { customerSettlementColumns } from '../data';

const getResetTdStyle = () => {
    return 'width: auto; text-align: center; border: 1px solid #000;';
};

interface Props {
    id: string; // 结算单id
    disabled: boolean;
    operationSettlement: ObjType[];
    settlementBaseInfo: ObjType[];
    customerSettlement: ObjType[];
    emailData: ObjType;
    setEmailData: (data: ObjType) => void;
    emailParams: ObjType;
    emailOpen: boolean;
    setEmailOpen: (value: boolean) => void;
    list: () => void;
}
const Index = ({
    id,
    disabled,
    operationSettlement,
    settlementBaseInfo,
    customerSettlement,
    emailData,
    setEmailData,
    emailParams,
    emailOpen,
    setEmailOpen,
    list,
}: Props) => {
    const [form] = Form.useForm();
    const [emailRestValue, setEmailRestValue] = useState<ObjType>({});

    useEffect(() => {
        console.log(emailData);
        console.log(emailParams);
        if (emailOpen && emailParams.task_code) {
            if (emailParams.task_code.includes('JS')) {
                if (emailData[emailParams.task_code]) {
                    form.setFieldsValue(emailData[emailParams.task_code].main);
                } else {
                    let settlement_info = `
                        <table style="width: 100%; border-collapse: collapse; font-family: 微软雅黑; border: 1px solid #000;">
                        <tr>
                        <td style="${getResetTdStyle()}">结算单号</td>
                        <td style="${getResetTdStyle()}">结算单样本数量</td>
                        <td style="${getResetTdStyle()}">币种</td>
                        <td style="${getResetTdStyle()}">结算金额</td>
                        </tr>
                        <tr>
                        <td style="${getResetTdStyle()}">${settlementBaseInfo[0].settlement_code}</td>
                        <td style="${getResetTdStyle()}">${settlementBaseInfo[0].settle_num}</td>
                        <td style="${getResetTdStyle()}">${settlementBaseInfo[0].currency}</td>
                        <td style="${getResetTdStyle()}">${settlementBaseInfo[0].settle_amount}</td>
                        </tr>
                        </table>
                    `;
                    let header = '';
                    let body = '';
                    customerSettlementColumns.forEach((item, i) => {
                        header += `<td style="${getResetTdStyle()}">${item.title}</td>`;
                    });
                    customerSettlement.forEach((item, i) => {
                        body += `<tr><td style="${getResetTdStyle()}">${i + 1}</td>`;
                        customerSettlementColumns.slice(1).forEach((subItem, j) => {
                            body += `<td style="${getResetTdStyle()}">${item[subItem.dataIndex] ?? ''}</td>`;
                        });
                        body += '</tr>';
                    });

                    let projectName: string[] = [];
                    let customerName: string[] = [];
                    let customerUnit: string[] = [];
                    let customerEmail: string[] = [];
                    let saleEmail: string[] = [];
                    let contractName: string[] = [];
                    let contractNum: string[] = [];
                    let subProjectCode: string[] = [];
                    operationSettlement.forEach((item) => {
                        if (!projectName.includes(item.project_name)) {
                            projectName.push(item.project_name);
                        }
                        if (!customerName.includes(item.customer_name)) {
                            customerName.push(item.customer_name);
                        }
                        if (!customerUnit.includes(item.customer_unit)) {
                            customerUnit.push(item.customer_unit);
                        }
                        if (!customerEmail.includes(item.customer_email)) {
                            customerEmail.push(item.customer_email);
                        }
                        if (!saleEmail.includes(item.sale_email)) {
                            saleEmail.push(item.sale_email);
                        }
                        if (!contractName.includes(item.contract_name)) {
                            contractName.push(item.contract_name);
                        }
                        if (!contractNum.includes(item.contract_num)) {
                            contractNum.push(item.contract_num);
                        }
                        if (!subProjectCode.includes(item.sub_project_code)) {
                            subProjectCode.push(item.sub_project_code);
                        }
                    });
                    listmodel({
                        settlement_info,
                        customer_settlement_info: `<table style="width: 100%; border-collapse: collapse; font-family: 微软雅黑; border: 1px solid #000;"><tr>${header}</tr>${body}</table>`,
                        project_name: projectName.join(';'),
                        customer_unit: customerUnit.join(';'),
                        customer_email: customerEmail.join(';'),
                        sale_email: saleEmail.join(';'),
                        contract_name: contractName.join(';'),
                        contract_num: contractNum.join(';'),
                        sub_project_code: subProjectCode.join(';'),
                        customer_name: customerName.join(','),
                    });
                }
            } else {
                if (emailData[emailParams.task_code]) {
                    form.setFieldsValue(emailData[emailParams.task_code].main);
                } else {
                    getConclusionReportEmailInfo();
                }
            }
        }
    }, [emailOpen]);

    // 获取结题邮件信息内容
    const getConclusionReportEmailInfo = async () => {
        const obj = customerSettlement.find((item) => item.task_code === emailParams.task_code) || {};
        const { data, status, msg } = await request.get(apiMap.getConclusionReportEmailInfo + emailParams.id);
        if (status.value === 200) {
            listmodel({
                tos_url: data.tos_url || '',
                tos_token: data.tos_token || '',
                expire_time: data.expire_time || '',
                project_name: data.project_name,
                public_email: data.public_email,
                customer_name: obj.customer_name,
                customer_email: obj.customer_email,
                sale_email: obj.sale_email,
                contract_num: obj.contract_num,
                sample_num: obj.sample_num,
                customer_unit: obj.customer_unit,
                product_name: obj.product_name,
                task_code: obj.task_code,
            });
        } else {
            message.error(msg);
        }
    };

    // 获取邮件模版列表
    const listmodel = async (settlementData: ObjType) => {
        const { data, status, msg }: any = await request.post(apiMap.listmodel, {
            page: 1,
            page_size: 10000,
            platform: 'PMS运营结算订单' + emailParams.type,
        });
        if (status.value === 200) {
            getEmailPreview(data.result[0]?.id, settlementData);
        } else {
            message.error(msg);
        }
    };

    // 获取模板数据
    const getEmailPreview = async (emailId: string, settlementData: ObjType) => {
        const { data, status, msg }: any = await request.get(apiMap.emailPreview + emailId);
        if (status.value === 200) {
            let obj: ObjType = {};
            const { send_to, send_cc, email_subject, content, ...rest } = data;
            if (emailParams.task_code.includes('JS')) {
                const url = disabled
                    ? import.meta.env.VITE_WEBSITE_BASE_URL + `/pms/settlementConfirmation/${id}`
                    : '{{url}}';
                const refuse = `display: inline-block; height: 32px; line-height: 32px; padding: 0 12px; margin-right: 30px; color: #555; border: 1px solid #555; border-radius: 4px;`;
                const ok = `display: inline-block; height: 32px; line-height: 32px; padding: 0 12px; color: #fff; border-radius: 4px; background: #4099ff;`;
                const button = `<a href="${url}/-1" style="${refuse}">退回</a>    <a href="${url}/1" style="${ok}">确认结算</a>`;

                obj = {
                    send_to: send_to.replace('{{customer_emails}}', settlementData.customer_email),
                    send_cc: send_cc.replace('{{sale_emails}}', settlementData.sale_email),
                    email_subject: email_subject
                        .replace('{{contract_name}}', settlementData.customer_name)
                        .replace('{{contract_num}}', settlementData.contract_num)
                        .replace('{{sub_project_code}}', settlementData.sub_project_code)
                        .replace('{{customer_name}}', settlementData.customer_name)
                        .replace('{{customer_unit}}', settlementData.customer_unit),
                    content: content
                        .replace('{{customer_name}}', settlementData.customer_name)
                        .replace('{{project_name}}', settlementData.project_name)
                        .replace('{{settlement_info}}', settlementData.settlement_info)
                        .replace('{{customer_settlement_info}}', settlementData.customer_settlement_info)
                        .replace('{{button}}', button),
                };
            } else {
                obj = {
                    send_to: send_to.replace('{{customer_emails}}', settlementData.customer_email),
                    send_cc: send_cc
                        .replace('{{sale_emails}}', settlementData.sale_email)
                        .replace('{{public_emails}}', settlementData.public_email),
                    email_subject: email_subject
                        .replace('{{project_name}}', settlementData.project_name)
                        .replace('{{contract_num}}', settlementData.contract_num)
                        .replace('{{customer_name}}', settlementData.customer_name)
                        .replace('{{customer_unit}}', settlementData.customer_unit),
                    content: content
                        .replace(
                            '{{document}}',
                            `<table style="width: 100%; border-collapse: collapse; font-family: 微软雅黑; border: 1px solid #000;"><tr><td style="${getResetTdStyle()}">使用教程</td><td style="${getResetTdStyle()}"><a href="https://personalbio.feishu.cn/docx/NtTAdIlLHoABzDx2THzcDUxZnZe">在线教程</a></td></tr></table>`,
                        )
                        .replace('{{customer_name}}', settlementData.customer_name)
                        .replace('{{contract_num}}', settlementData.contract_num)
                        .replace('{{product_name}}', settlementData.product_name)
                        .replace('{{sample_num}}', settlementData.sample_num)
                        .replace('{{task_code}}', settlementData.task_code)
                        .replace('{{public_emails}}', settlementData.public_email)
                        .replace('{{tos_url}}', settlementData.tos_url)
                        .replace('{{tos_token}}', settlementData.tos_token)
                        .replace('{{expire_time}}', settlementData.expire_time),
                };
            }
            form.setFieldsValue(obj);
            setEmailRestValue(rest);
        } else {
            message.error(msg);
        }
    };

    // 发送
    const settlementEmailSend = async (params: ObjType) => {
        const { main, rest } = params;
        const { fileInfo, ...other } = main;
        other.content = other.content.replace(
            /<table style="[^"]*">/g,
            '<table style="width: 100%; border-collapse: collapse; font-size: 12px; font-family: 微软雅黑; border: 1px solid #000;">',
        );
        other.content = other.content.replace(
            /<td\s+([^>]*?)style\s*=\s*(["'])(.*?)\2([^>]*)>/g,
            (match: string, before: string, quote: string, oldStyle: string, after: string) =>
                `<td ${before} style="width: auto; text-align: center; border: 1px solid #000;" ${after}>`,
            // '<td colSpan="1" rowSpan="1" style="width: auto; text-align: center; border: 1px solid #000;">',
        );
        const formData = new FormData();
        formData.append('id', id);
        formData.append('code', emailParams.task_code);
        formData.append('type', emailParams.type);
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
        const { status, msg } = await request.post(apiMap.settlementEmailSend, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        if (status.value === 200) {
            list();
            setEmailOpen(false);
        } else {
            message.warning(msg);
        }
    };

    // 校验
    const validatorChange = () => {
        form.validateFields().then(async (data) => {
            const obj = {
                [emailParams.task_code]: {
                    main: data,
                    rest: emailRestValue,
                },
            };
            setEmailData({
                ...emailData,
                ...obj,
            });
            if (disabled) {
                settlementEmailSend(obj);
            } else {
                setEmailOpen(false);
            }
        });
    };

    return (
        <Drawer
            width={1200}
            title="邮件"
            open={emailOpen}
            closeIcon={false}
            destroyOnHidden={false}
            okText={disabled ? '发送' : '确认'}
            onClose={() => setEmailOpen(false)}
            onOk={validatorChange}
        >
            <Form form={form} colon={false} clearOnDestroy={true}>
                <Form.Item
                    label="收件人"
                    name="send_to"
                    labelAlign="left"
                    labelCol={{ span: 2 }}
                    valuePropName="emailValue"
                    rules={[
                        {
                            required: true,
                            message: '请填写收件人',
                        },
                    ]}
                >
                    <MultiEmailInput isStar={false} labelStyle={{ marginRight: 0 }} boxStyle={{ marginBottom: 0 }} />
                </Form.Item>
                <Form.Item
                    label="抄送人"
                    name="send_cc"
                    labelAlign="left"
                    labelCol={{ span: 2 }}
                    valuePropName="emailValue"
                    rules={[
                        {
                            required: true,
                            message: '请填写抄送人',
                        },
                    ]}
                >
                    <MultiEmailInput isStar={false} labelStyle={{ marginRight: 0 }} boxStyle={{ marginBottom: 0 }} />
                </Form.Item>
                <Form.Item
                    label="邮件主题"
                    name="email_subject"
                    labelAlign="left"
                    labelCol={{ span: 2 }}
                    wrapperCol={{ span: 12 }}
                    rules={[
                        {
                            required: true,
                            message: '请填写邮件主题',
                        },
                    ]}
                >
                    <Input placeholder="请填写邮件主题" />
                </Form.Item>
                <Form.Item
                    name="content"
                    valuePropName="defaultHtml"
                    rules={[
                        {
                            required: true,
                            message: '请填写邮件内容',
                        },
                    ]}
                >
                    <Editor form={form} formKey="content" />
                </Form.Item>
                <Form.Item
                    label="添加附件"
                    name="fileInfo"
                    valuePropName="fileInfo"
                    labelAlign="left"
                    labelCol={{ span: 2 }}
                    wrapperCol={{ span: 22 }}
                >
                    <FilesLocalUpload />
                </Form.Item>
            </Form>
        </Drawer>
    );
};
export default Index;
