import React, { Component } from 'react';
import { Form, Input } from 'antd';
import { BaseModal } from '@/uiComponents';

interface Props {
    open: boolean;
    setOpen: (valiue: boolean) => void;
    list: (value?: string) => void;
}
const Index = ({ open, setOpen, list }: Props) => {
    const [form] = Form.useForm();

    const handleOk = () => {
        form.validateFields().then(({ remark }) => {
            list(remark);
            setOpen(false);
        });
    };
    return (
        <BaseModal
            open={open}
            title="确定要把订单通过审核"
            titleIcon="icon-bad_debt_submit"
            onCancel={() => setOpen(false)}
            onOk={handleOk}
        >
            <Form form={form} layout="vertical" clearOnDestroy={true}>
                <Form.Item label="备注" name="remark">
                    <Input.TextArea style={{ width: '100%' }} placeholder="请输入备注" />
                </Form.Item>
            </Form>
        </BaseModal>
    );
};
export default Index;
