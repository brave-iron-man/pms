import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import CommonFormDetail from '@/pages/commonFormDetail';
import { outsourceManageStore } from '@/stores';

const Index = () => {
    const { outsourceDataReview } = outsourceManageStore;
    return <CommonFormDetail {...outsourceDataReview} />;
};
export default observer(Index);
