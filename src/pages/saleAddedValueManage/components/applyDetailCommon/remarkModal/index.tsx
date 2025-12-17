import React, { Component } from 'react';
import { message, Input, Form } from 'antd';
import { BaseModal } from '@/uiComponents';

interface Props {
    open: boolean;
    setOpen: (open: boolean) => void;
    list?: (value?: string) => void;
}
const Index = ({ open, setOpen, list }: Props) => {
    const [form] = Form.useForm();

    const handleOk = () => {
        form.validateFields()
            .then(({ remark }: any) => {
                list?.(remark);
                setOpen(false);
            })
            .catch(() => {});
    };

    return (
        <BaseModal
            open={open}
            titleIcon="icon-submitc"
            title="确定要把单据提交到下一个页面"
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
