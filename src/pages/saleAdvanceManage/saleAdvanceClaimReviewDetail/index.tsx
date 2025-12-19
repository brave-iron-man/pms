import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import DetailCommon from '@/pages/advanceManage/components/detailCommon';
import { saleAdvanceManageStore } from '@/stores';

const Index = () => {
    const { saleAdvanceClaimReview } = saleAdvanceManageStore;
    return <DetailCommon {...saleAdvanceClaimReview} module="sale" />;
};
export default observer(Index);
