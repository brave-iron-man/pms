import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import DetailCommon from '@/pages/receivableManage/components/detailCommon';
import { tabsStore, receivableManageStore } from '@/stores';

const Index = () => {
    const { badDebtApply } = receivableManageStore;
    return <DetailCommon {...badDebtApply} module="business" />;
};
export default observer(Index);
