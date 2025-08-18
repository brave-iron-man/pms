import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import CommonFormDetail from '@/pages/commonFormDetail';
import { proposalManageStore } from '@/stores';

const Index = () => {
    const { projectProposal } = proposalManageStore;
    return <CommonFormDetail type="projectProposal" {...projectProposal} />;
};
export default observer(Index);
