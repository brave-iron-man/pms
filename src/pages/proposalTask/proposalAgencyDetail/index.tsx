import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import CommonFormDetail from '@/pages/commonFormDetail';
import { proposalManageStore } from '@/stores';

const Index = () => {
    const { proposalAgency } = proposalManageStore;
    return <CommonFormDetail type="proposalAgency" {...proposalAgency} />;
};
export default observer(Index);
