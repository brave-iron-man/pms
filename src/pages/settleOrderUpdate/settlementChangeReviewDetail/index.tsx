import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import SettlementChangeDetailCommon from '@/pages/settlementChangeDetailCommon';
import { settlementManageStore } from '@/stores';
const Index = () => {
    const { settlementTodoReview } = settlementManageStore;
    return <SettlementChangeDetailCommon type="review" {...settlementTodoReview} />;
};
export default observer(Index);
