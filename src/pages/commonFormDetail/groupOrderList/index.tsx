import React, { useEffect, useState } from 'react';
import { CloseOutlined } from '@ant-design/icons';
import styles from './index.module.scss';
import { tabsStore, analyzeManageStore } from '@/stores';
import { PAGE_MAP } from '@/pages/analyzeTodo/groupTable/data';
import { message } from 'antd';

interface Props {
    groupOrderList?: ObjType[];
    onChange?: (value: ObjType[]) => void;
}
const Index = ({ groupOrderList = [], onChange }: Props) => {
    const { addTabKeys } = tabsStore;
    const { setGroupTableDetail } = analyzeManageStore;

    return (
        <div className={styles.container}>
            {groupOrderList.map((item, index) => (
                <div
                    className={styles.block}
                    key={index}
                    onClick={() => {
                        if (!item.type) {
                            message.warning('分组表类型不存在！');
                            return;
                        }
                        setGroupTableDetail(PAGE_MAP[item.type?.value], {
                            tab: 2,
                            id: item.id,
                            type: item.type?.value,
                        });
                        addTabKeys(PAGE_MAP[item.type?.value]);
                    }}
                >
                    {item.sample_bath}
                </div>
            ))}
        </div>
    );
};
export default Index;
