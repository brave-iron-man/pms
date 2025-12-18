import React, { Component } from 'react';
import ContractDetailCommon from '@/pages/contractManagement/components/contractDetailCommon';
import { saleContractManageStore } from '@/stores';

const Index = () => {
    const { saleContractReturnDetail } = saleContractManageStore;
    return <ContractDetailCommon page="saleContractReturn" title="合同返回详情" {...saleContractReturnDetail} />;
};
export default Index;
