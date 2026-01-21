import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import CommonFormDetail from '@/pages/commonFormDetail';
import { settlementManageStore } from '@/stores';

const Index = () => {
    const { settlementTodoProposal } = settlementManageStore;
    return <CommonFormDetail {...settlementTodoProposal} />;
};
export default observer(Index);
