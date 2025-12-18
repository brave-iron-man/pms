import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import ApplyDetailCommon from '@/pages/addedValueManage/components/applyDetailCommon';
import { saleAddValueManageStore } from '@/stores';

const Index = () => {
    const { saleAddValueReview } = saleAddValueManageStore;
    return <ApplyDetailCommon {...saleAddValueReview} />;
};

export default observer(Index);
