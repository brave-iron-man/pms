import React, { useEffect, useState } from 'react';
import DetailHeader from '@/components/detailHeader';
import { BaseButton } from '@/uiComponents';
import WorkflowPreview from '@/components/workflowPreview';
import ButtonRemarkModal from '@/components/buttonRemarkModal';
import { Form, message } from 'antd';
import DetailForm from './detailForm';
import SubTitle from '@/components/subTitle';
import request, { apiMap } from '@/server';
import { writeOffManageStore, saleWriteOffManageStore } from '@/stores';
import dayjs from 'dayjs';
import { getPermission } from '@/utils/tools';
import { observer } from 'mobx-react-lite';

interface IProps {
    page?: string;
}
const Index: React.FC<IProps> = ({ page = 'reverseWriteOffReviewDetail' }) => {
    const { ids, workflow_node, removeChange, list } =
        page === 'reverseWriteOffReviewDetail'
            ? writeOffManageStore.reverseWriteOffReviewDetail
            : saleWriteOffManageStore.saleReverseWriteOffReviewDetail;
    const [form] = Form.useForm();

    const detailData = async () => {
        try {
            const { data } = await request.get(apiMap.getWriteOffDetail + ids[0]);
            const values = data.result[0];
            if (values) {
                form.setFieldsValue({
                    application_code: values.p_cancelverification.application_code,
                    sale_name: values.p_cancelverification.sale_name,
                    dept_name: values.p_cancelverification.dept_name,
                    verification_no: values.p_cancelverification.verification_no,
                    cancel_contract_code: values.p_cancelverification.cancel_contract_code,
                    cancel_customer_name: values.p_cancelverification.cancel_customer_name,
                    cancel_contact_name: values.p_cancelverification.cancel_contact_name,
                    cancel_invoice_no: values.p_cancelverification.cancel_invoice_no,
                    cancel_receipt_no: values.p_cancelverification.cancel_receipt_no,
                    cancel_amount: values.p_cancelverification.cancel_amount,
                    verification_date: dayjs(values.p_cancelverification.verification_date),
                    is_redo: values.p_cancelverification.is_redo,
                    redo_customer_name: values.p_cancelverification.redo_customer_name,
                    redo_invoice_no: values.p_cancelverification.redo_invoice_no,
                    redo_amount: values.p_cancelverification.redo_amount,
                    redo_contract_code: values.p_cancelverification.redo_contract_code,
                    reason: values.p_cancelverification.reason,
                    redo_contact_name: values.p_cancelverification.redo_contact_name,
                    operate_user_name: values.pl_operaterecord.operate_user_name,
                    remark: values.p_cancelverification.remark,
                    operate_time: values.pl_operaterecord.operate_time,
                });
            }
        } catch (error) {
            console.log(error);
        }
    };

    const approve = async (remark?: string) => {
        try {
            const values = await form.validateFields();
            console.log(values);
            const { status, msg } = await request.post(apiMap.writeOffReview, {
                ids,
                datas: {
                    tab_status: 0,
                    remark,
                },
            });
            if (status.value === 200) {
                message.success('审核成功！');
                list?.();
                removeChange?.();
            } else {
                message.error('审核失败:' + msg);
            }
        } catch (error) {
            console.log(error);
        }
    };

    const backData = async (remark?: string) => {
        try {
            const { status, msg } = await request.post(apiMap.unsubmit, {
                ids,
                datas: {
                    remark,
                },
            });
            if (status.value === 200) {
                message.success('退回成功');
                list?.();
                removeChange?.();
            } else {
                message.error('退回失败:' + msg);
            }
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        detailData();
    }, [ids]);

    return (
        <div className="detail-container">
            <WorkflowPreview business_id={ids?.[0]} workflow_id={workflow_node!} />
            <DetailHeader text="反核销审核详情">
                {getPermission('pms_business_verification_reverse_audit_approve') && (
                    <ButtonRemarkModal
                        text="审核通过"
                        type="primary"
                        icon="icon-approve"
                        titleIcon="icon-approve1"
                        title="确定要审核通过"
                        selectedRowKeys={ids}
                        list={approve}
                    />
                    // <BaseButton type="primary" icon={'icon-approve'} onClick={approve} style={{ marginRight: '10px' }}>
                    //     审核通过
                    // </BaseButton>
                )}
                {getPermission('pms_business_verification_reverse_audit_reject') && (
                    <ButtonRemarkModal
                        text="退回"
                        type="danger"
                        icon="icon-del1"
                        title="确定要退回"
                        selectedRowKeys={ids}
                        list={backData}
                    />
                    // <BaseButton type="danger" icon={'icon-del1'} onClick={backData}>
                    //     退回
                    // </BaseButton>
                )}
            </DetailHeader>
            <SubTitle title={'详情信息'} />
            <DetailForm form={form} />
        </div>
    );
};

export default observer(Index);
