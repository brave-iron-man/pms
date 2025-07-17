import React, { Fragment } from 'react';
import { message } from 'antd';
import { BaseButton } from '@/uiComponents';
import ButtonRemarkModal from '@/components/buttonRemarkModal';
import request, { apiMap } from '@/server';
import { tabsStore } from '@/stores';
import { detailMap, detailDataMap } from '@/pages/addedValueManage/data';

interface IProps {
    id?: string;
    contract_code: string;
    form: any;
    type: string;
    isAdvance?: boolean;
    activeKey: string;
    snapshotInfo: Record<string, any>;
}

const getType = ({ type, isAdvance, activeKey }: Record<string, any>) => {
    let obj = {};
    // sub_type: 0-提前启用、1-启用
    // type: 0-启用、1-变更、2-禁用
    if (type === 'data') {
        // 增值数据-增值活理和预增值管理
        if (activeKey === '-1') {
            obj = { sub_type: 0, type: 0 };
        } else if (activeKey === '0') {
            obj = { sub_type: isAdvance ? 0 : 1, type: 0 };
        } else if (activeKey === '2') {
            obj = { type: 1 };
        } else {
            obj = { type: 2 };
        }
    }
    return obj;
};

const Index = ({ id, form, type, isAdvance, activeKey, contract_code, snapshotInfo }: IProps) => {
    // 保存
    const addValueApplySave = (k: string) => {
        return (remark?: string | unknown) => {
            form.validateFields().then(async ({ fileInfo, ...rest }: Record<string, any>) => {
                const { data, status, msg } = await request.post(apiMap.addValueApplySave, {
                    increment: {
                        id,
                        ...rest,
                        ...getType({
                            type,
                            activeKey,
                            isAdvance,
                        }),
                        contract_code,
                    },
                    fileInfo,
                    snapshotInfo,
                });
                if (status.value === 200) {
                    if (k === 'save') {
                    } else {
                        const res = await request.post(apiMap.addValueApplySubmit, {
                            ids: [data.id],
                            remark,
                        });
                        if (res.status.value === 200) {
                        } else {
                            message.error(res.msg);
                        }
                    }
                } else {
                    message.error(msg);
                }
            });
        };
    };

    return (
        <Fragment>
            <BaseButton type="success" icon="icon-save" style={{ marginRight: 16 }} onClick={addValueApplySave('save')}>
                保存
            </BaseButton>
            {/* <ButtonRemarkModal text="提交" type="cancel" icon="icon-submitc" title="提交操作" isVerify={false} /> */}
            <BaseButton type="cancel" icon="icon-submitc" onClick={addValueApplySave('submit')}>
                提交
            </BaseButton>
        </Fragment>
    );
};
export default Index;
