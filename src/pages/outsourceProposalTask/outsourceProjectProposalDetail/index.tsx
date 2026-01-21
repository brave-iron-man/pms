import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import CommonFormDetail from '@/pages/commonFormDetail';
import { outsourceManageStore } from '@/stores';

const Index = () => {
    const { outsourceProjectProposal } = outsourceManageStore;
    return <CommonFormDetail {...outsourceProjectProposal} />;
};
export default observer(Index);
