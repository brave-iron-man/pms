import React, { Fragment, useState } from 'react';
import { message, Input, Form } from 'antd';
import { BaseButton, BaseModal } from '@/uiComponents';
import { ButtonType } from '@/uiComponents/button';

const marginRight = { marginRight: 16 };
interface Props {
    code?: string;
    exclusive?: boolean; // 是否唯一值
    type: ButtonType;
    text: string;
    title: string;
    icon: string;
    label?: string;
    content?: string;
    titleIcon?: string;
    required?: boolean;
    isRemark?: boolean;
    disabled?: boolean;
    buttonStyle?: React.CSSProperties;
    layout?: 'horizontal' | 'vertical' | 'inline';
    selectedRowKeys?: React.Key[];
    customValidator?: () => undefined | boolean | void; // 自定义校验方法
    list: (value?: string) => void;
}
const Index = ({
    type = 'primary',
    layout = 'vertical',
    exclusive = false,
    label = '备注',
    text,
    title,
    icon,
    titleIcon,
    content,
    buttonStyle,
    disabled,
    code,
    required = false,
    isRemark = true,
    selectedRowKeys,
    customValidator,
    list,
}: Props) => {
    const [form] = Form.useForm();
    const [open, setOpen] = useState<boolean>(false);
    const onChnage = () => {
        if (customValidator?.()) {
            return;
        } else if (selectedRowKeys) {
            if (!selectedRowKeys?.length) {
                message.warning('请选择操作内容！');
                return;
            } else if (exclusive && selectedRowKeys.length > 1) {
                message.warning('请选择单条操作内容！');
                return;
            }
        }

        setOpen(true);
    };

    const handleOk = () => {
        if (isRemark) {
            form.validateFields()
                .then(({ remark }: any) => {
                    list(remark);
                    setOpen(false);
                })
                .catch(() => {});
        } else {
            list();
            setOpen(false);
        }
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
                {isRemark ? (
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
                ) : (
                    content
                )}
            </BaseModal>
        </Fragment>
    );
};
export default Index;
