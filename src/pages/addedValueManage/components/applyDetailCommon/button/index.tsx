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
                        // 防止保存或提交时上传文件失败或提交失败，次数申请单id已经生成当再次保存或提交要把id传入
                        setIncrementInfoRest({ ...incrementInfoRest, id: data.id });
                        if (fileInfo.length) {
                            uploadFiles({
                                fileInfo,
                                id: data.id,
                                k,
                                remark,
                            });
                        } else {
                            saveSubmitChange(k, data);
                        }
                    } else {
                        message.error(msg);
                        setSpinning(false);
                    }
                }
            );
        };
    };

    // 多文件上传
    const uploadFiles = async ({ fileInfo, id, k, remark }: Record<string, any>) => {
        const formData = new FormData();
        formData.append('id', id);
        fileInfo.forEach((item: File) => {
            formData.append('files', item);
        });
        const { status, msg } = await request.post(apiMap.uploadFiles + 'pms.contract.increment', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });

        if (status.value === 200) {
            saveSubmitChange(k, id, remark);
        } else {
            message.error(msg);
            setSpinning(false);
        }
    };

    // 保存和提交事件
    const saveSubmitChange = async (k: string, id: string, remark?: string | unknown) => {
        if (k === 'save') {
            successChange(k);
        } else {
            // 提交接口
            const { status, msg } = await request.post(apiMap.addValueApplySubmit, {
                ids: [id],
                remark,
            });
            if (status.value === 200) {
                successChange(k);
            } else {
                message.error(msg);
            }
        }
        setSpinning(false);
    };

    const successChange = (k: string) => {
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
