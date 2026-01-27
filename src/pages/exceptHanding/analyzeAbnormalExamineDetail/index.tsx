import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import CommonFormDetail from '@/pages/commonFormDetail';
import { exceptHandingStore } from '@/stores';

const Index = () => {
    const { analyzeAbnormalExamine } = exceptHandingStore;
    return <CommonFormDetail {...analyzeAbnormalExamine} />;
};
export default observer(Index);
