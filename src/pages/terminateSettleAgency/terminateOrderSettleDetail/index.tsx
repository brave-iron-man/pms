import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import CommonFormDetail from '@/pages/commonFormDetail';
import { settlementManageStore } from '@/stores';

const Index = () => {
    const { terminateOrderSettle } = settlementManageStore;
    return <CommonFormDetail type="terminateOrderSettle" {...terminateOrderSettle} />;
};
export default observer(Index);
