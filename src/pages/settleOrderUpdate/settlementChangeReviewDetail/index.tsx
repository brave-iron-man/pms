import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import SettlementChangeDetailCommon from '@/pages/settlementChangeDetailCommon';
import { settlementManageStore } from '@/stores';
const Index = () => {
    const { settlementChangeReview } = settlementManageStore;
    return <SettlementChangeDetailCommon type="review" {...settlementChangeReview} />;
};
export default observer(Index);
