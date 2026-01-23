import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import CommonFormDetail from '@/pages/commonFormDetail';
import { settlementManageStore } from '@/stores';

const Index = () => {
    const { terminateProposalSettle } = settlementManageStore;
    return <CommonFormDetail {...terminateProposalSettle} />;
};
export default observer(Index);
