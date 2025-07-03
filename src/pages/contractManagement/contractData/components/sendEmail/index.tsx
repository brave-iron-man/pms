import React, { Fragment, useState } from 'react';
import { Form, Input, Select } from 'antd';
import { Drawer, BaseButton } from '@/uiComponents';
import Editor from '@/components/editor';

const Index = () => {
    const [form] = Form.useForm();
    const [open, setOpen] = useState<boolean>(false);
    return (
        <Fragment>
            <BaseButton type="primary">发送邮件</BaseButton>
            <Drawer
                width={1200}
                cancelText="取消"
                okText="发送邮件"
                open={open}
                closeIcon={false}
                destroyOnHidden={true}
                // title={<Title />}
            >
                <Form form={form} colon={false}>
                    <Form.Item
                        label="邮件主题"
                        name="theme"
                        labelAlign="left"
                        labelCol={{ span: 3 }}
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
                        name="editor"
                        valuePropName="defaultHtml"
                        rules={[
                            {
                                required: true,
                                message: '请填写邮件内容',
                            },
                        ]}
                    >
                        <Editor />
                    </Form.Item>
                </Form>
            </Drawer>
        </Fragment>
    );
};
export default Index;
