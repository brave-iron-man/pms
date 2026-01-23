import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import CommonFormDetail from '@/pages/commonFormDetail';
import { analyzeManageStore } from '@/stores';

const Index = () => {
    const { analyzeTodoList } = analyzeManageStore;
    return <CommonFormDetail {...analyzeTodoList} />;
};
export default observer(Index);
