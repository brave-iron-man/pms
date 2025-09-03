import React, { useEffect, Fragment, useState } from 'react';
import { Form, Input, message, Select } from 'antd';
import { Drawer, BaseButton } from '@/uiComponents';
import Editor from '@/components/editor';
import MultiEmailInput from '@/components/multiEmailInput';
import FilesLocalUpload from '@/components/filesLocalUpload';
import request, { apiMap } from '@/server';

const deliveryTypeMap: Record<string, string> = {
    2: 'PMS运营结算订单分析结果',
    3: 'PMS运营结算订单分析结果和原始数据',
    4: 'PMS运营结算订单分析结果和原始数据',
};

interface Props {
    id: string;
    deliveryType: string;
    analysisDelivery: string;
    rawDelivery: string;
    open: boolean;
    setOpen: (value: boolean) => void;
    list?: () => void;
}
const Index = ({ id, deliveryType, analysisDelivery, rawDelivery, open, setOpen, list }: Props) => {
    const [form] = Form.useForm();
    const [emailRestValue, setEmailRestValue] = useState<Record<string, any>>({});

    useEffect(() => {
        if (open) {
            getProposalEmailInfo();
        }
    }, [open]);
    // 获取开题单邮件信息
    const getProposalEmailInfo = async () => {
        const { data, status, msg } = await request.post(apiMap.getProposalEmailInfo, {
            id,
        });
        if (status.value === 200) {
            listmodel(data);
        } else {
            message.error(msg);
        }
    };

    // 获取邮件模版列表
    const listmodel = async (proposalData: ObjType) => {
        const { data, status, msg }: any = await request.post(apiMap.listmodel, {
            page: 1,
            page_size: 10000,
            model_name: deliveryTypeMap[deliveryType],
        });
        if (status.value === 200) {
            getEmailPreview(data.result[0].id, proposalData);
        } else {
            message.error(msg);
        }
    };

    // 获取模板数据
    const getEmailPreview = async (emailId: string, proposalData: ObjType) => {
        const { data, status, msg }: any = await request.get(apiMap.emailPreview + emailId);
        if (status.value === 200) {
            const { send_to, send_cc, email_subject, content, ...rest } = data;

            // form.setFieldsValue({
            //     send_to: send_to.replace('${customer_emails}', customer_emails),
            //     send_cc: send_cc
            //         .replace('${sale_emails}', sale_emails)
            //         .replace('${public_emails}', proposalData.public_email),
            //     email_subject: email_subject
            //         .replace('${contract_name}', customer_name)
            //         .replace('${contract_num}', proposalData.contract_num)
            //         .replace('${sub_project_code}', proposalData.sub_project_code)
            //         .replace('${customer_name}', customer_name)
            //         .replace('${customer_unit}', proposalData.customer_unit),
            //     content: content
            //         .replace('${customer_name}', customer_name)
            //         .replace('${storage_codes}', proposalData.storage_codes)
            //         .replace('${sample_num}', proposalData.sample_num)
            //         .replace('${task_code}', proposalData.task_code),
            // });
            setEmailRestValue(rest);
        } else {
            message.error(msg);
        }
    };

    // 发送邮件接口
    const sendProposal = async () => {
        const { fileInfo, ...rest } = await form.validateFields();
        const formData: ObjType = new FormData();
        formData.append('id', id);
        formData.append(
            'emailModel',
            JSON.stringify({
                ...rest,
                ...emailRestValue,
            })
        );
        if (fileInfo?.length) {
            fileInfo.forEach((file: any) => {
                formData.append('files', file);
            });
        }
        // 发送接口
        const { status, msg } = await request.post(apiMap.sendProposal, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        if (status.value === 200) {
            list?.();
            setOpen(false);
        } else {
            message.error(msg);
        }
    };

    // 发送邮件
    const validatorChange = () => {
        form.validateFields().then(async () => {});
    };

    return (
        <Fragment>
            <Drawer
                width={1200}
                title="邮件预览"
                okText="发送"
                cancelText="取消"
                open={open}
                closeIcon={false}
                onClose={() => setOpen(false)}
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
        </Fragment>
    );
};
export default Index;
