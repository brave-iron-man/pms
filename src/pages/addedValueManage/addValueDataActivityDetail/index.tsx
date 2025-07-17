import React, { Component } from 'react';
import ApplyDetailCommon from '@/pages/addedValueManage/components/applyDetailCommon';
import { addValueManageStore } from '@/stores';

const Index = () => {
    const { addValueDataActivity } = addValueManageStore;
    return <ApplyDetailCommon {...addValueDataActivity} type="data" />;
};
export default Index;
