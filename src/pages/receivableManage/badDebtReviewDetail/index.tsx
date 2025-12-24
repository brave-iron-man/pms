import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import DetailCommon from '@/pages/receivableManage/components/detailCommon';
import { receivableManageStore } from '@/stores';

const Index = () => {
    const { badDebtReview } = receivableManageStore;
    return <DetailCommon {...badDebtReview} module="business" />;
};
export default observer(Index);
