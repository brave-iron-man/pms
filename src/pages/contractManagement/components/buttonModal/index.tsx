import React, { Fragment, useState } from 'react';
import { message } from 'antd';
import { BaseButton, BaseModal } from '@/uiComponents';
import { ButtonType } from '@/uiComponents/button';

const marginRight = { marginRight: 16 };
interface Props {
    exclusive?: boolean;
    type: ButtonType;
    text: string;
    title: string;
    icon: string;
    titleIcon?: string;
    content: string;
    selectedRowKeys: React.Key[];
    list: () => void;
}
const Index = ({
    type = 'primary',
    exclusive = false,
    text,
    title,
    icon,
    titleIcon,
    selectedRowKeys,
    content,
    list,
}: Props) => {
    const [open, setOpen] = useState<boolean>(false);
    const onChnage = () => {
        if (!selectedRowKeys.length) {
            message.warning('请选择操作内容！');
            return;
        } else if (exclusive && selectedRowKeys.length > 1) {
            message.warning('请选择单条操作内容！');
            return;
        }
        setOpen(true);
    };
    return (
        <Fragment>
            <BaseButton type={type} icon={icon} onClick={onChnage} style={marginRight}>
                {text}
            </BaseButton>
            <BaseModal
                open={open}
                title={title}
                titleIcon={titleIcon || icon}
                onCancel={() => setOpen(false)}
                onOk={() => {
                    setOpen(false);
                    list();
                }}
            >
                {content}
            </BaseModal>
        </Fragment>
    );
};
export default Index;
