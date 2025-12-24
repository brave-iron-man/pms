import React, { Fragment, useState, useEffect } from 'react';
import { message, FormInstance } from 'antd';
import { BaseButton } from '@/uiComponents';
import ButtonRemarkModal from '@/components/buttonRemarkModal';
import SubmitModal from './../submitModal';
import request, { apiMap } from '@/server';
import { tabsStore } from '@/stores';
import { getPermission, getItem } from '@/utils/tools';

const typeMap: ObjType = {
    business: {
        receipt: 'receiptDataDetail',
        create: 'advanceClaimApplyDetail',
        apply: 'advanceClaimApplyDetail',
        review: 'advanceClaimReviewDetail',
    },
    sale: {
        receipt: 'saleReceiptDataDetail',
        create: 'saleAdvanceClaimApplyDetail',
        apply: 'saleAdvanceClaimApplyDetail',
        review: 'saleAdvanceClaimReviewDetail',
    },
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
    module: string;
    form: FormInstance;
    type: string; // receipt-收款创建、create-创建、apply-申请、review-审核
    name_cn?: string; // 收款单位
    part_b_company?: string; // 付款单位
    payment_date?: string; // 付款日期
    receipt_amount?: number; // 收款金额
    un_verification_amount?: number; // 未核销金额
    receipt_no?: React.Key; // 未核销金额
    id?: string; // 申请单id
    activeKey?: string;
    list?: () => void;
    setSpinning: (value: boolean) => void;
    saleManInfo: ObjType; // 销售信息
    getAdvanceApplyDetail: (id: string) => void;
};
const ApplyButton = ({
    module,
    type,
    activeKey,
    id,
    list,
    setSpinning,
    form,
    saleManInfo,
    getAdvanceApplyDetail,
}: Appy) => {
    const { removeTabKeys } = tabsStore;
    const [open, setOpen] = useState(false);
    const [applyId, setApplyId] = useState(id);

    useEffect(() => {
        setApplyId(id);
    }, [id]);

    // 多文件上传
    const uploadFiles = async ({ k, id, remark, fileInfo }: Record<string, any>) => {
        const files = fileInfo.filter((item: ObjType) => !item.down_url);
        if (!files.length) {
            saveSubmitCommon({ k, remark, id });
        } else {
            const formData = new FormData();
            formData.append('id', id);
            files.forEach((item: File) => {
                formData.append('files', item);
            });
            const { status, msg } = await request.post(apiMap.uploadFiles + 'pms.advances.apply', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });

            if (status.value === 200) {
                saveSubmitCommon({ k, remark, id });
            } else {
                message.error(msg);
                setSpinning(false);
            }
        }
    };

    // 保存接口
    const save = async (k: string, remark?: string) => {
        // if (module === 'sale') {
        //     // 销售多个部门时阻断
        //     const { deptList = [] } = getItem('userStore');
        //     if (deptList.length > 1) {
        //         message.warning('申请人存在多个部门！');
        //         return;
        //     }
        // }
        setSpinning(true);
        const { fileInfo = [], ...rest } = form.getFieldsValue();
        const fileArr = fileInfo.filter((item: any) => item instanceof File);
        const make_advances_amount =
            typeof rest.make_advances_amount === 'string'
                ? Number(rest.make_advances_amount.replace(/,/g, ''))
                : rest.make_advances_amount;
        const receipt_amount =
            typeof rest.receipt_amount === 'string'
                ? Number(rest.receipt_amount.replace(/,/g, ''))
                : rest.receipt_amount;
        const un_verification_amount =
            typeof rest.un_verification_amount === 'string'
                ? Number(rest.un_verification_amount.replace(/,/g, ''))
                : rest.un_verification_amount;
        // 使用从 props 传递的销售信息
        const { data, status, msg } = await request.post(apis.save, {
            advances: {
                id: applyId,
                flow_no: rest.flow_no,
                receipt_no: rest.receipt_no,
                contract_code: rest.contract_code,
                invoice_no: rest.invoice_no,
                task_code: rest.task_code,
                sale_man_id: rest.sale_man_id,
                sale_dept: rest.sale_dept,
                sale_man: saleManInfo.user_name,
                sale_dept_id: saleManInfo.dept_id,
                reason: rest.reason,
                make_advances_amount,
            },
            snapshotInfo: {
                receiptInfo: {
                    name_cn: rest.name_cn,
                    part_b_company: rest.part_b_company,
                    payment_date: rest.payment_date,
                    remark: rest.remark,
                    un_verification_amount,
                    receipt_amount,
                },
                contractInfo: {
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
                fileInfo: fileArr,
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
            removeTabKeys(typeMap[module][type]);
            message.success('提交成功！');
        } else {
            message.error(msg);
        }
        setSpinning(false);
    };

    const saveSubmitCommon = ({ k, remark, id }: ObjType) => {
        if (k === 'save') {
            list?.();
            setSpinning(false);
            getAdvanceApplyDetail(id);
            // removeTabKeys(typeMap[module][type]);
            message.success('保存成功！');
        } else {
            submit({ id, remark });
        }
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
            if (status.value === 200) {
                list?.();
                removeTabKeys(typeMap[module][type]);
            } else {
                message.error(msg);
            }
        };
    };

    return activeKey === '0' ? (
        <ButtonRemarkModal
            text="撤回"
            type="cancel"
            icon="icon-audit_back"
            title="确定要把已提交的单据撤回"
            list={deleteRetract('retract')}
        />
    ) : (
        <Fragment>
            <BaseButton type="success" icon="icon-save" style={{ marginRight: 16 }} onClick={() => save('save')}>
                保存
            </BaseButton>
            <BaseButton
                type="cancel"
                icon="icon-audit_submit"
                onClick={() =>
                    form.validateFields().then(() => {
                        setOpen(true);
                    })
                }
            >
                提交
            </BaseButton>
            {type === 'apply' && (
                <ButtonRemarkModal
                    text="删除"
                    type="danger"
                    icon="icon-audit_del"
                    title="确定要删除此单据"
                    buttonStyle={{ marginRight: 0, marginLeft: 16 }}
                    list={deleteRetract('delete')}
                />
            )}
            <SubmitModal open={open} setOpen={setOpen} list={(remark?: string) => save('submit', remark)} />
        </Fragment>
    );
};

const ReviewButton = ({ module, list, id, activeKey, type }: Appy) => {
    const { removeTabKeys } = tabsStore;
    // 审核通过、退回
    const checkBack = (k: string) => {
        return async (remark?: string) => {
            const { status, msg } = await request.post(apis[k], {
                ids: [id],
                remark,
            });

            if (status.value === 200) {
                list?.();
                removeTabKeys(typeMap[module][type]);
            } else {
                message.error(msg);
            }
        };
    };
    return (
        activeKey === '-1' && (
            <Fragment>
                {getPermission('pms_business_advance_claim_audit_approve') && (
                    <ButtonRemarkModal
                        text="审核通过"
                        type="cancel"
                        icon="icon-audit_submit"
                        title="确定要把订单通过审核"
                        selectedRowKeys={[id!]}
                        list={checkBack('check')}
                    />
                )}
                {getPermission('pms_business_advance_claim_audit_reject') && (
                    <ButtonRemarkModal
                        text="退回"
                        type="danger"
                        icon="icon-back1-copy"
                        title="确定要把订单退回到上一个页面"
                        list={checkBack('back')}
                        selectedRowKeys={[id!]}
                        buttonStyle={{ marginRight: 0 }}
                    />
                )}
            </Fragment>
        )
    );
};

const Index = (props: Appy) => {
    return props.type === 'review' ? <ReviewButton {...props} /> : <ApplyButton {...props} />;
};
export default Index;
