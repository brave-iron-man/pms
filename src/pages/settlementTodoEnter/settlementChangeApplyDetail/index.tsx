import React, { Component } from 'react';
import SettlementChangeDetailCommon from '@/pages/settlementChangeDetailCommon';
import { settlementManageStore } from '@/stores';
const Index = () => {
    const { settlementTodoApply } = settlementManageStore;
    return <SettlementChangeDetailCommon type="apply" {...settlementTodoApply} />;
};
export default Index;
