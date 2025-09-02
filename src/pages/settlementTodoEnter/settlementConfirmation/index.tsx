import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { message } from 'antd';
import request, { apiMap } from '@/server';
import BaseLayout from '@/components/baseLayout';
import refuse from '@/assets/refuse.png';
import success from '@/assets/success.png';

const Index = () => {
    const { id, action } = useParams();
    const [settlementStatus, setSettlementStatus] = useState(0);
    useEffect(() => {
        // emailCallBack();
    }, []);
    const emailCallBack = async () => {
        const { data, status, msg } = await request.get(apiMap.emailCallBack + `/${id}/${action}`);
        if (status.value === 200) {
            setSettlementStatus(data);
        } else {
            message.error(msg);
        }
    };
    return (
        <BaseLayout>
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: '100vh',
                    background: '#fff',
                }}
            >
                {settlementStatus ? (
                    <img src={settlementStatus === 1 ? success : refuse} alt="图片" />
                ) : (
                    <span style={{ fontSize: 20 }}>请求失败，请重新尝试！</span>
                )}
            </div>
        </BaseLayout>
    );
};
export default Index;
