import React, { Component } from 'react';
import { Form, Input } from 'antd';
import { BaseModal } from '@/uiComponents';

interface Props {
    open: boolean;
    titleIcon?: string;
    title?: string;
    setOpen: (valiue: boolean) => void;
    list: (value?: string) => void;
}
const Index = ({ open, setOpen, list, titleIcon = 'icon-bad_debt_submit', title = '确定要把订单通过审核' }: Props) => {
    const [form] = Form.useForm();

    const handleOk = () => {
        form.validateFields().then(({ remark }) => {
            list(remark);
            setOpen(false);
        });
    };
    return (
        <BaseModal open={open} title={title} titleIcon={titleIcon} onCancel={() => setOpen(false)} onOk={handleOk}>
            <Form form={form} layout="vertical" clearOnDestroy={true}>
                <Form.Item label="备注" name="remark">
                    <Input.TextArea style={{ width: '100%' }} placeholder="请输入备注" />
                </Form.Item>
            </Form>
        </BaseModal>
    );
};
export default Index;
