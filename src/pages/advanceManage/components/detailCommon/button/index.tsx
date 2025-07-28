import React, { Fragment, useState, useEffect } from 'react';
import { message, FormInstance } from 'antd';
import { BaseButton } from '@/uiComponents';
import ButtonRemarkModal from '@/components/buttonRemarkModal';
import SubmitModal from './../submitModal';
import request, { apiMap } from '@/server';
import { tabsStore } from '@/stores';

const typeMap: Record<string, string> = {
    receipt: 'receiptDataDetail',
    create: 'advanceClaimApplyDetail',
    apply: 'advanceClaimApplyDetail',
    review: 'advanceClaimReviewDetail',
};

const apis: Record<string, string> = {
    save: apiMap.getAdvanceApplySave,
    submit: apiMap.getAdvanceApplySubmit,
    delete: apiMap.getAdvanceApplyDelete,
    retract: apiMap.getAdvanceApplyRetract,
    check: apiMap.getAdvanceApplyCheck,
    back: apiMap.getAdvanceApplyBack,
};

type Appy = {
    form: FormInstance;
    type: string; // receipt-收款创建、create-创建、apply-申请、review-审核
    name_cn?: string; // 收款单位
    part_b_company?: string; // 付款单位
    payment_date?: string; // 付款日期
    receipt_amount?: string; // 收款金额
    un_verification_amount?: string; // 未核销金额
    receipt_no?: React.Key; // 未核销金额
    id?: string; // 申请单id
    disabled?: boolean;
    list?: () => void;
    setSpinning: (value: boolean) => void;
};
const ApplyButton = ({ type, disabled, id, list, setSpinning, form }: Appy) => {
    const { removeTabKeys } = tabsStore;
    const [open, setOpen] = useState(false);
    const [applyId, setApplyId] = useState(id);
    const [formValues, setFormValues] = useState<ObjType>({});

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
            const { status, msg } = await request.post(apiMap.uploadFiles + 'pms.advancec.apply', formData, {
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
    const save = async ({ k, remark, formValues }: ObjType) => {
        setSpinning(true);
        const { fileInfo, ...rest } = formValues;
        const { data, status, msg } = await request.post(apis.save, {
            advances: {
                id: applyId,
                flow_no: rest.flow_no,
                receipt_no: rest.receipt_no,
                contract_code: rest.contract_code,
                invoice_no: rest.invoice_no,
                task_code: rest.task_code,
                sale_man: rest.sale_man,
                make_advances_amount: rest.make_advances_amount,
                reason: rest.reason,
            },
            snapshotInfo: {
                receiptInfo: {
                    // receipt_no: rest.receipt_no,
                    name_cn: rest.name_cn,
                    part_b_company: rest.part_b_company,
                    payment_date: rest.payment_date,
                    receipt_amount: rest.receipt_amount,
                    un_verification_amount: rest.un_verification_amount,
                    remark: rest.remark,
                },
                contractInfo: {
                    // contract_code: rest.contract_code,
                    customer_name: rest.customer_name,
                    contact: rest.contact,
                },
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
    const submit = async ({ id, remark }: ObjType) => {
        const { status, msg } = await request.post(apis.submit, {
            ids: [id],
            remark,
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
            removeTabKeys(typeMap[type]);
        } else {
            submit({ id, remark });
        }
    };

    // 保存、提交
    const saveSubmitOnChange = (k: string) => {
        return () => {
            form.validateFields().then((value: ObjType) => {
                setFormValues(value);
                if (k === 'save') {
                    save({ k, formValues: value });
                } else {
                    setOpen(true);
                }
            });
        };
    };

    // 删除、撤回
    const deleteRetract = (k: string) => {
        return async (remark?: string) => {
            const { status, msg } = await request.post(apis[k], {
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
            type="cancel"
            icon="icon-audit_back"
            title="确定要把已提交的单据撤回"
            list={deleteRetract('retract')}
        />
    ) : (
        <Fragment>
            <BaseButton
                type="success"
                icon="icon-save"
                style={{ marginRight: 16 }}
                onClick={saveSubmitOnChange('save')}
            >
                保存
            </BaseButton>
            <BaseButton type="cancel" icon="icon-audit_submit" onClick={saveSubmitOnChange('submit')}>
                提交
            </BaseButton>
            {type !== 'create' && (
                <ButtonRemarkModal
                    text="删除"
                    type="danger"
                    icon="icon-audit_del"
                    title="确定要删除此单据"
                    buttonStyle={{ marginRight: 0, marginLeft: 16 }}
                    list={deleteRetract('delete')}
                />
            )}
            <SubmitModal
                open={open}
                setOpen={setOpen}
                list={(remark?: string) => save({ k: 'submit', remark, formValues })}
            />
        </Fragment>
    );
};

const ReviewButton = ({ list, id, disabled }: Appy) => {
    // 审核通过、退回
    const checkBack = (k: string) => {
        return async (remark?: string) => {
            const { status, msg } = await request.post(apis[k], {
                ids: [id],
                remark,
            });

            if (status.value === 200) {
                list?.();
            } else {
                message.error(msg);
            }
        };
    };
    return (
        !disabled && (
            <Fragment>
                <ButtonRemarkModal
                    text="审核通过"
                    type="cancel"
                    icon="icon-audit_submit"
                    title="确定要把订单通过审核"
                    list={checkBack('check')}
                />
                <ButtonRemarkModal
                    text="退回"
                    type="danger"
                    icon="icon-back1-copy"
                    title="确定要把订单退回到上一个页面"
                    list={checkBack('back')}
                    buttonStyle={{ marginRight: 0 }}
                />
            </Fragment>
        )
    );
};

const Index = (props: Appy) => {
    return props.type === 'review' ? <ReviewButton {...props} /> : <ApplyButton {...props} />;
};
export default Index;
