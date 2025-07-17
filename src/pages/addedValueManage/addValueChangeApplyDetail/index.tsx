import React, { Component } from 'react';
import ApplyDetailCommon from '@/pages/addedValueManage/components/applyDetailCommon';
import { addValueManageStore } from '@/stores';
const Index = () => {
    const { addValueChangeApply } = addValueManageStore;
    return <ApplyDetailCommon {...addValueChangeApply} type="changeApply" />;
};

export default Index;
