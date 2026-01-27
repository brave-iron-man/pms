import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import CommonFormDetail from '@/pages/commonFormDetail';
import { settlementManageStore } from '@/stores';

const Index = () => {
    const { settlementOrderSummary } = settlementManageStore;
    return <CommonFormDetail {...settlementOrderSummary} />;
};
export default observer(Index);
