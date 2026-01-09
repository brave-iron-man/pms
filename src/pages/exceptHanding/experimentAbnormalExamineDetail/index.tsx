import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import CommonFormDetail from '@/pages/commonFormDetail';
import { exceptHandingStore } from '@/stores';

const Index = () => {
    const { experimentAbnormalExamine } = exceptHandingStore;
    return <CommonFormDetail {...experimentAbnormalExamine} />;
};
export default observer(Index);
