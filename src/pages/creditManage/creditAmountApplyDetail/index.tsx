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
import BaseModalButton from '@/components/baseModalButton';
import { getItem } from '@/utils/tools';

const CREDIT_DETAIL_NAME = {
    0: '开题信用金额明细',
    1: '分析结果释放信用金额',
    2: '原始数据释放信用金额',
};

interface Props {
    page?: string;
}
const Index = ({ page = 'creditAmountApplyDetail' }: Props) => {
    const [form] = Form.useForm();
    const { credit_type, ids, type, node, subNode, tab, workflow_node, list } =
        page === 'creditAmountApplyDetail'
            ? creditManageStore.creditAmountApplyDetail
            : saleCreditManageStore.saleCreditAmountApplyDetail;
    const [selectedSale, setSelectedSale] = useState<ObjType>({
        dept_id: '',
        id: '',
        user_name: '',
    });
    const [selectedOrder, setSelectedOrder] = useState<ObjType>({
        id: '',
        code: '',
        field: credit_type === 0 ? 'sampleorder_id' : 'proposaltask_id',
    });
    const [contractId, setContractId] = useState<string>('');
    const [targetId, setTargetId] = useState<string>(ids[0] || '');
    const [detailValues, setDetailValues] = useState<ObjType>({
        baseInfo: {},
        contractInfo: {},
        creditInfo: {},
    });

    const getDetailData = async (ids: string[]) => {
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
                    fileInfo: data.fileInfo,
                    apply_user_id: data.baseInfo.apply_user_id,
                    verif_date: dayjs(data.baseInfo.verif_date),
                });
                setSelectedSale({
                    // ...selectedSale,
                    dept_id: data.baseInfo.depart_id,
                    id: data.baseInfo.apply_user_id,
                    user_name: data.baseInfo.apply_user,
                });
            } else {
                message.error(msg);
            }
        } catch (err) {
            console.log(err);
        }
    };

    const resetAllData = useCallback(() => {
        let formObj = {};
        let saleObj = {};
        const { userInfo = {}, deptList = [] } = getItem('userStore');
        // 当遇到多个部门时取第一个值，产品要求的
        if (page === 'saleCreditAmountApplyDetail') {
            formObj = {
                ...form.getFieldsValue(),
                depart: deptList[0].name_cn,
                // depart: deptList.length > 1 ? '' : deptList[0].name_cn,
                apply_user_id: userInfo.id,
            };
            saleObj = {
                id: userInfo.id,
                dept_id: deptList[0].id,
                // dept_id: deptList.length > 1 ? '' : deptList[0].id,
                user_name: userInfo.name_cn,
            };
        }
        form.resetFields();
        form.setFieldsValue(formObj);
        setSelectedSale(saleObj);

        setSelectedOrder({
            id: '',
            code: '',
            field: credit_type === 0 ? 'sampleorder_id' : 'proposaltask_id',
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
            getDetailData(ids);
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
                {tab === 1 && (
                    <SubmitButtonModal
                        type={'save'}
                        form={form}
                        node={'apply'}
                        list={list}
                        selectedOrder={selectedOrder}
                        selectedSale={selectedSale}
                        baseInfo={detailValues.baseInfo}
                        getDetailData={getDetailData}
                        credit_type={credit_type}
                        contractId={contractId}
                        targetId={targetId}
                        setTargetId={setTargetId}
                    />
                )}
                {tab === 1 && (
                    <SubmitButtonModal
                        type={'submit'}
                        form={form}
                        node={'apply'}
                        list={list}
                        selectedOrder={selectedOrder}
                        selectedSale={selectedSale}
                        baseInfo={detailValues.baseInfo}
                        getDetailData={getDetailData}
                        credit_type={credit_type}
                        contractId={contractId}
                        targetId={targetId}
                        setTargetId={setTargetId}
                    />
                )}
                {tab === 2 && (
                    <BaseModalButton
                        refreshList={list}
                        buttonType={'cancel'}
                        buttonName={'撤回'}
                        buttonIcon={'icon-statement_submit'}
                        modalTitleIcon={'icon-statement_submit'}
                        modalTitle={'撤回操作'}
                        modalText={'确定要把单据撤回吗？'}
                        requestUrl={apiMap.creditRetract}
                        otherParams={{ node: 'apply' }}
                        is_remark={true}
                        inputField={'remark'}
                        selectedKeys={ids}
                        operateText={'撤回'}
                    />
                )}
            </DetailHeader>
            <SubTitle title={'申请内容'} />
            <ApplyForm
                form={form}
                type={type}
                page={page}
                credit_type={credit_type}
                targetId={targetId}
                contractId={contractId}
                selectedOrder={selectedOrder}
                setSelectedOrder={setSelectedOrder}
                fileInfo={detailValues.fileInfo}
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
