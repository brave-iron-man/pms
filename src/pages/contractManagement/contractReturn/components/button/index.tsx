import React, { Fragment, useState } from 'react';
import { message } from 'antd';
import { BaseButton } from '@/uiComponents';
import ButtonModal from '@/pages/contractManagement/components/buttonModal';
import ButtonRemarkModal from '@/pages/contractManagement/components/buttonRemarkModal';
import ConfirmReturn from './../confirmReturn';
import UrgeButton from './../UrgeButton';
import { tabsStore } from '@/stores';
import { contractReturnStore } from '@/stores';

interface ReturnProps {
    selectedRowKeys: React.Key[];
    list: () => void;
}
// 待返还按钮
const ReturnButton = ({ selectedRowKeys, list }: ReturnProps) => {
    const { addTabKeys } = tabsStore;
    const { setContractReturn } = contractReturnStore;
    const onChange = () => {
        if (!selectedRowKeys.length) {
            message.warning('请选择操作内容！');
            return;
        }
        setContractReturn(selectedRowKeys);
        addTabKeys('reminderRecordList');
    };
    return (
        <Fragment>
            <ConfirmReturn selectedRowKeys={[]} list={() => {}} />
            <ButtonRemarkModal
                type="success"
                text="无需返还"
                title="确定合同无需返还"
                icon="icon-no_return"
                titleIcon="icon-green_no_return"
                selectedRowKeys={selectedRowKeys}
                list={list}
            />
            <UrgeButton selectedKeys={selectedRowKeys} />
            <BaseButton type="success" icon="icon-check_records" onClick={onChange}>
                查看催返记录表
            </BaseButton>
        </Fragment>
    );
};

interface Props {
    activeKey: string;
    selectedRowKeys: React.Key[];
    list: () => void;
}
const Index = ({ activeKey, selectedRowKeys, list }: Props) => {
    return activeKey === '1' ? (
        <ReturnButton selectedRowKeys={selectedRowKeys} list={list} />
    ) : (
        <ButtonModal
            type="danger"
            text="退回"
            title="退回操作"
            icon="icon-statement_recall"
            titleIcon="icon-red_statement_recall"
            content="确定退回吗？"
            selectedRowKeys={selectedRowKeys}
            list={list}
        />
    );
};
export default Index;
