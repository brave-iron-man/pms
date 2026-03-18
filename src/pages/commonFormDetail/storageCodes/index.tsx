import React, { useEffect, useState } from 'react';
import { CloseOutlined } from '@ant-design/icons';
import styles from './index.module.scss';

interface Props {
    orderIds?: string;
    storage_codes?: string;
    onChange?: (value: string) => void;
}
const Index = ({ orderIds, storage_codes, onChange }: Props) => {
    return (
        <div className={styles.container}>
            {storage_codes?.split(';')?.map((item, index) => (
                <div
                    className={styles.block}
                    key={index}
                    onClick={() => {
                        const ids = orderIds?.split(';') || [];
                        window.open(window.location.origin + `/pms/orderPreview/${ids[index]}`);
                    }}
                >
                    {item}
                </div>
            ))}
        </div>
    );
};
export default Index;
