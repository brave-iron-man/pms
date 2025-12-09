import React, { Fragment } from 'react';
import { message } from 'antd';
import { BaseButton } from '@/uiComponents';
import ButtonRemarkModal from '@/components/buttonRemarkModal';
import WorkflowButton from '@/components/workflowButton';
import ConfirmReturn from './../confirmReturn';
import UrgeButton from './../UrgeButton';
import { tabsStore, contractManageStore } from '@/stores';
import request, { apiMap } from '@/server';
import { getItem, getPermission } from '@/utils/tools';

interface ReturnProps {
    selectedRows: Record<string, any>[];
    selectedRowKeys: React.Key[];
    list: () => void;
}
// 待返还按钮
const ReturnButton = ({ selectedRowKeys, selectedRows, list }: ReturnProps) => {
    const { addTabKeys } = tabsStore;
    const { setContractReturn } = contractManageStore;

    // 无需返还
    const contractNotReturn = async (return_remark?: string) => {
        const { status, msg } = await request.post(apiMap.contractNotReturn, { ids: selectedRowKeys, return_remark });
        if (status.value === 200) {
            message.success('无需返还成功！');
            list();
        } else {
            message.error(msg);
        }
    };

    const onChange = () => {
        if (!selectedRowKeys.length) {
            message.warning('请选择操作内容！');
            return;
        } else if (selectedRowKeys.length > 1) {
            message.warning('每次只能操作一条数据！');
            return;
        } else {
            // 单选
            const urgeReturnNum = selectedRows.every((item) => item.urge_return_num);
            if (!urgeReturnNum) {
                message.warning('催返次数不能为0！');
                return;
            }
        }
        const tabData = getItem('tabStore');
        setContractReturn({
            contract_code: selectedRows[0].contract_code,
            isInitial: !tabData?.tabKeys?.includes('reminderRecordList'),
        });
        addTabKeys('reminderRecordList');
    };

    return (
        <Fragment>
            <WorkflowButton agreeText="无需通过返还" rejectText="驳回无需返还" ids={selectedRowKeys} list={list} />
            {getPermission('pms_business_contract_return_confirm') && (
                <ConfirmReturn selectedRowKeys={selectedRowKeys} list={list} />
            )}
            {getPermission('pms_business_contract_return_skip') && (
                <ButtonRemarkModal
                    type="success"
                    text="无需返还"
                    title="确定合同无需返还"
                    icon="icon-no_return-copy"
                    titleIcon="icon-green_no_return"
                    selectedRowKeys={selectedRowKeys}
                    list={contractNotReturn}
                />
            )}
            {getPermission('pms_business_contract_return_remind') && (
                <UrgeButton selectedRows={selectedRows} list={list} />
            )}
            {getPermission('pms_business_contract_return_view') && (
                <BaseButton type="success" icon="icon-check_records" onClick={onChange}>
                    查看催返记录表
                </BaseButton>
            )}
        </Fragment>
    );
};

interface Props {
    activeKey: string;
    selectedRowKeys: React.Key[];
    selectedRows: Record<string, any>[];
    list: () => void;
}
const Index = ({ activeKey, selectedRowKeys, selectedRows, list }: Props) => {
    // 已返还和无需返还-退回
    const back = async (return_remark?: string) => {
        const { status, msg } = await request.post(apiMap.contractReturnBack, {
            ids: selectedRowKeys,
            return_remark,
        });
        if (status.value === 200) {
            message.success('退回成功！');
            list();
        } else {
            message.error(msg);
        }
    };

    return activeKey === '0' ? (
        <ReturnButton selectedRowKeys={selectedRowKeys} selectedRows={selectedRows} list={list} />
    ) : (
        <Fragment>
            {getPermission('pms_business_contract_return_reject') && (
                <ButtonRemarkModal
                    type="danger"
                    text="退回"
                    title="确定退回"
                    icon="icon-statement_recall"
                    titleIcon="icon-red_statement_recall"
                    selectedRowKeys={selectedRowKeys}
                    list={back}
                />
            )}
            {activeKey === '2' && (
                <WorkflowButton agreeText="通过退回" rejectText="驳回退回" ids={selectedRowKeys} list={list} />
            )}
        </Fragment>
    );
};
export default Index;
