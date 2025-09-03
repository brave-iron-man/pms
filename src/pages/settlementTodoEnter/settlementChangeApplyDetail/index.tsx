import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import SettlementChangeDetailCommon from '@/pages/settlementChangeDetailCommon';
import { settlementManageStore } from '@/stores';
const Index = () => {
    const { settlementTodoApply } = settlementManageStore;
    return <SettlementChangeDetailCommon type="apply" {...settlementTodoApply} />;
};
export default observer(Index);
