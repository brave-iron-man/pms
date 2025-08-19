import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import CommonFormDetail from '@/pages/commonFormDetail';
import { settlementManageStore } from '@/stores';

const Index = () => {
    const { terminateProposalSettle } = settlementManageStore;
    return <CommonFormDetail type="terminateProposalSettle" {...terminateProposalSettle} />;
};
export default observer(Index);
