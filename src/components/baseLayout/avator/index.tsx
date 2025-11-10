import React from 'react';
import { Avatar, Space, Dropdown, MenuProps, message } from 'antd';
import { UserOutlined, DownOutlined } from '@ant-design/icons';
import { userStore } from '@/stores';
import request, { apiMap } from '@/server';
import style from './index.module.scss';

type MenuClick = Pick<MenuProps, 'onClick'>;

interface LogoutResult {
    status: {
        value: number;
        label: string;
    };
    msg: string;
    data: any;
}

const Index = () => {
    const { userInfo } = userStore;
    const handleClick: MenuClick['onClick'] = async (data) => {
        try {
            if (data.key === '1' && userInfo?.id) {
                const { status, msg } = await request?.get<LogoutResult>(apiMap.logout + userInfo?.id);
                if (status.value !== 200) {
                    message.error(msg);
                    return;
                }

                message.success('退出登录成功！');
                window.sessionStorage.removeItem('userStore');

                if (import.meta.env.MODE === 'development') {
                    window.close();
                } else {
                    window.location.href = `${import.meta.env.VITE_WEBSITE_BASE_URL}/centre/login`;
                }
            }
        } catch (err) {
            console.error(err);
        }
    };

    const items: MenuProps['items'] = [
        {
            key: '1',
            label: '退出登录',
        },
    ];

    return (
        <Dropdown menu={{ items, onClick: handleClick }} className={style.dropdownStyle}>
            <Space>
                <Avatar size={32} icon={<UserOutlined />} className={style.avatorStyle} />
                <span className={style.iconStyle}>{userInfo?.user_name || userInfo.account}</span>
                <DownOutlined className={style.iconStyle} />
            </Space>
        </Dropdown>
    );
};

export default Index;
