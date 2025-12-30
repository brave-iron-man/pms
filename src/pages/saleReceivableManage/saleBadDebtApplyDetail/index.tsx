import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import DetailCommon from '@/pages/receivableManage/components/detailCommon';
import { tabsStore, saleReceivableManageStore } from '@/stores';

const Index = () => {
    const { saleBadDebtApply } = saleReceivableManageStore;
    return <DetailCommon {...saleBadDebtApply} module="sale" />;
};
export default observer(Index);
