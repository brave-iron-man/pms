import React, { Component } from 'react';
import ApplyDetailCommon from '@/pages/addedValueManage/components/applyDetailCommon';
import { addValueManageStore } from '@/stores';

const Index = () => {
    const { addValueReview } = addValueManageStore;
    return <ApplyDetailCommon {...addValueReview} type="review" />;
};

export default Index;
