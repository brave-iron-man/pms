import React, { Component, Fragment } from 'react';
import { BaseButton } from '@/uiComponents';
import ButtonRemarkModal from '@/components/buttonRemarkModal';

type Appy = {
    disabled: boolean;
};
const ApplyButton = ({ disabled }: Appy) => {
    return disabled ? (
        <ButtonRemarkModal
            type="danger"
            text="撤回"
            icon=""
            titleIcon=""
            title="确定要把已提交的单据撤回"
            selectedRowKeys={[]}
            list={() => {}}
        />
    ) : (
        <Fragment>
            <BaseButton type="cancel" style={{ marginRight: 16 }}>
                保存
            </BaseButton>
            <ButtonRemarkModal
                type="primary"
                text="提交"
                icon=""
                titleIcon=""
                title="确定要把单据提交到下一个页面"
                selectedRowKeys={[]}
                list={() => {}}
            />
        </Fragment>
    );
};

const ReviewButton = () => {
    return (
        <Fragment>
            <ButtonRemarkModal
                type="primary"
                text="审核通过"
                icon=""
                titleIcon=""
                title="确定要把订单通过审核"
                selectedRowKeys={[]}
                list={() => {}}
            />
            <ButtonRemarkModal
                type="danger"
                text="退回"
                icon=""
                titleIcon=""
                title="确定要把订单退回到上一个页面"
                selectedRowKeys={[]}
                list={() => {}}
            />
        </Fragment>
    );
};

interface Props {
    type: string;
    // disabled: boolean;
}
const Index = ({ type }: Props) => {
    return type === 'apply' ? <ApplyButton disabled={false} /> : <ReviewButton />;
};
export default Index;
