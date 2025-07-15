import React, { Fragment } from 'react';
import ButtonRemarkModal from '@/components/buttonRemarkModal';

type Props = {
    activeKey: string;
    selectedRowKeys: React.Key[];
    list: () => void;
};
const Index = ({ activeKey, selectedRowKeys, list }: Props) => {
    return (
        activeKey === '0' && (
            <Fragment>
                <ButtonRemarkModal
                    text="审核通过"
                    type="cancel"
                    icon="icon-zengzhishenhe"
                    title="确定要把订单通过审核"
                    titleIcon="icon-c_zengzhishenhe"
                    selectedRowKeys={selectedRowKeys}
                    list={() => {}}
                />
                <ButtonRemarkModal
                    text="退回"
                    type="danger"
                    icon="icon-back1-copy"
                    title="确定要把订单退回到上一个页面"
                    titleIcon="icon-c_back-copy"
                    selectedRowKeys={selectedRowKeys}
                    list={() => {}}
                />
            </Fragment>
        )
    );
};
export default Index;
