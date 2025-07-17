import React, { Component } from 'react';
import ApplyDetailCommon from '@/pages/addedValueManage/components/applyDetailCommon';
import { addValueManageStore } from '@/stores';

const Index = () => {
    const { addValueDataInvocation } = addValueManageStore;
    return <ApplyDetailCommon {...addValueDataInvocation} type="data" />;
};

export default Index;
