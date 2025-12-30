import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import DetailCommon from '@/pages/receivableManage/components/detailCommon';
import { saleReceivableManageStore } from '@/stores';

const Index = () => {
    const { saleBadDebtReview } = saleReceivableManageStore;
    return <DetailCommon {...saleBadDebtReview} module="sale" />;
};
export default observer(Index);
