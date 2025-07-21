import React, { Fragment } from 'react';
import { message } from 'antd';
import { BaseButton } from '@/uiComponents';
import ButtonRemarkModal from '@/components/buttonRemarkModal';
import request, { apiMap } from '@/server';
import { tabsStore } from '@/stores';
import { detailMap, detailDataMap } from '@/pages/addedValueManage/data';

const typeTooltip: Record<string, string> = {
    save: '保存成功！',
    submit: '提交成功！',
};
interface IProps {
    form: any;
    type: string;
    activeKey: string;
    incrementInfoRest: Record<string, any>;
    snapshotInfo: Record<string, any>;
    setSpinning: (value: boolean) => void;
    setIncrementInfoRest: (value: Record<string, any>) => void;
    list?: () => void;
}

const Index = ({
    form,
    type,
    activeKey,
    snapshotInfo,
    incrementInfoRest,
    setSpinning,
    setIncrementInfoRest,
    list,
}: IProps) => {
    const { removeTabKeys } = tabsStore;
    // 保存
    const addValueApplySave = (k: string) => {
        return (remark?: string | unknown) => {
            form.validateFields().then(
                async ({ fileInfo, increment_ratio, increment_amount, ...other }: Record<string, any>) => {
                    setSpinning(true);
                    const { data, status, msg } = await request.post(apiMap.addValueApplySave, {
                        increment: {
                            ...other,
                            ...incrementInfoRest,
                            increment_ratio: Number(increment_ratio),
                            increment_amount: Number(increment_amount),
                        },
                        fileInfo,
                        snapshotInfo,
                    });

                    if (status.value === 200) {
                        // 多文件上传
                        const formData = new FormData();
                        formData.append('id', data.id);
                        fileInfo.forEach((item: File) => {
                            formData.append('files', item);
                        });
                        request
                            .post(apiMap.uploadFiles + 'pms.contract.increment', formData, {
                                headers: { 'Content-Type': 'multipart/form-data' },
                            })
                            .then(async (files) => {
                                setSpinning(false);
                                if (files.status.value === 200) {
                                    if (k === 'save') {
                                        commonChange(k);
                                    } else {
                                        const res = await request.post(apiMap.addValueApplySubmit, {
                                            ids: [data.id],
                                            remark,
                                        });
                                        if (res.status.value === 200) {
                                            commonChange(k);
                                        } else {
                                            message.error(res.msg);
                                        }
                                    }
                                } else {
                                    message.error(files.msg);
                                    setIncrementInfoRest({ ...incrementInfoRest, id: data.id });
                                }
                            })
                            .catch(() => {
                                setSpinning(false);
                            });
                    } else {
                        message.error(msg);
                    }
                }
            );
        };
    };

    const commonChange = (k: string) => {
        list?.();
        message.success(typeTooltip[k]);
        removeTabKeys(type === 'data' ? detailDataMap[activeKey] : detailMap[type]);
    };

    return (
        <Fragment>
            <BaseButton
                type="success"
                icon="icon-save"
                disabled={type !== 'data' && activeKey === '0'}
                style={{ marginRight: 16 }}
                onClick={addValueApplySave('save')}
            >
                保存
            </BaseButton>
            <ButtonRemarkModal
                text="提交"
                type="cancel"
                icon="icon-submitc"
                isVerify={false}
                title="确定要把单据提交到下一个页面"
                buttonStyle={{ marginRight: 0 }}
                disabled={type !== 'data' && activeKey === '0'}
                list={addValueApplySave('submit')}
            />
        </Fragment>
    );
};
export default Index;
