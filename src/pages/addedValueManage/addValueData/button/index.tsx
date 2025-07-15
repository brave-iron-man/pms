import React, { Fragment } from 'react';
import { BaseButton } from '@/uiComponents';
import ButtonRemarkModal from '@/components/buttonRemarkModal';
import { tabsStore } from '@/stores';

const marginRight = { marginRight: 16 };
interface Props {
    activeKey: string;
    selectedRowKeys: React.Key[];
    list: () => void;
}
const Index = ({ activeKey, selectedRowKeys, list }: Props) => {
    const { addTabKeys } = tabsStore;

    if (activeKey === '0') {
        return (
            <Fragment>
                <BaseButton type="cancel" icon="icon-tiqinqiyong-copy" style={marginRight}>
                    提前启用
                </BaseButton>
                <ButtonRemarkModal
                    text="禁用"
                    type="danger"
                    icon="icon-forbidden"
                    titleIcon="icon-red_forbidden"
                    title="确定要对单据进行禁用操作"
                    required={true}
                    selectedRowKeys={selectedRowKeys}
                    list={() => {}}
                />
            </Fragment>
        );
    } else if (activeKey === '1') {
        return (
            <Fragment>
                <BaseButton type="cancel" icon="icon-tiqinqiyong-copy" style={marginRight}>
                    提前启用
                </BaseButton>
                <BaseButton type="success" icon="icon-enable1" style={marginRight}>
                    启用
                </BaseButton>
                <ButtonRemarkModal
                    text="禁用"
                    type="danger"
                    icon="icon-forbidden"
                    titleIcon="icon-red_forbidden"
                    title="确定要对单据进行禁用操作"
                    required={true}
                    selectedRowKeys={selectedRowKeys}
                    list={() => {}}
                />
            </Fragment>
        );
    } else if (activeKey === '2') {
        return (
            <BaseButton type="cancel" icon="icon-reformation">
                变更
            </BaseButton>
        );
    }
    return (
        <BaseButton type="success" icon="icon-enable1">
            启用
        </BaseButton>
    );
};

export default Index;
