import React, { Fragment, useState } from 'react';
import { message, Input, Form } from 'antd';
import { BaseButton, BaseModal } from '@/uiComponents';
import { ButtonType } from '@/uiComponents/button';

const marginRight = { marginRight: 16 };
const defaultContentStyle = { marginBottom: 16, fontSize: 16 };

interface Props {
    code?: string;
    type: ButtonType;
    text: string;
    title: string;
    icon: string;
    label?: string;
    msg?: string;
    content?: string;
    titleIcon?: string;
    required?: boolean;
    isRemark?: boolean;
    disabled?: boolean;
    buttonStyle?: React.CSSProperties;
    contentStyle?: React.CSSProperties;
    layout?: 'horizontal' | 'vertical' | 'inline';
    selectedRowKeys?: React.Key[];
    customValidator?: () => undefined | boolean | void; // 自定义校验方法
    list: (value?: string) => void;
}
const Index = ({
    type = 'primary',
    layout = 'vertical',
    label = '备注',
    text,
    title,
    icon,
    titleIcon,
    content,
    contentStyle,
    buttonStyle,
    disabled,
    code,
    msg = '请选择操作内容！',
    required = false,
    isRemark = true,
    selectedRowKeys,
    customValidator,
    list,
}: Props) => {
    const [form] = Form.useForm();
    const [open, setOpen] = useState<boolean>(false);
    const onChnage = () => {
        if (customValidator) {
            if (customValidator?.()) {
                return;
            }
        } else if (!selectedRowKeys?.length) {
            message.warning(msg);
            return;
        }

        setOpen(true);
    };

    const handleOk = () => {
        form.validateFields()
            .then(({ remark }: any) => {
                list(remark);
                setOpen(false);
            })
            .catch(() => {});
    };
    return (
        <Fragment>
            <BaseButton
                code={code}
                type={type}
                icon={icon}
                disabled={disabled}
                onClick={onChnage}
                style={{ ...marginRight, ...buttonStyle }}
            >
                {text}
            </BaseButton>
            <BaseModal
                open={open}
                title={title}
                titleIcon={titleIcon || icon}
                onCancel={() => setOpen(false)}
                onOk={handleOk}
            >
                <div style={{ ...defaultContentStyle, ...contentStyle }}>{content}</div>
                {isRemark && (
                    <Form form={form} layout={layout} clearOnDestroy={true}>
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
                )}
            </BaseModal>
        </Fragment>
    );
};
export default Index;
