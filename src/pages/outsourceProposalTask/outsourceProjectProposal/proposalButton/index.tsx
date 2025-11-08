import React, { useCallback } from 'react';
import { Dropdown, MenuProps, message } from 'antd';
import { BaseButton, BaseIcon } from '@/uiComponents';
import { UpOutlined } from '@ant-design/icons';
import style from './index.module.scss';
import { outsourceManageStore, tabsStore } from '@/stores';

interface IProps {
    selectedRows: ObjType[];
    resetKeys: () => void;
    refreshList: () => void;
}

const Index: React.FC<IProps> = (props) => {
    const { selectedRows, refreshList, resetKeys } = props;
    const { addTabKeys } = tabsStore;
    const { setOutsourceProjectProposal } = outsourceManageStore;

    const handleClick = (proposalType: number) => {
        if (selectedRows.length < 1) {
            message.warning(`请至少选择一条数据！`);
            return;
        } else if (selectedRows.length > 1) {
            const project_code = selectedRows[0].project_code;
            const outsource_unit = selectedRows[0].outsource_unit;
            const arr = selectedRows.slice(1);
            if (arr.some((item) => item.project_code !== project_code)) {
                message.warning('订单子项目不一致，不能一起开题，请重新选择订单！');
                return;
            } else if (arr.some((item) => item.outsource_unit !== outsource_unit)) {
                message.warning('订单的外包单位不一致，不能一起开题，请重新选择订单！');
                return;
            }
        }
        setOutsourceProjectProposal({
            proposalType,
            list: refreshList,
            web_operate_type: 2,
            ordertaskIds: selectedRows.map((item) => item.order_id),
            // project_code: selectedRows[0].project_code,
        });
        addTabKeys('outsourceProjectProposalDetail');
    };

    const items: MenuProps['items'] = [
        {
            key: '1',
            label: (
                <div className={style.menuItem} onClick={() => handleClick(12)}>
                    <BaseIcon icon={'icon-full_outsourcing'} iconClass={style.icon} />
                    <span className={style.menuItemText}>全委外</span>
                </div>
            ),
        },
        {
            key: '2',
            label: (
                <div className={style.menuItem} onClick={() => handleClick(11)}>
                    <BaseIcon icon={'icon-outsourced_sequencing'} iconClass={style.icon} />
                    <span className={style.menuItemText}>委外测序</span>
                </div>
            ),
        },
        {
            key: '3',
            label: (
                <div className={style.menuItem} onClick={() => handleClick(13)}>
                    <BaseIcon icon={'icon-only_analysis'} iconClass={style.icon} />
                    <span className={style.menuItemText}>委外仅分析</span>
                </div>
            ),
        },
    ];

    return (
        <Dropdown menu={{ items }} trigger={['click']}>
            <BaseButton type={'primary'} icon={'icon-apply_for1'} style={{ marginRight: '10px' }}>
                <span>开题</span>
                <UpOutlined />
            </BaseButton>
        </Dropdown>
    );
};

export default Index;
