import React, { useEffect, Fragment, useState } from 'react';
import { Form, Input, message, Select } from 'antd';
import { Drawer, BaseButton } from '@/uiComponents';
import Editor from '@/components/editor';
import MultiEmailInput from '@/components/multiEmailInput';
import { ButtonType } from '@/uiComponents/button';
import FilesLocalUpload from '@/components/filesLocalUpload';
import request, { apiMap } from '@/server';

interface Props {
    icon?: string;
    type?: ButtonType;
    text?: string;
    title?: string;
    okText?: string;
    disabled?: boolean;
    buttonStyle?: React.CSSProperties;
    selectedRowKeys: React.Key[];
    biz_src: '';
}
const Index = ({
    disabled,
    icon = 'icon-mailing',
    type = 'cancel',
    text = '发送邮件',
    title = '发送邮件',
    okText = '发送邮件',
    biz_src = '',
    selectedRowKeys = [],
    buttonStyle = { marginRight: 16 },
}: Props) => {
    const [form] = Form.useForm();
    const [open, setOpen] = useState<boolean>(false);

    const onChange = () => {
        setOpen(true);
    };
    return (
        <Fragment>
            <BaseButton type={type} icon={icon} style={buttonStyle} disabled={disabled} onClick={onChange}>
                {text}
            </BaseButton>
            <Drawer
                width={1200}
                title={title}
                okText={okText}
                cancelText="取消"
                open={open}
                closeIcon={false}
                onClose={() => setOpen(false)}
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
