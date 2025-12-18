import React, { Component } from 'react';
import ContractDetailCommon from '@/pages/contractManagement/components/contractDetailCommon';
import { saleContractManageStore } from '@/stores';
const Index = () => {
    const { saleContractDetail } = saleContractManageStore;
    return <ContractDetailCommon page="saleContractData" {...saleContractDetail} />;
};
export default Index;
