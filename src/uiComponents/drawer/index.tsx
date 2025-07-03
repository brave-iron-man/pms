import React from 'react';
import { Drawer, DrawerProps, Button } from 'antd';
import { CloseOutlined } from '@ant-design/icons';
import style from './index.module.scss';

interface BaseDrawerProps extends DrawerProps {
    cancelText?: string;
    okText?: string;
    onOk?: () => void;
}

const BaseDrawer: React.FC<BaseDrawerProps> = (props) => {
    const {
        destroyOnHidden = true,
        title,
        footer,
        onClose,
        children,
        cancelText = '取消',
        okText = '确认',
        onOk,
        ...rest
    } = props;
    return (
        <Drawer
            destroyOnHidden={destroyOnHidden}
            title={
                <div className={style.drawerTitle}>
                    <span>{title}</span>
                    <CloseOutlined className={style.closeIcon} onClick={onClose} />
                </div>
            }
            footer={
                <div className={style.footer}>
                    <Button className={style.footerBtn} onClick={onClose}>
                        {cancelText}
                    </Button>
                    <Button type="primary" onClick={onOk}>
                        {okText}
                    </Button>
                </div>
            }
            {...rest}
        >
            {children}
        </Drawer>
    );
};

export default BaseDrawer;
