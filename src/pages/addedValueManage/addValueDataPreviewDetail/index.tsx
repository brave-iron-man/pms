import React, { Component } from 'react';
import ApplyDetailCommon from '@/pages/addedValueManage/components/applyDetailCommon';
import { addValueManageStore } from '@/stores';

const Index = () => {
    const { addValueDataPreview } = addValueManageStore;
    return <ApplyDetailCommon {...addValueDataPreview} type="data" />;
};
export default Index;
