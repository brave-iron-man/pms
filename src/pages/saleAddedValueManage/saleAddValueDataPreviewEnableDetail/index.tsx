import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import ApplyDetailCommon from '@/pages/addedValueManage/components/applyDetailCommon';
import { addValueManageStore } from '@/stores';

const Index = () => {
    const { addValueDataPreviewEnable } = addValueManageStore;
    return <ApplyDetailCommon {...addValueDataPreviewEnable} />;
};
export default observer(Index);
