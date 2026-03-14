import React, { useEffect, useState } from 'react';
import { CloseOutlined } from '@ant-design/icons';
import styles from './index.module.scss';
import { tabsStore, analyzeManageStore } from '@/stores';

interface Props {
    storage_codes?: string;
    onChange?: (value: string) => void;
}
const Index = ({ storage_codes, onChange }: Props) => {
    const [data, setData] = useState<ObjType[]>([]);

    return (
        <div className={styles.container}>
            <div className={styles.block}>SP251202042</div>
        </div>
    );
};
export default Index;
