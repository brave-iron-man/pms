import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import ApplyDetailCommon from '@/pages/addedValueManage/components/applyDetailCommon';
import { saleAddValueManageStore } from '@/stores';

const Index = () => {
    const { saleAddValueChangeReview } = saleAddValueManageStore;
    return <ApplyDetailCommon {...saleAddValueChangeReview} module="sale" />;
};

export default observer(Index);
