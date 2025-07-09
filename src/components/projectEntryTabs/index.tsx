import React from 'react';
import { ArrowRightOutlined } from '@ant-design/icons';
import { BaseIcon } from '@/uiComponents';
import { observer } from 'mobx-react-lite';
import { tabsStore } from '@/stores';
import style from './index.module.scss';

export interface EntryTabType {
    task_name: string;
    icon: string;
    label: string;
    num: string | number;
    color?: string;
}

interface IProps {
    listData: EntryTabType[];
}

const EntryTabsNum: React.FC<IProps> = observer((props) => {
    const { listData } = props;
    const { addTabKeys } = tabsStore;
    const handleClick = (data: string) => {
        addTabKeys(data);
    };

    return (
        <div className={style.entryTab}>
            {listData.map((item: EntryTabType, index) => (
                <div className={style.wraper} key={index} onClick={() => handleClick(item.task_name)}>
                    <div className={style.content}>
                        <div className={style.left}>
                            <BaseIcon icon={item.icon} type="symbol" iconClass={style.icon} />
                        </div>
                        <div className={style.right}>
                            <div className={style.name}>{item.label}</div>
                            <div className={style.nums}>
                                <span className={style.numerator} style={{ color: item.color }}>
                                    {item.num}
                                </span>
                                <span className={style.tag}>待处理</span>
                            </div>
                        </div>
                    </div>
                    <ArrowRightOutlined className={style.next} style={{ color: item.color }} />
                </div>
            ))}
        </div>
    );
});

const EntryTabs: React.FC<IProps> = observer((props) => {
    const { listData } = props;
    const { addTabKeys } = tabsStore;
    const handleClick = (data: string) => {
        addTabKeys(data);
    };

    return (
        <div className={style.entryTab}>
            {listData.map((item: EntryTabType, index) => (
                <div className={style.wraperNoNum} key={index} onClick={() => handleClick(item.task_name)}>
                    <BaseIcon icon={item.icon} type="symbol" iconClass={style.icon} />
                    <div className={style.name}>{item.label}</div>
                </div>
            ))}
        </div>
    );
});

export { EntryTabsNum, EntryTabs };
