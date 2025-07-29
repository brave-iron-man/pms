import React, { Fragment } from 'react';
import { BaseButton } from '@/uiComponents';
import ButtonRemarkModal from '@/components/buttonRemarkModal';

interface Props {
    activeKey: string;
    selectedRowKeys: React.Key[];
    list: () => void;
}
const Index = ({ activeKey, selectedRowKeys, list }: Props) => {
    return activeKey === '0' ? (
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
                icon="icon-tijaio"
                title="确定要删除此单据"
                titleIcon="icon-c_tijaio"
                selectedRowKeys={selectedRowKeys}
                list={() => {}}
            />
        </Fragment>
    ) : (
        <ButtonRemarkModal
            text="撤回"
            type="warning"
            icon="icon-tijaio"
            title="确定要把已提交的单据撤回"
            titleIcon="icon-c_tijaio"
            selectedRowKeys={selectedRowKeys}
            list={() => {}}
        />
    );
};
export default Index;
