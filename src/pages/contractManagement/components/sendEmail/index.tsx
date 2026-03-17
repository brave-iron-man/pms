import React, { useEffect, Fragment, useState } from 'react';
import { Form, Input, message, Select } from 'antd';
import { Drawer, BaseButton } from '@/uiComponents';
import Editor from '@/components/editor';
import MultiEmailInput from '@/components/multiEmailInput';
import { ButtonType } from '@/uiComponents/button';
import request, { apiMap } from '@/server';
import { payMethod, getPartyInfo, getServiceContent } from './tool';

const modelName: Record<string, string> = { contract: 'PMS商务合同', contract_statement: 'PMS商务对账' };

interface Props {
    code: string;
    icon?: string;
    type?: ButtonType;
    text?: string;
    title?: string;
    okText?: string;
    buttonStyle?: React.CSSProperties;
    selectedRowKeys: React.Key[];
    biz_src: 'contract' | 'contract_statement'; // contract-合同邮件，contract_statement-对账邮件
}
const Index = ({
    code,
    icon = 'icon-mailing',
    type = 'cancel',
    text = '发送邮件',
    title = '发送邮件',
    okText = '发送邮件',
    biz_src = 'contract',
    selectedRowKeys = [],
    buttonStyle = { marginRight: 16 },
}: Props) => {
    const [form] = Form.useForm();
    const [open, setOpen] = useState<boolean>(false);
    const [recordIds, setRecordIds] = useState<string[]>([]);
    const [emailId, setEmailId] = useState<string>('');
    const [emailRestValue, setEmailRestValue] = useState<Record<string, any>>({});
    const [contractData, setContractData] = useState<Record<string, any>>({});

    useEffect(() => {
        if (open && selectedRowKeys.length) {
            listmodel();
            preSave();
        }
    }, [open, selectedRowKeys]);

    useEffect(() => {
        if (open && recordIds.length) {
            getEmailData();
        }
    }, [open, recordIds]);

    useEffect(() => {
        if (open && Object.keys(contractData).length) {
            emailPreview();
        }
    }, [open, contractData]);

    // 获取邮件模版列表
    const listmodel = async () => {
        const { data, status, msg }: any = await request.post(apiMap.listmodel, {
            page: 1,
            page_size: 10000,
            platform: modelName[biz_src],
        });

        if (status.value === 200) {
            setEmailId(data.result[0].id);
        } else {
            message.error(msg);
        }
    };

    // 缓存
    const preSave = async () => {
        const { data, status, msg } = await request.post(apiMap.preSave, {
            ids: selectedRowKeys,
            biz_src, // contract-合同邮件，contract_statement-对账邮件
            is_send: 1, // 0-预览，1-发送邮件
        });
        if (status.value === 200) {
            setRecordIds(data.record_ids);
        } else {
            message.error(msg);
        }
    };

    // 获取合同相关信息
    const getEmailData = async () => {
        const { data, status, msg } = await request.get(apiMap.getEmailData + `${biz_src}/${recordIds[0]}`); // 缓存id
        if (status.value === 200) {
            setContractData(data);
        } else {
            message.error(msg);
        }
    };

    // 获取邮件模板数据
    const emailPreview = async () => {
        const { data, status, msg }: any = await request.get(apiMap.emailPreview + emailId);
        if (status.value === 200) {
            const { email_subject, send_to, send_cc, content, ...rest } = data;
            let emailSubjectStr = email_subject;
            let contentStr = content;
            if (biz_src === 'contract') {
                emailSubjectStr = email_subject
                    .replace('${contract_code}', contractData.contract_code)
                    .replace('${party_a_company}', contractData.party_a_company)
                    .replace('${service_content}', contractData.service_content)
                    .replace('${sign_type}', contractData.sign_type);
                contentStr = content
                    .replace('${customer_name}', contractData.contact)
                    .replace('${party_b_company}', contractData.part_b_company)
                    .replace('${contract_code}', contractData.contract_code)
                    .replace('${partyABInfo}', getPartyInfo(contractData))
                    .replace('${serviceContent}', getServiceContent(contractData))
                    .replace('${payMethod}', payMethod(contractData))
                    .replace('${total_days}', contractData.total_days);
            }
            setEmailRestValue(rest);
            form.setFieldsValue({
                send_to,
                send_cc,
                email_subject: emailSubjectStr,
                content: contentStr,
            });
        } else {
            message.error(msg);
        }
    };

    // 发送邮件
    const sendEmail = async () => {
        if (!recordIds.length) {
            message.warning('数据缓存失败，请重新尝试！');
            return;
        } else if (!emailId) {
            message.warning('获取邮件模板数据失败，请重新尝试！');
            return;
        }
        form.validateFields().then(async (value) => {
            value.content = value.content.replace(
                /<table style="[^"]*">/g,
                '<table style="width: 100%; border-collapse: collapse; font-size: 12px; font-family: 微软雅黑; border: 1px solid #000;">',
            );
            value.content = value.content.replace(
                /<td\s+([^>]*?)style\s*=\s*(["'])(.*?)\2([^>]*)>/g,
                (match: string, before: string, quote: string, oldStyle: string, after: string) =>
                    `<td ${before} style="width: auto; text-align: center; border: 1px solid #000;" ${after}>`,
                // '<td colSpan="1" rowSpan="1" style="width: auto; text-align: center; border: 1px solid #000;">',
            );
            const { status, msg } = await request.post(apiMap.sendEmail, {
                id: selectedRowKeys[0],
                record_ids: recordIds,
                biz_src,
                emailModel: {
                    ...value,
                    ...emailRestValue,
                },
            });
            if (status.value === 200) {
                message.success('发送成功！');
                handleCancel();
            } else {
                message.error(msg);
            }
        });
    };

    const onChange = () => {
        if (!selectedRowKeys.length) {
            message.warning('请选择操作内容！');
            return;
        } else if (selectedRowKeys.length > 1) {
            message.warning('请选择单条操作内容！');
            return;
        }
        setOpen(true);
    };

    const handleCancel = () => {
        setOpen(false);
        setRecordIds([]);
        setEmailId('');
        setContractData({});
    };

    return (
        <Fragment>
            <BaseButton type={type} icon={icon} style={buttonStyle} onClick={onChange} code={code}>
                {text}
            </BaseButton>
            <Drawer
                width={1200}
                title={title}
                okText={okText}
                cancelText="取消"
                open={open}
                closeIcon={false}
                onClose={handleCancel}
                onOk={sendEmail}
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
                        <MultiEmailInput
                            isStar={false}
                            labelStyle={{ marginRight: 0 }}
                            boxStyle={{ marginBottom: 0 }}
                        />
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
                        <MultiEmailInput
                            isStar={false}
                            labelStyle={{ marginRight: 0 }}
                            boxStyle={{ marginBottom: 0 }}
                        />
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
                </Form>
            </Drawer>
        </Fragment>
    );
};
export default Index;
