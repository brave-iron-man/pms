import React, { Fragment, useEffect, useState } from 'react';
import { FormInstance, message } from 'antd';
import { BaseButton } from '@/uiComponents';
import ButtonRemarkModal from '@/components/buttonRemarkModal';
import RemarkModal from '../remarkModal';
import request, { apiMap } from '@/server';
import { tabsStore } from '@/stores';
import { getItem, getPermission } from '@/utils/tools';

const typeMap: Record<string, string> = {
    create: 'badDebtApplyDetail',
    apply: 'badDebtApplyDetail',
    review: 'badDebtReviewDetail',
};

interface Apply {
    type: string;
    disabled: boolean;
    id?: string;
    list?: () => void;
    form: FormInstance;
    contractData: ObjType[];
    invoiceData: ObjType[];
    setSpinning: (value: boolean) => void;
}

const deleteWithdrawApis: Record<string, string> = {
    delete: apiMap.badDebtApplyListDelete,
    withdraw: apiMap.badDebtApplyListWithdraw,
};

const ApplyButton = ({ type, disabled, id, list, form, setSpinning, contractData, invoiceData }: Apply) => {
    const { removeTabKeys } = tabsStore;
    const [applyId, setApplyId] = useState(id);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        setApplyId(id);
    }, [id]);
    // 多文件上传
    const uploadFiles = async ({ k, id, remark, formValues }: Record<string, any>) => {
        const { fileInfo, ...rest } = formValues;
        if (!fileInfo.length) {
            saveSubmitCommon({ k, remark, rest });
        } else {
            const formData = new FormData();
            formData.append('id', id);
            fileInfo.forEach((item: File) => {
                formData.append('files', item);
            });
            const { status, msg } = await request.post(apiMap.uploadFiles + 'pms.receivable.baddebt', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });

            if (status.value === 200) {
                saveSubmitCommon({ k, remark, rest });
            } else {
                message.error(msg);
                setSpinning(false);
            }
        }
    };

    // 保存接口
    const save = async (k: string, remark?: string) => {
        setSpinning(true);
        const formValues = form.getFieldsValue();
        const { fileInfo, ...rest } = formValues;
        const user = await getItem('userStore');
        const { data, status, msg } = await request.post(apiMap.badDebtApplySave, {
            datas: {
                p_baddebt: {
                    id: applyId,
                    ...rest,
                    sale_id: user?.userInfo?.id,
                },
                p_baddebt_contract: contractData,
                p_baddebt_invoice: invoiceData,
            },
        });
        if (status.value === 200) {
            setApplyId(data.id);
            uploadFiles({
                k,
                remark,
                formValues,
                id: data.id,
            });
        } else {
            message.error(msg);
            setSpinning(false);
        }
    };

    // 提交接口
    const submit = async ({ id, remark, rest }: ObjType) => {
        const user = await getItem('userStore');
        const { status, msg } = await request.post(apiMap.badDebtApplySubmit, {
            datas: {
                remark,
                p_baddebt: {
                    id,
                    ...rest,
                    sale_id: user?.userInfo?.id,
                },
                p_baddebt_contract: contractData,
                p_baddebt_invoice: invoiceData,
            },
        });
        if (status.value === 200) {
            list?.();
            removeTabKeys(typeMap[type]);
        } else {
            message.error(msg);
        }
        setSpinning(false);
    };

    const saveSubmitCommon = ({ k, remark, rest }: ObjType) => {
        if (k === 'save') {
            list?.();
            setSpinning(false);
            // removeTabKeys(typeMap[type]);
        } else {
            submit({ id, remark, rest });
        }
    };

    // 删除、撤回
    const deleteWithdraw = (k: string) => {
        return async (remark?: string) => {
            const { status, msg } = await request.post(deleteWithdrawApis[k], {
                ids: [id],
                datas: {
                    remark,
                },
            });
            if (status === 200) {
                list?.();
            } else {
                message.error(msg);
            }
        };
    };

    return disabled ? (
        <ButtonRemarkModal
            text="撤回"
            type="primary"
            icon="icon-bad_debt_back"
            title="icon-bad_debt_back"
            list={deleteWithdraw('withdraw')}
        />
    ) : (
        <Fragment>
            <BaseButton type="success" icon="icon-save" style={{ marginRight: 16 }} onClick={() => save('save')}>
                保存
            </BaseButton>
            <BaseButton
                type="cancel"
                icon="icon-bad_debt_submit"
                onClick={() =>
                    form.validateFields().then(() => {
                        setOpen(true);
                    })
                }
            >
                提交
            </BaseButton>
            {type !== 'create' && (
                <ButtonRemarkModal
                    text="删除"
                    type="danger"
                    icon="icon-bad_debt_del"
                    title="确定要删除此单据"
                    buttonStyle={{ marginRight: 0, marginLeft: 16 }}
                    list={deleteWithdraw('delete')}
                />
            )}
            <RemarkModal
                open={open}
                setOpen={setOpen}
                title="确定要把单据提交到下一个页面"
                list={(remark?: string) => save('submit', remark)}
            />
        </Fragment>
    );
};

const ReviewButton = ({ type, disabled, id, list, form, setSpinning, contractData, invoiceData }: Apply) => {
    const { removeTabKeys } = tabsStore;
    const [open, setOpen] = useState<boolean>(false);
    const [formValues, setFormValues] = useState<ObjType>({});
    // 多文件上传
    const uploadFiles = async (remark?: string) => {
        setSpinning(true);
        const { fileInfo, ...rest } = formValues;
        if (!fileInfo.length) {
            badDebtAuditDetail(remark, rest);
        } else {
            const formData = new FormData();
            formData.append('id', id!);
            fileInfo.forEach((item: File) => {
                formData.append('files', item);
            });
            const { status, msg } = await request.post(apiMap.uploadFiles + 'pms.receivable.baddebt', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });

            if (status.value === 200) {
                badDebtAuditDetail(remark, rest);
            } else {
                message.error(msg);
            }
        }
    };
    // 审核、退回
    const badDebtAuditDetail = async (remark?: string, formData?: Record<string, any>) => {
        let obj: ObjType = {};
        if (formData) {
            obj = {
                p_baddebt_contract: contractData,
                p_baddebt_invoice: invoiceData,
            };
        }
        const { status, msg } = await request.post(apiMap.badDebtAuditDetail, {
            datas: {
                ...obj,
                remark,
                tab_status: formData ? 0 : -1, // 通过或驳回：0，通过；-1，驳回
                p_baddebt: {
                    id,
                },
            },
        });
        if (status.value === 200) {
            list?.();
            removeTabKeys(typeMap[type]);
        } else {
            message.error(msg);
        }
        setSpinning(false);
    };

    const reviewChange = () => {
        form.validateFields().then((value) => {
            setFormValues(value);
            setOpen(true);
        });
    };
    return (
        !disabled && (
            <Fragment>
                {getPermission('pms_business_receivable_bad_debt_audit_approve') && (
                    <BaseButton
                        type="cancel"
                        onClick={reviewChange}
                        icon="icon-bad_debt_submit"
                        style={{ marginRight: 16 }}
                    >
                        审核通过
                    </BaseButton>
                )}
                {getPermission('pms_business_receivable_bad_debt_audit_reject') && (
                    <ButtonRemarkModal
                        text="退回"
                        type="danger"
                        icon="icon-back1-copy"
                        title="确定要把订单退回到上一个页面"
                        buttonStyle={{ marginRight: 0 }}
                        list={badDebtAuditDetail}
                    />
                )}
                <RemarkModal open={open} setOpen={setOpen} list={uploadFiles} />
            </Fragment>
        )
    );
};

const Index = (props: Apply) => {
    return props.type === 'review' ? <ReviewButton {...props} /> : <ApplyButton {...props} />;
};
export default Index;
