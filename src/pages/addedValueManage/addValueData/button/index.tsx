import React, { Fragment } from 'react';
import { message } from 'antd';
import { BaseButton } from '@/uiComponents';
import ButtonRemarkModal from '@/components/buttonRemarkModal';
import { tabsStore, addValueManageStore } from '@/stores';
import request, { apiMap } from '@/server';
import { detailDataMap } from '@/pages/addedValueManage/data';
import { getPermission } from '@/utils/tools';

const marginRight = { marginRight: 16 };
const typeMap: Record<string, any> = {
    activity: {
        detail: detailDataMap['-1'],
        setData: addValueManageStore.setAddValueDataActivity,
    },
    preview: {
        detail: detailDataMap[0],
        setData: addValueManageStore.setAddValueDataPreview,
    },
    invocation: {
        detail: detailDataMap[1],
        setData: addValueManageStore.setAddValueDataInvocation,
    },
    disabled: {
        detail: detailDataMap[2],
        setData: addValueManageStore.setAddValueDataDisabled,
    },
};
interface Props {
    activeKey: string;
    selectedRows: Record<string, any>[];
    selectedRowKeys: React.Key[];
    list: () => void;
}
const Index = ({ activeKey, selectedRows, selectedRowKeys, list }: Props) => {
    const { addTabKeys } = tabsStore;

    // 禁用
    const addValueApplySave = (type: number) => {
        // 保存接口
        return async (reason?: string) => {
            const { status, msg } = await request.post(apiMap.addValueApplySave, {
                increment: {
                    reason,
                    type, //0：启用；1：变更；2：禁用
                    contract_code: selectedRows[0].contract_code,
                },
            });
            if (status.value === 200) {
                list();
            } else {
                message.error(msg);
            }
        };
    };

    // 去申请详情
    const onChange = ({ type, title, isAdvance }: Record<string, any>) => {
        if (!selectedRowKeys.length) {
            message.warning('请选择操作的数据！');
            return;
        }
        typeMap[type].setData({
            list,
            title,
            isAdvance,
            activeKey,
            type: 'data',
            sale_man: selectedRows[0].sale_man,
            contract_id: selectedRows[0].id,
            contract_code: selectedRows[0].contract_code,
            increment_ratio: selectedRows[0].increment_ratio,
            increment_amount: selectedRows[0].increment_amount,
        });
        addTabKeys(typeMap[type].detail);
    };

    if (activeKey === '-1') {
        return (
            <Fragment>
                {getPermission('pms_business_value_data_advance_enable') && (
                    <BaseButton
                        type="cancel"
                        style={marginRight}
                        icon="icon-tiqinqiyong-copy"
                        onClick={() =>
                            onChange({
                                isAdvance: true,
                                type: 'activity',
                                title: '增值提前启用申请详情',
                            })
                        }
                    >
                        提前启用
                    </BaseButton>
                )}
                {getPermission('pms_business_value_data_disable') && (
                    <ButtonRemarkModal
                        text="禁用"
                        type="danger"
                        label="申请原因"
                        icon="icon-forbidden"
                        titleIcon="icon-red_forbidden"
                        title="确定要对单据进行禁用操作"
                        required={true}
                        selectedRowKeys={selectedRowKeys}
                        list={addValueApplySave(2)}
                    />
                )}
            </Fragment>
        );
    } else if (activeKey === '0') {
        return (
            <Fragment>
                {getPermission('pms_business_value_data_advance_enable') && (
                    <BaseButton
                        type="cancel"
                        icon="icon-tiqinqiyong-copy"
                        style={marginRight}
                        onClick={() =>
                            onChange({
                                isAdvance: true,
                                type: 'preview',
                                title: '增值提前启用申请详情',
                            })
                        }
                    >
                        提前启用
                    </BaseButton>
                )}
                {getPermission('pms_business_value_data_enable') && (
                    <BaseButton
                        type="success"
                        icon="icon-enable1"
                        style={marginRight}
                        onClick={() =>
                            onChange({
                                isAdvance: false,
                                type: 'preview',
                                title: '增值启用申请详情',
                            })
                        }
                    >
                        启用
                    </BaseButton>
                )}
                {getPermission('pms_business_value_data_disable') && (
                    <ButtonRemarkModal
                        text="禁用"
                        type="danger"
                        label="申请原因"
                        icon="icon-forbidden"
                        titleIcon="icon-red_forbidden"
                        title="确定要对单据进行禁用操作"
                        required={true}
                        selectedRowKeys={selectedRowKeys}
                        list={addValueApplySave(2)}
                    />
                )}
            </Fragment>
        );
    } else if (activeKey === '1') {
        return (
            <Fragment>
                {getPermission('pms_business_value_data_change') && (
                    <BaseButton
                        type="cancel"
                        icon="icon-reformation"
                        style={marginRight}
                        onClick={() =>
                            onChange({
                                isAdvance: true,
                                type: 'invocation',
                                title: '增值变更申请详情',
                            })
                        }
                    >
                        变更
                    </BaseButton>
                )}
                {getPermission('pms_business_value_data_disable') && (
                    <ButtonRemarkModal
                        text="禁用"
                        type="danger"
                        label="申请原因"
                        icon="icon-forbidden"
                        titleIcon="icon-red_forbidden"
                        title="确定要对单据进行禁用操作"
                        required={true}
                        selectedRowKeys={selectedRowKeys}
                        list={addValueApplySave(2)}
                    />
                )}
            </Fragment>
        );
    }
    return (
        getPermission('pms_business_value_data_enable') && (
            <BaseButton
                type="success"
                icon="icon-enable1"
                onClick={() =>
                    onChange({
                        isAdvance: false,
                        type: 'disabled',
                        title: '增值禁止申请详情',
                    })
                }
            >
                启用
            </BaseButton>
        )
    );
};

export default Index;
