import React, { Component } from 'react';
import ContractDetailCommon from '../components/contractDetailCommon';
import { contractManageStore } from '@/stores';
import { observer } from 'mobx-react-lite';
const Index = () => {
    const { contractDetail } = contractManageStore;
    return <ContractDetailCommon page="contractData" {...contractDetail} />;
};
export default observer(Index);
