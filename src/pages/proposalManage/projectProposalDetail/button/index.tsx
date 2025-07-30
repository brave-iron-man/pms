import React, { Component, Fragment } from 'react';
import { BaseButton } from '@/uiComponents';

const Index = () => {
    return (
        <Fragment>
            <BaseButton style={{ marginRight: 16 }}>提交</BaseButton>
            <BaseButton>提交并发送</BaseButton>
        </Fragment>
    );
};
export default Index;
