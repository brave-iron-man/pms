import React, { Component } from 'react';
import { contractManageStore } from '@/stores';
import ContractDetail from './../contractDetail';

const Index = () => {
    const { contractReturnDetail } = contractManageStore;
    return <ContractDetail type="contractReturn" {...contractReturnDetail} />;
};
export default Index;
