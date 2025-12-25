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
import { getPermission, getItem } from '@/utils/tools';

const CREDIT_DETAIL_NAME = {
    0: '开题信用金额申请明细',
    1: '分析结果释放信用金额明细',
    2: '原始数据释放信用明细',
};

const creditAmountMap: ObjType = {
    2: {
        total_amount: '区域总开题信用金额',
        used_amount: '区域使用中开题信用金额',
        rest_amount: '区域可使用开题信用金额',
    },
    1: {
        total_amount: '大区总开题信用金额',
        used_amount: '大区使用中开题信用金额',
        rest_amount: '大区可使用开题信用金额',
    },
    0: {
        total_amount: '分部总开题信用金额',
        used_amount: '分部使用中开题信用金额',
        rest_amount: '分部可使用开题信用金额',
    },
};

interface Props {
    page?: string;
}
const Index = ({ page = 'creditAmountReviewDetail' }: Props) => {
    const [form] = Form.useForm();
    const { type, credit_type, ids, node, subNode, workflow_node } =
        page === 'creditAmountReviewDetail'
            ? creditManageStore.creditAmountReviewDetail
            : saleCreditManageStore.saleCreditAmountReviewDetail;
    const [selectedSale, setSelectedSale] = useState<ObjType>({
        dept_id: '',
        id: '',
        user_name: '',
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
    const [creditAmountList, setCreditAmountList] = useState<ObjType[]>([]);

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
                setSelectedSale({
                    ...selectedSale,
                    id: data.baseInfo.apply_user_id,
                    user_name: data.baseInfo.apply_user,
                });
                if (workflow_node && ids.length && page === 'saleCreditAmountReviewDetail') {
                    workflowNodePreview(data.deptInfoList);
                }
            } else {
                message.error(msg);
            }
        } catch (err) {
            console.log(err);
        }
    };

    // TODO：不应该这么做-业务逻辑判断应该有专门的接口
    // 审批数据
    const workflowNodePreview = (deptInfoList: ObjType[] = []) => {
        request
            .post(apiMap.workflowNodePreview + `?random=${Math.random()}`, {
                businessId: ids[0],
                workflowId: workflow_node!,
                userId: getItem('userStore')?.userInfo?.id,
            })
            .then(({ code, msg, data }: ObjType) => {
                let arr: ObjType[] = [];
                if (code === 200) {
                    if (!data.length) {
                        setCreditAmountList(arr);
                        return;
                    }
                    const lastData = data[data.length - 1];
                    // 从大区开始
                    if (lastData[1]?.dept_level === 1) {
                        if (lastData[1]?.dept_level === 1 && lastData[1]?.state === 0) {
                            // 大区
                            arr = getCreditAmountData(deptInfoList, lastData[1]?.dept_level);
                        } else if (lastData[2]?.dept_level === 0 && data[2]?.state === 0) {
                            // 部门
                            arr = getCreditAmountData(deptInfoList, lastData[2]?.dept_level);
                        }
                    } else {
                        // 从区域开始
                        if (lastData[1]?.dept_level === 2 && lastData[1]?.state === 0) {
                            // 区域
                            arr = getCreditAmountData(deptInfoList, lastData[1]?.dept_level);
                        } else if (lastData[2]?.dept_level === 1 && lastData[2]?.state === 0) {
                            // 大区
                            arr = getCreditAmountData(deptInfoList, lastData[2]?.dept_level);
                        } else if (lastData[3]?.dept_level === 0 && lastData[3]?.state === 0) {
                            // 部门
                            arr = getCreditAmountData(deptInfoList, lastData[3]?.dept_level);
                        }
                    }
                } else {
                    message.error(msg);
                }
                setCreditAmountList(arr);
            })
            .catch(() => {});
    };

    const getCreditAmountData = (deptInfoList: ObjType[] = [], dept_level: number) => {
        const arr: ObjType[] = [];
        const tmp = deptInfoList.filter((item) => item.dept_level >= dept_level);
        tmp.forEach((item, i) => {
            const value = creditAmountMap[item.dept_level];
            arr.push(
                {
                    label: value.total_amount,
                    name: `total_amount_${i}`,
                    initialValue: item.total_amount,
                },
                {
                    label: value.used_amount,
                    name: `used_amount_${i}`,
                    initialValue: item.used_amount,
                },
                {
                    label: value.rest_amount,
                    name: `rest_amount_${i}`,
                    initialValue: item.rest_amount,
                }
            );
        });
        return arr;
    };

    const resetAllData = useCallback(() => {
        form.resetFields();

        setSelectedSale({
            dept_id: '',
            id: '',
            user_name: '',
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
                {getPermission('pms_business_credit_audit_approve') && subNode !== 'processed' && (
                    //   type !== "view" && (
                    <SubmitButtonModal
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
                {getPermission('pms_business_credit_audit_reject') && subNode !== 'processed' && (
                    //   type !== "view" && (
                    <SubmitButtonModal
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
                creditAmountList={creditAmountList}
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
