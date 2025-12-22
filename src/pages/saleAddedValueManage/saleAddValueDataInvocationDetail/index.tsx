import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import ApplyDetailCommon from '@/pages/addedValueManage/components/applyDetailCommon';
import { saleAddValueManageStore } from '@/stores';

const Index = () => {
    const { saleAddValueDataInvocation } = saleAddValueManageStore;
    return <ApplyDetailCommon {...saleAddValueDataInvocation} module="sale" />;
};

export default observer(Index);
