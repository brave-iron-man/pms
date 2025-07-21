import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import ApplyDetailCommon from '@/pages/addedValueManage/components/applyDetailCommon';
import { addValueManageStore } from '@/stores';

const Index = () => {
    const { addValueChangeApply } = addValueManageStore;
    return <ApplyDetailCommon {...addValueChangeApply} />;
};

export default observer(Index);
