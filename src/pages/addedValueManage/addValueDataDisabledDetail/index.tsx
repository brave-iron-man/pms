import React, { Component } from 'react';
import ApplyDetailCommon from '@/pages/addedValueManage/components/applyDetailCommon';
import { addValueManageStore } from '@/stores';

const Index = () => {
    const { addValueDataDisabled } = addValueManageStore;
    return <ApplyDetailCommon {...addValueDataDisabled} type="data" />;
};
export default Index;
