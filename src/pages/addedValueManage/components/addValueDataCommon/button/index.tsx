import React, { Fragment } from 'react';
import { message } from 'antd';
import { BaseButton } from '@/uiComponents';
import ButtonRemarkModal from '@/components/buttonRemarkModal';
import { tabsStore, addValueManageStore, saleAddValueManageStore } from '@/stores';
import request, { apiMap } from '@/server';
import { getPermission } from '@/utils/tools';
import { pageDetailDataMap } from '@/pages/addedValueManage/data';

const marginRight = { marginRight: 16 };
const typeMap: Record<string, any> = {
    addValueData: {
        // 增值活动管理-提前启用
        0: {
            detail: pageDetailDataMap['business'][0],
            setData: addValueManageStore.setAddValueDataActivity,
        },
        // 预增值管理-提前启用
        1: {
            detail: pageDetailDataMap['business'][1],
            setData: addValueManageStore.setAddValueDataPreviewAdvanceEnable,
        },
        // 预增值管理-启用
        2: {
            detail: pageDetailDataMap['business'][2],
            setData: addValueManageStore.setAddValueDataPreviewEnable,
        },
        // 增值启用管理-变更
        3: {
            detail: pageDetailDataMap['business'][3],
            setData: addValueManageStore.setAddValueDataInvocation,
        },
        // 增值禁用管理-启用
        4: {
            detail: pageDetailDataMap['business'][4],
            setData: addValueManageStore.setAddValueDataDisabled,
        },
    },
    saleAddValueData: {
        // 增值活动管理-提前启用
        0: {
            detail: pageDetailDataMap['sale'][0],
            setData: saleAddValueManageStore.setSaleAddValueDataActivity,
        },
        // 预增值管理-提前启用
        1: {
            detail: pageDetailDataMap['sale'][1],
            setData: saleAddValueManageStore.setSaleAddValueDataPreviewAdvanceEnable,
        },
        // // 预增值管理-启用
        // 2: {
        //     detail: pageDetailDataMap['sale'][2],
        //     setData: saleAddValueManageStore.setSaleAddValueDataPreviewEnable,
        // },
        // 增值启用管理-变更
        3: {
            detail: pageDetailDataMap['sale'][3],
            setData: saleAddValueManageStore.setSaleAddValueDataInvocation,
        },
    },
};

interface Props {
    page: string;
    activeKey: string;
    selectedRows: Record<string, any>[];
    selectedRowKeys: React.Key[];
    list: () => void;
}
const Index = ({ page, activeKey, selectedRows, selectedRowKeys, list }: Props) => {
    const { addTabKeys } = tabsStore;

    // 禁用-禁用成功后会先到禁用审核，禁用审核退回才到禁用申请；禁用审核通过后预增值管理和增值活动管理数据才消失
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
    const onChange = ({ tab, title, sub_type }: Record<string, any>) => {
        if (!selectedRowKeys.length) {
            message.warning('请选择操作的数据！');
            return;
        }
        typeMap[page][tab].setData({
            list,
            title,
            sub_type,
            activeKey,
            page: 'data',
            subActiveKey: tab,
            sale_man: selectedRows[0].sale_man,
            sale_man_id: selectedRows[0].sale_man_id,
            contract_id: selectedRows[0].id,
            contract_code: selectedRows[0].contract_code,
            increment_ratio: selectedRows[0].increment_ratio,
            increment_amount: ['-1', '0'].includes(activeKey)
                ? selectedRows[0].refer_inc_amt
                : selectedRows[0].increment_amount,
            module: page === 'addValueData' ? 'business' : 'sale',
        });
        addTabKeys(typeMap[page][tab].detail);
    };

    if (activeKey === '-1') {
        return (
            <Fragment>
                {getPermission(
                    page === 'addValueData' ? 'pms_business_value_data_advance_enable' : 'pms_sale_value_data_enable',
                ) && (
                    <BaseButton
                        type="cancel"
                        style={marginRight}
                        icon="icon-tiqinqiyong-copy"
                        onClick={() =>
                            onChange({
                                sub_type: 0,
                                tab: '0',
                                title: '增值提前启用申请详情',
                            })
                        }
                    >
                        提前启用
                    </BaseButton>
                )}
                {getPermission('pms_business_value_data_disable') && (
                    // getPermission(
                    //   page === "addValueData"
                    //     ? "pms_business_value_data_disable"
                    //     : "pms_sale_value_data_disable"
                    // )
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
                {getPermission(
                    page === 'addValueData'
                        ? 'pms_business_value_data_advance_enable'
                        : 'pms_sale_value_data_advance_enable',
                ) && (
                    <BaseButton
                        type="cancel"
                        icon="icon-tiqinqiyong-copy"
                        style={marginRight}
                        onClick={() =>
                            onChange({
                                sub_type: 0,
                                tab: '1',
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
                                sub_type: 1,
                                tab: '2',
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
                {getPermission(
                    page === 'addValueData' ? 'pms_business_value_data_change' : 'pms_sale_value_data_change',
                ) && (
                    <BaseButton
                        type="cancel"
                        icon="icon-reformation"
                        style={marginRight}
                        onClick={() =>
                            onChange({
                                tab: '3',
                                title: '增值变更申请详情',
                            })
                        }
                    >
                        变更
                    </BaseButton>
                )}
                {getPermission('pms_business_value_data_disable') && (
                    // getPermission(
                    //     page === 'addValueData' ? 'pms_business_value_data_disable' : 'pms_sale_value_data_disable',
                    // ) &&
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
                        sub_type: 2,
                        tab: '4',
                        title: '增值申启用请详情',
                    })
                }
            >
                启用
            </BaseButton>
        )
    );
};

export default Index;
