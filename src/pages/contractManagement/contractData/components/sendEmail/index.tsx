import React, { Fragment, useState } from 'react';
import { Form, Input, message, Select } from 'antd';
import { Drawer, BaseButton } from '@/uiComponents';
import Editor from '@/components/editor';

interface Props {
    selectedRowKeys: React.Key[];
    list: () => void;
}
const Index = ({ selectedRowKeys, list }: Props) => {
    const [form] = Form.useForm();
    const [open, setOpen] = useState<boolean>(false);

    const onChange = () => {
        // if (!selectedRowKeys.length) {
        //     message.warning('请选择操作内容！');
        //     return;
        // }
        setOpen(true);
    };
    return (
        <Fragment>
            <BaseButton type="cancel" icon="icon-mailing" style={{ marginRight: 16 }} onClick={onChange}>
                发送邮件
            </BaseButton>
            <Drawer
                width={1200}
                cancelText="取消"
                okText="发送邮件"
                open={open}
                closeIcon={false}
                destroyOnHidden={true}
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
