import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import DetailCommon from '@/pages/advanceManage/components/detailCommon';
import { saleAdvanceManageStore } from '@/stores';

const Index = () => {
    const { saleReceiptData } = saleAdvanceManageStore;
    return <DetailCommon {...saleReceiptData} module="sale" />;
};
export default observer(Index);
