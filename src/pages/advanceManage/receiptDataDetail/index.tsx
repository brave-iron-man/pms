import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import DetailCommon from '@/pages/advanceManage/components/detailCommon';
import { advanceManageStore } from '@/stores';

const Index = () => {
    const { receiptData } = advanceManageStore;
    return <DetailCommon {...receiptData} module="business" />;
};
export default observer(Index);
