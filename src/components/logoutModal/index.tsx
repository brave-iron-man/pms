import React from 'react';
import { Modal } from 'antd';
import { BaseIcon } from '@/uiComponents';
import style from './index.module.scss';

interface LogoutModalProps {
    open: boolean;
    setOpen: (data: boolean) => void;
    onOk: () => void;
}

const LogoutModal: React.FC<LogoutModalProps> = (props) => {
    const { open, setOpen, onOk } = props;

    return (
        <Modal
            open={open}
            title={
                <div className={style.modalStyle}>
                    <BaseIcon type="symbol" icon="icon-jingao" iconClass={style.modalIcon} />
                    <span className={style.modalTitle}>通知提示</span>
                </div>
            }
            onOk={onOk}
            onCancel={() => setOpen(false)}
        >
            <div className={style.wraper}>
                <div className={style.tips}>您的账号在另一地点登录,您被迫下线</div>
                <div className={style.warnImg}>
                    <BaseIcon type="symbol" icon="icon-tongzhi" iconClass={style.iconImg} />
                </div>
            </div>
        </Modal>
    );
};

export default LogoutModal;
