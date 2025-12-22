import React, { useCallback, useEffect, useState } from 'react';
import { Form, message } from 'antd';
import DetailHeader from '@/components/detailHeader';
import SubTitle from '@/components/subTitle';
import WorkflowPreview from '@/components/workflowPreview';
import ApplyForm from './applyForm';
import ContractList from './contractList';
import PContractList from './pcontractList';
import AmountDetailTable from './amountDetailTable';
import { creditManageStore, saleCreditManageStore } from '@/stores';
import request, { apiMap } from '@/server';
import dayjs from 'dayjs';
import SubmitButtonModal from './submitButtonModal';
import { observer } from 'mobx-react-lite';
import { getPermission } from '@/utils/tools';

const CREDIT_DETAIL_NAME = {
    0: '开题信用金额申请明细',
    1: '分析结果释放信用金额明细',
    2: '原始数据释放信用明细',
};

interface Props {
    page?: string;
}
const Index = ({ page = 'creditAmountReviewDetail' }: Props) => {
    const [form] = Form.useForm();
    const { type, credit_type, ids, node, subNode, workflow_node, removeChange, list } =
        page === 'creditAmountReviewDetail'
            ? creditManageStore.creditAmountReviewDetail
            : saleCreditManageStore.saleCreditAmountReviewDetail;
    const [selectedSale, setSelectedSale] = useState<ObjType>({
        dept_id: '',
        id: '',
    });
    const [selectedOrder, setSelectedOrder] = useState<ObjType>({
        id: '',
        code: '',
        field: credit_type === 1 ? 'proposaltask_id' : 'sampleorder_id',
    });
    const [contractId, setContractId] = useState<string>('');
    const [detailValues, setDetailValues] = useState<ObjType>({
        baseInfo: {},
        contractInfo: {},
        creditInfo: {},
    });

    const getDetailData = async () => {
        try {
            const { data, msg, status } = await request.post(apiMap.getTaskDetailInfo, {
                ids: ids,
                datas: {
                    node: node,
                    subNode: subNode,
                },
            });
            if (status.value === 200) {
                setDetailValues(data);
                form.setFieldsValue({
                    ...data.baseInfo,
                    verif_date: dayjs(data.baseInfo.verif_date),
                });
                setSelectedSale({ ...selectedSale, id: data.baseInfo.apply_user_id });
            } else {
                message.error(msg);
            }
        } catch (err) {
            console.log(err);
        }
    };

    const resetAllData = useCallback(() => {
        form.resetFields();

        setSelectedSale({
            dept_id: '',
            id: '',
        });

        setSelectedOrder({
            id: '',
            code: '',
            field: credit_type === 1 ? 'proposaltask_id' : 'sampleorder_id',
        });

        setContractId('');

        setDetailValues({
            baseInfo: {},
            contractInfo: {},
            creditInfo: {},
        });
    }, [credit_type, form]);

    useEffect(() => {
        if (ids.length) {
            getDetailData();
        }
    }, [ids]);

    useEffect(() => {
        if (type === 'add') {
            resetAllData();
        }
    }, [type]);

    return (
        <div className="detail-container">
            <WorkflowPreview business_id={ids[0]} workflow_id={workflow_node!} />
            <DetailHeader text={CREDIT_DETAIL_NAME[credit_type]}>
                {getPermission('pms_business_credit_audit_approve') && (
                    <SubmitButtonModal
                        removeChange={removeChange}
                        list={list}
                        type={'approved'}
                        form={form}
                        node={'approval'}
                        selectedOrder={selectedOrder}
                        selectedSale={selectedSale}
                        baseInfo={detailValues.baseInfo}
                        credit_type={credit_type}
                        contractId={contractId}
                        id={ids[0]}
                    />
                )}
                {getPermission('pms_business_credit_audit_reject') && (
                    <SubmitButtonModal
                        removeChange={removeChange}
                        list={list}
                        type={'back'}
                        form={form}
                        node={'approval'}
                        selectedOrder={selectedOrder}
                        selectedSale={selectedSale}
                        baseInfo={detailValues.baseInfo}
                        credit_type={credit_type}
                        contractId={contractId}
                        id={ids[0]}
                    />
                )}
            </DetailHeader>
            <SubTitle title={'申请内容'} />
            <ApplyForm
                form={form}
                type={type}
                credit_type={credit_type}
                setSelectedOrder={setSelectedOrder}
                baseInfo={detailValues.baseInfo}
                selectedSale={selectedSale}
                setSelectedSale={setSelectedSale}
            />
            <SubTitle title={'合同列表'} />
            {credit_type === 0 && (
                <ContractList
                    contractInfo={detailValues.contractInfo}
                    storageCode={selectedOrder.code}
                    setContractId={setContractId}
                />
            )}
            {credit_type !== 0 && (
                <PContractList
                    contractInfo={detailValues.contractInfo}
                    code={selectedOrder.code}
                    setContractId={setContractId}
                />
            )}
            <SubTitle title={CREDIT_DETAIL_NAME[credit_type]} />
            <AmountDetailTable creditInfo={detailValues.creditInfo} type={credit_type} />
        </div>
    );
};

export default observer(Index);
