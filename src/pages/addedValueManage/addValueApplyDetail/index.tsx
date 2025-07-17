import React, { Component } from 'react';
import ApplyDetailCommon from '@/pages/addedValueManage/components/applyDetailCommon';
import { addValueManageStore } from '@/stores';

const Index = () => {
    const { addValueApply } = addValueManageStore;
    return <ApplyDetailCommon {...addValueApply} type="apply" />;
};
export default Index;
