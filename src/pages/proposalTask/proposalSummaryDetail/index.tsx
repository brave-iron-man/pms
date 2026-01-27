import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import CommonFormDetail from '@/pages/commonFormDetail';
import { proposalManageStore } from '@/stores';

const Index = () => {
    const { proposalSummary } = proposalManageStore;
    return <CommonFormDetail {...proposalSummary} />;
};
export default observer(Index);
