import React, { Fragment } from 'react';
import ButtonRemarkModal from '@/components/buttonRemarkModal';
import { BaseButton } from '@/uiComponents';

type Props = {
    activeKey: string;
    selectedRowKeys: React.Key[];
    list: () => void;
};
const Index = ({ activeKey, selectedRowKeys, list }: Props) => {
    if (activeKey === '0') {
        return (
            <Fragment>
                <BaseButton type="primary" style={{ marginRight: 16 }}>
                    新建申请
                </BaseButton>
                <ButtonRemarkModal
                    text="提交"
                    type="cancel"
                    icon="icon-tijaio"
                    title="确定要把单据提交到下一个页面"
                    titleIcon="icon-c_tijaio"
                    selectedRowKeys={selectedRowKeys}
                    list={() => {}}
                />
                <ButtonRemarkModal
                    text="删除"
                    type="danger"
                    icon="icon-del2"
                    title="确定要删除此单据"
                    titleIcon="icon-c_del"
                    selectedRowKeys={selectedRowKeys}
                    list={() => {}}
                />
            </Fragment>
        );
    }
    return (
        <ButtonRemarkModal
            text="撤回"
            type="cancel"
            icon="icon-back1"
            title="确定要把已提交的单据撤回"
            titleIcon="icon-c_back"
            selectedRowKeys={selectedRowKeys}
            list={() => {}}
        />
    );
};
export default Index;
