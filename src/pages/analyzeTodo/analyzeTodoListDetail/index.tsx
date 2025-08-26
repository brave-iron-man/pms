import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import CommonFormDetail from '@/pages/commonFormDetail';
import { analyzeManageStore } from '@/stores';

const Index = () => {
    const { analyzeTodoList } = analyzeManageStore;
    return <CommonFormDetail type="analyzeTodoList" {...analyzeTodoList} />;
};
export default observer(Index);
