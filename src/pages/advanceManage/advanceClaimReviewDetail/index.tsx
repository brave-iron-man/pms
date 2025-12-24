import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import DetailCommon from '@/pages/advanceManage/components/detailCommon';
import { advanceManageStore } from '@/stores';

const Index = () => {
    const { advanceClaimReview } = advanceManageStore;
    return <DetailCommon {...advanceClaimReview} module="business" />;
};
export default observer(Index);
