import React, { useState, Fragment } from 'react';
import { message } from 'antd';
import { proposalManageStore, tabsStore } from '@/stores';
import { BaseModal, BaseButton } from '@/uiComponents';
import request, { apiMap } from '@/server';

interface Props {
    tab_status: number;
    selectedRows: ObjType[];
    list: () => void;
}
const Index = ({ tab_status, selectedRows, list }: Props) => {
    const { addTabKeys } = tabsStore;
    const { setProjectProposal } = proposalManageStore;
    const [open, setOpen] = useState(false);

    // 开题
    const validatorChange = async () => {
        if (!selectedRows.length) {
            message.warning('请至少选择一条数据！');
            return;
        } else if (selectedRows.length > 1) {
            const project_code = selectedRows[0].project_code;
            const arr = selectedRows.slice(1);
            if (arr.some((item) => item.project_code !== project_code)) {
                message.warning('订单子项目不一致，不能一起开题，请重新选择订单！');
                return;
            }
        }
        const { data, status, msg } = await request.post(apiMap.checkOrderTask, {
            tab_status,
            orderIds: selectedRows.map((item) => item.order_id),
        });
        if (status.value === 200) {
            if (data) {
                handleOk();
            } else {
                setOpen(true);
            }
        } else {
            message.error(msg);
        }
    };

    const handleOk = () => {
        setOpen(false);
        setProjectProposal({
            list,
            web_operate_type: 0,
            // project_code: selectedRows[0].project_code,
            ordertaskIds: selectedRows.map((item) => item.task_id),
            storageCodes: selectedRows.map((item) => item.storage_code),
        });
        addTabKeys('projectProposalDetail');
    };

    return (
        <Fragment>
            <BaseButton
                type="primary"
                icon={'icon-apply_for1'}
                style={{ marginRight: '10px' }}
                onClick={validatorChange}
            >
                开题
            </BaseButton>
            <BaseModal open={open} title="开题" onCancel={() => setOpen(false)} onOk={handleOk}>
                该订单还有相同入库单号的数据未勾选，请确认是否继续开题？
            </BaseModal>
        </Fragment>
    );
};
export default Index;
