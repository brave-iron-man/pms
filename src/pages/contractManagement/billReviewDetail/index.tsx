import React, { useState, useEffect } from 'react';
import DetailHeader from '@/components/detailHeader';
import SubTitle from '@/components/subTitle';
import WorkflowPreview from '@/components/workflowPreview';
import BasicForm from './basicForm';
import ContractList from './contractList';
import { Form } from 'antd';
import InvoiceVerification from './invoiceVerification';
import ProposList from './proposList';
import request, { apiMap } from '@/server';
import { observer } from 'mobx-react-lite';
import SubmitButtonModal from './submitButtonModal';
import { contractManageStore } from '@/stores';
import { toJS } from 'mobx';
import { getPermission } from '@/utils/tools';

export interface ListDataType {
    invoiceInfo: ObjType[];
    contractInfo: ObjType[];
    proposalTaskInfo: ObjType[];
}

const Index = () => {
    const { billReviewDetail } = contractManageStore;
    const [formData, setFormData] = useState<ObjType>({});
    const [form] = Form.useForm();

    console.log(billReviewDetail);

    const [resultList, setResultList] = useState<ListDataType>({
        invoiceInfo: [],
        contractInfo: [],
        proposalTaskInfo: [],
    });

    const previewBill = async () => {
        try {
            const { status, data } = await request.post(apiMap.getStatementDetail, {
                ids: toJS(billReviewDetail).ids,
            });
            if (status.value === 200) {
                const { baseInfo, ...rest } = data;
                setResultList(rest);
                setFormData(baseInfo);
            }
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        previewBill();
    }, [billReviewDetail]);

    return (
        <div className="detail-container">
            <WorkflowPreview business_id={billReviewDetail.ids?.[0]} workflow_id={billReviewDetail?.workflow_node!} />
            <DetailHeader text="对账单审核详情">
                {getPermission('pms_business_contract_audit_reject') && billReviewDetail.type === 'edit' && (
                    <SubmitButtonModal type={'back'} resultList={resultList} />
                )}
                {getPermission('pms_business_contract_audit_approve') && billReviewDetail.type === 'edit' && (
                    <SubmitButtonModal type={'pass'} form={form} resultList={resultList} />
                )}
            </DetailHeader>
            <SubTitle title={'基本信息'} />
            <BasicForm form={form} formData={formData} />
            <SubTitle title={'合同列表'} />
            <ContractList resultList={resultList} setResultList={setResultList} />
            <SubTitle title={'发票核销列表'} />
            <InvoiceVerification resultList={resultList} setResultList={setResultList} />
            <SubTitle title={'合同开题列表'} />
            <ProposList resultList={resultList} setResultList={setResultList} />
        </div>
    );
};

export default observer(Index);
