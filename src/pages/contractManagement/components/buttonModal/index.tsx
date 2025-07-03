import React, { Fragment, useState } from 'react';
import { message } from 'antd';
import { BaseButton, BaseModal } from '@/uiComponents';
import { ButtonType } from '@/uiComponents/button';

const marginRight = { marginRight: 16 };
interface Props {
    type: ButtonType;
    text: string;
    title: string;
    icon: string;
    content: string;
    selectedRowKeys: React.Key[];
    list: () => void;
}
const Index = ({ type = 'primary', text, title, icon, selectedRowKeys, content, list }: Props) => {
    const [open, setOpen] = useState<boolean>(false);
    const onChnage = () => {
        // if (!selectedRowKeys.length) {
        //     message.warning('请选择操作内容！');
        //     return;
        // }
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
                titleIcon={icon}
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
