import React, { Fragment, useState } from 'react';
import { message, Input, Form } from 'antd';
import { BaseButton, BaseModal } from '@/uiComponents';
import { ButtonType } from '@/uiComponents/button';

const marginRight = { marginRight: 16 };
interface Props {
    isVerify?: boolean; // 判断是否需要值
    exclusive?: boolean; // 是否唯一值
    type: ButtonType;
    text: string;
    title: string;
    icon: string;
    label?: string;
    titleIcon?: string;
    required?: boolean;
    layout?: 'horizontal' | 'vertical' | 'inline';
    selectedRowKeys: React.Key[];
    list: (value?: string) => void;
}
const Index = ({
    type = 'primary',
    layout = 'vertical',
    exclusive = false,
    isVerify = true,
    label = '备注',
    text,
    title,
    icon,
    titleIcon,
    required = false,
    selectedRowKeys,
    list,
}: Props) => {
    const [form] = Form.useForm();
    const [open, setOpen] = useState<boolean>(false);
    const onChnage = () => {
        if (isVerify) {
            if (!selectedRowKeys.length) {
                message.warning('请选择操作内容！');
                return;
            } else if (exclusive && selectedRowKeys.length > 1) {
                message.warning('请选择单条操作内容！');
                return;
            }
        }
        setOpen(true);
    };

    const handleCancel = () => {
        setOpen(false);
        form.resetFields();
    };

    const handleOk = () => {
        form.validateFields().then(({ remark }: any) => {
            list(remark);
            handleCancel();
        });
    };
    return (
        <Fragment>
            <BaseButton type={type} icon={icon} onClick={onChnage} style={marginRight}>
                {text}
            </BaseButton>
            <BaseModal open={open} title={title} titleIcon={titleIcon || icon} onCancel={handleCancel} onOk={handleOk}>
                <Form form={form} layout={layout}>
                    <Form.Item
                        label={label}
                        name="remark"
                        rules={[
                            {
                                required,
                                message: '请输入备注!',
                            },
                        ]}
                    >
                        <Input.TextArea style={{ width: '100%' }} placeholder="请输入备注" />
                    </Form.Item>
                </Form>
            </BaseModal>
        </Fragment>
    );
};
export default Index;
