import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import CommonFormDetail from '@/pages/commonFormDetail';
import { outsourceManageStore } from '@/stores';

const Index = () => {
    const { outsourceDataReturn } = outsourceManageStore;
    return <CommonFormDetail type="outsourceDataReturn" {...outsourceDataReturn} />;
};
export default observer(Index);
