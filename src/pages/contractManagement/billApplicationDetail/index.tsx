import React, { useState, useEffect } from 'react';
import DetailHeader from '@/components/detailHeader';
import SubTitle from '@/components/subTitle';
import BasicForm from './basicForm';
import ContractList from './contractList';
import { Form, message } from 'antd';
import InvoiceVerification from './invoiceVerification';
import ProposList from './proposList';
import request, { apiMap } from '@/server';
import { observer } from 'mobx-react-lite';
import SubmitButtonModal from './submitButtonModal';
import { contractManageStore, tabsStore } from '@/stores';
import { getPermission } from '@/utils/tools';
import dayjs from 'dayjs';
import BaseModalButton from '@/components/baseModalButton';
import { BaseButton } from '@/uiComponents';
import WorkflowPreview from '@/components/workflowPreview';
import SendBill from '../components/sendBill';
import { viewStatement } from '@/utils/request';

export interface ListDataType {
    invoiceInfo: ObjType[];
    contractInfo: ObjType[];
    proposalTaskInfo: ObjType[];
}

const Index = () => {
    const [form] = Form.useForm();
    const [resultList, setResultList] = useState<ListDataType>({
        invoiceInfo: [],
        contractInfo: [],
        proposalTaskInfo: [],
    });
    const { billApplicationDetail } = contractManageStore;
    const { removeTabKeys } = tabsStore;

    // 创建对账单
    const createBill = async () => {
        try {
            const { status, data } = await request.post(apiMap.createStatement, {
                ids: billApplicationDetail.ids,
            });
            if (status.value === 200) {
                setResultList(data);
            }
        } catch (error) {
            console.log(error);
        }
    };

    const getDetail = async () => {
        try {
            const { data, status } = await request.post(apiMap.getStatementDetail, {
                ids: billApplicationDetail.ids,
            });
            if (status.value === 200) {
                // 安全检查，确保data存在
                if (!data) {
                    console.warn('获取到的数据为空');
                    return;
                }

                const { baseInfo, ...rest } = data;

                // 安全检查，确保baseInfo存在
                if (baseInfo) {
                    const { build_date, reconcile_start, reconcile_end, dimension, ...params } = baseInfo;

                    // 准备表单数据，集中处理日期转换
                    const formData: Record<string, any> = { ...params };

                    // 安全地转换日期字段
                    if (build_date) formData.build_date = dayjs(build_date);
                    if (reconcile_start) formData.reconcile_start = dayjs(reconcile_start);
                    if (reconcile_end) formData.reconcile_end = dayjs(reconcile_end);

                    // 安全地处理dimension字段
                    if (dimension) formData.dimension = dimension.value;

                    form.setFieldsValue(formData);
                }
                setResultList(rest || {});
            }
        } catch (error) {
            console.log(error);
        }
    };

    // 对账单预览
    const billPreviewChange = () => {
        viewStatement({
            ids: billApplicationDetail.ids,
            isOpen: true,
        });
    };

    const exportForExcel = async () => {
        try {
            const res = await request.post(apiMap.exportForExcel, {
                ids: billApplicationDetail.ids,
                datas: {
                    node: '对账单申请',
                    subNode: '已提交',
                },
            });
            const { status, data, msg } = res;
            if (status.value === 200) {
                message.success('导出成功');
                window.open(data.url, '_self');
            } else {
                message.error(`导出失败:${msg}`);
            }
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        const { type, listData } = billApplicationDetail;
        if (type === 'create') {
            createBill();
            form.setFieldsValue({
                contact_name: listData![0].customer_name,
                contact_mobile: listData![0].mobile,
                contact_email: listData![0].email,
                sale_name: listData![0].sale_man,
            });
        }
        if (['view', 'edit'].includes(type)) {
            getDetail();
        }
    }, [billApplicationDetail]);

    return (
        <div className="detail-container">
            {/* <WorkflowPreview
                business_id={billApplicationDetail.ids?.[0]}
                workflow_id={billApplicationDetail?.workflow_node!}
            /> */}
            <DetailHeader text="对账单申请详情">
                {getPermission('pms_business_contract_apply_save') && billApplicationDetail.type !== 'view' && (
                    <SubmitButtonModal form={form} resultList={resultList} type={'save'} />
                )}
                {getPermission('pms_business_contract_apply_submit') && billApplicationDetail.type !== 'view' && (
                    <SubmitButtonModal form={form} resultList={resultList} type={'submit'} />
                )}
                {getPermission('pms_business_contract_apply_withdraw') && billApplicationDetail.type === 'view' && (
                    <BaseModalButton
                        buttonType={'danger'}
                        buttonName={'撤回'}
                        buttonIcon={'icon-statement_recall'}
                        modalTitleIcon={'icon-red_statement_recall'}
                        modalTitle={'撤回操作'}
                        modalText={'确定要把已提交的单据撤回吗？'}
                        requestUrl={apiMap.retract}
                        is_remark={true}
                        selectedKeys={billApplicationDetail.ids}
                        otherParams={{ node: 'apply' }}
                        inputField={'remark'}
                        operateText={'撤回'}
                        refreshList={() => {
                            billApplicationDetail?.list?.();
                            removeTabKeys('billApplicationDetail');
                        }}
                    />
                )}
                {getPermission('pms_business_contract_apply_send') && billApplicationDetail.type === 'view' && (
                    <SendBill
                        text="发送对账单"
                        okText="发送对账单操作"
                        selectedRowKeys={billApplicationDetail.ids}
                        biz_src="contract_statement"
                        buttonStyle={{ marginRight: 10 }}
                    />
                )}
                {getPermission('pms_business_contract_apply_preview') && billApplicationDetail.type === 'view' && (
                    <BaseButton
                        type="cancel"
                        icon="icon-statement_refer"
                        style={{ marginRight: '10px' }}
                        onClick={billPreviewChange}
                    >
                        预览对账单
                    </BaseButton>
                )}
                {getPermission('pms_business_contract_apply_export') && billApplicationDetail.type === 'view' && (
                    <BaseButton
                        type="cancel"
                        icon="icon-statement_export"
                        onClick={exportForExcel}
                        style={{ marginRight: '10px' }}
                    >
                        导出对账单
                    </BaseButton>
                )}
            </DetailHeader>
            <SubTitle title={'基本信息'} />
            <BasicForm form={form} resultList={resultList} />
            <SubTitle title={'合同列表'} />
            <ContractList form={form} resultList={resultList} setResultList={setResultList} />
            <SubTitle title={'发票核销列表'} />
            <InvoiceVerification resultList={resultList} setResultList={setResultList} />
            <SubTitle title={'合同开题列表'} />
            <ProposList resultList={resultList} setResultList={setResultList} />
        </div>
    );
};

export default observer(Index);
