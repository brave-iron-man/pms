import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import SettlementChangeDetailCommon from '@/pages/settlementChangeDetailCommon';
import { settlementManageStore } from '@/stores';
const Index = () => {
    const { settlementChangeApply } = settlementManageStore;
    return <SettlementChangeDetailCommon type="apply" {...settlementChangeApply} />;
};
export default observer(Index);
