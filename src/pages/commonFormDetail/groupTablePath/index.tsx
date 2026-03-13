import React, { useEffect, useState } from 'react';
import { CloseOutlined } from '@ant-design/icons';
import styles from './index.module.scss';
import { tabsStore, analyzeManageStore } from '@/stores';

interface Props {
    group_info?: string;
    onChange?: (value: string) => void;
}
const Index = ({ group_info, onChange }: Props) => {
    const [data, setData] = useState<string[]>([]);

    useEffect(() => {
        setData(group_info?.split(';') || []);
    }, [group_info]);
    const deleteChange = (index: number) => {
        data.splice(index, 1);
        setData([...data]);
        onChange?.(data.join(';'));
    };
    return (
        <div className={styles.container}>
            {data.map((item, index) => (
                <div className={styles.block}>
                    <a className={styles.label} key={item} href={item}>
                        {item}
                    </a>
                    <CloseOutlined className={styles.icon} onClick={() => deleteChange(index)} />
                </div>
            ))}
        </div>
    );
};
export default Index;
