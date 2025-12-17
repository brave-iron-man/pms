import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import ApplyDetailCommon from '@/pages/addedValueManage/components/applyDetailCommon';
import { addValueManageStore } from '@/stores';

const Index = () => {
    const { addValueApply } = addValueManageStore;
    return <ApplyDetailCommon {...addValueApply} />;
};
export default observer(Index);
