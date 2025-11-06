import React, { Component } from 'react';
import { Input, Form } from 'antd';
import { BaseModal } from '@/uiComponents';

interface Props {
    open: boolean;
    setOpen: (value: boolean) => void;
    list: (value: string) => void;
}
const Index = ({ open, setOpen, list }: Props) => {
    const [form] = Form.useForm();
    return (
        <BaseModal
            open={open}
            title="确定要把单据提交到下一个页面"
            onCancel={() => setOpen(false)}
            onOk={() => {
                list(form.getFieldValue('remark'));
                setOpen(false);
            }}
        >
            <Form form={form} clearOnDestroy={true}>
                <Form.Item label="请输入内容" name="remark">
                    <Input.TextArea placeholder="请输入内容" />
                </Form.Item>
            </Form>
        </BaseModal>
    );
};
export default Index;
