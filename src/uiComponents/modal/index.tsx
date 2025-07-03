import React from 'react';
import { Modal, ModalProps } from 'antd';
import { BaseIcon } from '@/uiComponents';
import style from './index.module.scss';

interface BaseModalProps extends ModalProps {
    titleIcon?: string;
}

const BaseModal: React.FC<BaseModalProps> = (props) => {
    const { titleIcon = '', title, children, ...rest } = props;

    return (
        <Modal
            destroyOnHidden={true}
            title={
                <div className={style.modalTitle}>
                    {titleIcon && <BaseIcon type="symbol" icon={titleIcon} iconClass={style.fontSymbolModalIcon} />}
                    <span className={style.modalTitleText}>{title}</span>
                </div>
            }
            {...rest}
        >
            <div className={style.contentWrap}>{children}</div>
        </Modal>
    );
};

export default BaseModal;
