import React, { Fragment } from 'react';
import ButtonRemarkModal from '@/components/buttonRemarkModal';
import { BaseButton } from '@/uiComponents';

const invoicingArr = ['0', '2'];

type Props = {
    activeKey: string;
    selectedRowKeys: React.Key[];
    list: () => void;
};
const Index = ({ activeKey, selectedRowKeys, list }: Props) => {
    return (
        <Fragment>
            {invoicingArr.includes(activeKey) && (
                <BaseButton type="primary" style={{ marginRight: 16 }}>
                    催开票
                </BaseButton>
            )}
            <BaseButton type="primary">催回款</BaseButton>
        </Fragment>
    );
};
export default Index;
