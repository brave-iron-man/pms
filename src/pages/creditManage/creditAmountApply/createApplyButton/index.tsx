import React, { useCallback } from 'react';
import { Dropdown, MenuProps, message } from 'antd';
import { BaseButton, BaseIcon } from '@/uiComponents';
import { UpOutlined } from '@ant-design/icons';
import { tabsStore, creditManageStore, saleCreditManageStore } from '@/stores';
import style from './index.module.scss';

const pageMap: ObjType = {
    creditAmountApply: {
        detail: 'creditAmountApplyDetail',
        setData: creditManageStore.setCreditAmountApplyDetail,
    },
    saleCreditAmountApply: {
        detail: 'saleCreditAmountApplyDetail',
        setData: saleCreditManageStore.setSaleCreditAmountApplyDetail,
    },
};

interface Props {
    page: string;
    list: () => void;
}
const Index: React.FC<Props> = ({ page, list }) => {
    const { addTabKeys } = tabsStore;

    const handleClick = useCallback((type: 0 | 1 | 2) => {
        pageMap[page].setData({
            ids: [],
            type: 'add',
            subNode: 'pending',
            node: 'apply',
            credit_type: type,
            tab: 1,
            list,
        });
        setTimeout(() => addTabKeys(pageMap[page].detail));
    }, []);

    const items: MenuProps['items'] = [
        {
            key: '1',
            label: (
                <div className={style.menuItem} onClick={() => handleClick(0)}>
                    <BaseIcon icon={'icon-proposal'} iconClass={style.icon} />
                    <span className={style.menuItemText}>开题信用金额</span>
                </div>
            ),
        },
        {
            key: '2',
            label: (
                <div className={style.menuItem} onClick={() => handleClick(1)}>
                    <BaseIcon icon={'icon-analysis'} iconClass={style.icon} />
                    <span className={style.menuItemText}>分析结果释放信用金额</span>
                </div>
            ),
        },
        {
            key: '3',
            label: (
                <div className={style.menuItem} onClick={() => handleClick(2)}>
                    <BaseIcon icon={'icon-original'} iconClass={style.icon} />
                    <span className={style.menuItemText}>原始数据释放信用金额</span>
                </div>
            ),
        },
    ];

    return (
        <Dropdown menu={{ items }} trigger={['click']}>
            <BaseButton type={'primary'} style={{ marginRight: '10px' }}>
                <span>新建申请</span>
                <UpOutlined />
            </BaseButton>
        </Dropdown>
    );
};

export default Index;
