import React, { Component } from 'react';
import ContractDetailCommon from '../components/contractDetailCommon';
import { contractManageStore } from '@/stores';

const Index = () => {
    const { contractReturnDetail } = contractManageStore;
    return <ContractDetailCommon page="contractReturn" title="合同返回详情" {...contractReturnDetail} />;
};
export default Index;
