import React, { Fragment, useState } from 'react';
import { message } from 'antd';
import { BaseButton } from '@/uiComponents';
import RemarkModal from './../remarkModal';
import ReviewButton from '../../reviewCommon/button';
import request, { apiMap } from '@/server';
import { tabsStore } from '@/stores';
import { getItem } from '@/utils/tools';
import { pageDetailMap, pageDetailDataMap } from '@/pages/addedValueManage/data';

const typeTooltip: Record<string, string> = {
    save: '保存成功！',
    submit: '提交成功！',
};

interface IProps {
    form: any;
    module?: string;
    page: string;
    activeKey: string;
    subActiveKey?: string;
    saleManInfo: ObjType;
    incrementInfoRest: Record<string, any>;
    snapshotInfo: Record<string, any>;
    setSpinning: (value: boolean) => void;
    setIncrementInfoRest: (value: Record<string, any>) => void;
    list?: () => void;
    addValueApplyDetail?: (id: string) => void;
}

const ApplyButton = ({
    form,
    page,
    module = 'business',
    saleManInfo,
    activeKey,
    subActiveKey,
    snapshotInfo,
    incrementInfoRest,
    setSpinning,
    setIncrementInfoRest,
    list,
    addValueApplyDetail,
}: IProps) => {
    const { removeTabKeys } = tabsStore;
    const [open, setOpen] = useState(false);
    // 保存接口
    const addValueApplySave = async (k: string, remark?: string) => {
        const { deptList } = getItem('userStore');
        if (deptList?.length > 1) {
            message.warning('申请人不能有多个部门！');
            return;
        } else if (!Object.keys(saleManInfo).length || !saleManInfo.user_name) {
            message.warning('销售信息不能为空！');
            return;
        }
        setSpinning(true);

        const { fileInfo, increment_amount, old_increment_amount, ...other } = form.getFieldsValue();
        const incrementAmount =
            typeof increment_amount === 'string' ? Number(increment_amount.replace(/,/g, '')) : increment_amount;
        const oldIncrementAmount =
            typeof old_increment_amount === 'string'
                ? Number(old_increment_amount.replace(/,/g, ''))
                : old_increment_amount;

        const fileArr = fileInfo.filter((item: any) => item instanceof File);
        const { data, status, msg } = await request.post(apiMap.addValueApplySave, {
            increment: {
                ...other,
                ...incrementInfoRest,
                sale_man: saleManInfo.user_name,
                sale_dept: saleManInfo.dept_name,
                sale_dept_id: saleManInfo.dept_id,
                increment_amount: incrementAmount,
                old_increment_amount: oldIncrementAmount,
            },
            snapshotInfo,
        });
        if (status.value === 200) {
            // 防止保存或提交时上传文件失败或提交失败，次数申请单id已经生成当再次保存或提交要把id传入
            setIncrementInfoRest({ ...incrementInfoRest, id: data.id });
            if (fileArr.length) {
                uploadFiles({
                    fileInfo: fileArr,
                    id: data.id,
                    k,
                    remark,
                });
            } else {
                saveSubmitChange(k, data.id);
            }
        } else {
            message.error(msg);
            setSpinning(false);
        }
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
            addValueApplyDetail?.(id);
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
        k === 'submit' &&
            removeTabKeys(page === 'data' ? pageDetailDataMap[module][subActiveKey!] : pageDetailMap[module][page]);
    };

    return (
        <Fragment>
            <BaseButton
                type={'cancel'}
                icon="icon-zengzhishenhe"
                style={{ marginRight: 16 }}
                onClick={() => addValueApplySave('save')}
            >
                保存
            </BaseButton>
            <BaseButton
                type="cancel"
                icon="icon-tijaio"
                onClick={() => {
                    form.validateFields().then(() => {
                        setOpen(true);
                    });
                }}
            >
                提交
            </BaseButton>
            <RemarkModal open={open} setOpen={setOpen} list={(remark) => addValueApplySave('submit', remark)} />
        </Fragment>
    );
};

const Index = ({
    form,
    page,
    module = 'business',
    activeKey,
    subActiveKey,
    saleManInfo,
    incrementInfoRest,
    snapshotInfo,
    setSpinning,
    setIncrementInfoRest,
    addValueApplyDetail,
    list,
}: IProps) => {
    console.log(module);
    if (page !== 'data' && activeKey === '0') return;
    return page === 'review' || page === 'changeReview' ? (
        <ReviewButton
            page={page}
            activeKey={activeKey}
            selectedRowKeys={[incrementInfoRest.id]}
            list={list!}
            removeChange={() => {
                tabsStore.removeTabKeys(pageDetailMap[module][page]);
            }}
        />
    ) : (
        <ApplyButton
            form={form}
            page={page}
            module={module}
            saleManInfo={saleManInfo}
            activeKey={activeKey}
            subActiveKey={subActiveKey}
            incrementInfoRest={incrementInfoRest}
            snapshotInfo={snapshotInfo}
            setSpinning={setSpinning}
            setIncrementInfoRest={setIncrementInfoRest}
            addValueApplyDetail={addValueApplyDetail}
            list={list}
        />
    );
};
export default Index;
