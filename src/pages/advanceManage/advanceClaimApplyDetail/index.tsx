import React, { Component } from 'react';
import { observer } from 'mobx-react-lite';
import DetailCommon from '@/pages/advanceManage/components/detailCommon';
import { advanceManageStore } from '@/stores';
const Index = () => {
    const { advanceClaimApply } = advanceManageStore;
    console.log(11);
    console.log(advanceClaimApply);
    return <DetailCommon {...advanceClaimApply} module="business" />;
    // return 123;
};
export default observer(Index);
