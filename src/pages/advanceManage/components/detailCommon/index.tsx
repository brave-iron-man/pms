import React, { Fragment, useEffect, useState } from 'react';
import { Form, Input, Select, Row, Col, InputNumber, message, Spin } from 'antd';
import { BaseIcon } from '@/uiComponents';
import HeaderDetail from '@/components/headerDetail';
import FileLocalUpload from '@/components/filesLocalUpload';
import UserAllListByUserDept from '@/components/userAllListByUserDept';
import WorkflowPreview from '@/components/workflowPreview';
import Button from './button';
import ReceiptNoModal from './receiptNoModal';
import ContractNoModal from './contractCodeModal';
import InvoiceNoModal from './invoiceNoModal';
import TaskCodeModal from './taskCodeModal';
import request, { apiMap } from '@/server';
import { getItem } from '@/utils/tools';
import { formItems, headerStyle } from './data';

const getDisabled = (type: string, activeKey: string = '-1') => {
    return type === 'review' ? true : activeKey === '0';
};

const components: Record<string, any> = {
    input: Input,
    search: Input.Search,
    inputNumber: InputNumber,
    textarea: Input.TextArea,
    select: Select,
    userAllListByUserDept: UserAllListByUserDept,
};

interface Props {
    module: string;
    type: string; // receipt-收款创建、create-创建、apply-申请、review-审核
    name_cn?: string; // 收款单位
    part_b_company?: string; // 付款单位
    payment_date?: string; // 付款日期
    receipt_amount?: number; // 收款金额
    un_verification_amount?: number; // 未核销金额
    receipt_no?: React.Key; // 未核销金额
    remark?: string; // 收款单备注
    id?: string; // 申请单id
    activeKey?: string;
    workflow_node?: number; // 工作节点
    list?: () => void;
}

const Index = (props: Props) => {
    const [form] = Form.useForm();
    const [spinning, setSpinning] = useState<boolean>(false);
    const [receiptOpen, setReceiptOpen] = useState<boolean>(false);
    const [contractOpen, setContractOpen] = useState<boolean>(false);
    const [invoiceOpen, setInvoiceOpen] = useState<boolean>(false);
    const [taskCodeOpen, setTaskCodeOpen] = useState<boolean>(false);
    const [saleManInfo, setSaleManInfo] = useState<ObjType>({}); // 存储销售信息

    useEffect(() => {
        getSaleManInfo();
    }, [props]);

    // 获取垫款申请详情
    const getAdvanceApplyDetail = async (id: string = '') => {
        const { data, status, msg } = await request.get(apiMap.getAdvanceApplyDetail + id);
        if (status.value === 200) {
            const snapshot_info = JSON.parse(data.snapshotInfo.snapshot_info);
            form.setFieldsValue({
                ...snapshot_info.contractInfo,
                ...snapshot_info.receiptInfo,
                fileInfo: data.fileInfo,
                contract_code: data.advancesInfo.contract_code,
                flow_no: data.advancesInfo.flow_no,
                invoice_no: data.advancesInfo.invoice_no,
                reason: data.advancesInfo.reason,
                receipt_no: data.advancesInfo.receipt_no,
                remark: data.advancesInfo.remark,
                sale_man_id: data.advancesInfo.sale_man_id,
                task_code: data.advancesInfo.task_code,
                make_advances_amount: data.advancesInfo.make_advances_amount,
                un_make_advances_amount: data.advancesInfo.un_make_advances_amount,
                sale_dept: data.advancesInfo.sale_dept,
            });
            setSaleManInfo({
                user_name: data.advancesInfo.sale_man,
                dept_id: data.advancesInfo.sale_dept_id,
            });
        } else {
            message.error(msg);
        }
    };

    // 当从销售中心进入时
    const getSaleManInfo = () => {
        const { list, type, module, ...rest } = props;
        // 申请和审核列表
        if (type === 'apply' || type === 'review') {
            getAdvanceApplyDetail(rest.id);
        } else {
            if (type === 'receipt') {
                // 收款创建
                form.setFieldsValue({
                    ...form.getFieldsValue(),
                    ...rest,
                });
            } else if (type === 'create') {
                // 垫款创建
                form.resetFields();
            }

            // 销售中心
            if (module === 'sale') {
                // 当遇到多个部门时取第一个值，产品要求的
                const { deptList = [], userInfo = {} } = getItem('userStore');
                form.setFieldsValue({
                    ...form.getFieldsValue(),
                    sale_man_id: userInfo.id,
                    sale_dept: deptList[0].name_cn,
                    // sale_dept: deptList.length > 1? '': deptList[0].name_cn,
                });
                setSaleManInfo({
                    user_name: userInfo.name_cn,
                    dept_id: deptList[0].id,
                    // dept_id:  deptList.length > 1? '': deptList[0].id,
                });
            }
        }
    };

    // 切换销售时获取信息
    const saleManInfoChange = (info: ObjType) => {
        form.setFieldsValue({
            ...form.getFieldsValue(),
            sale_dept: info.dept_name,
            contract_code: '',
            customer_name: '',
            contact: '',
            invoice_no: '',
            task_code: '',
        });
        setSaleManInfo({
            user_name: info.user_name,
            dept_id: info.dept_id,
        });
    };

    return (
        <Spin spinning={spinning}>
            <div className="detail-container">
                <WorkflowPreview business_id={props.id!} workflow_id={props.workflow_node!} />
                <HeaderDetail title="垫款认领申请详情" containerStyle={headerStyle}>
                    <Button
                        {...props}
                        setSpinning={setSpinning}
                        form={form}
                        saleManInfo={saleManInfo}
                        getAdvanceApplyDetail={getAdvanceApplyDetail}
                    />
                </HeaderDetail>
                <Form form={form} layout="vertical" wrapperCol={{ span: 24 }} style={{ padding: '16px 16px 0 16px' }}>
                    <Row gutter={16}>
                        {formItems.map((item: Record<string, any>) => {
                            const { type, componentProps, span, ...rest } = item;
                            const { enterButton, disabled, ...comRest } = componentProps;
                            let obj: ObjType = {};
                            const Com = components[type];

                            let customDisabled = disabled || getDisabled(props.type, props.activeKey);
                            if (props.module === 'sale' && rest.name === 'sale_man_id') {
                                customDisabled = true;
                            }

                            if (props.type === 'receipt' && rest.name === 'receipt_no') {
                                customDisabled = props.type === 'receipt';
                            }
                            if (type === 'userAllListByDeptNo') {
                                obj = {
                                    ...obj,
                                    callback: saleManInfoChange,
                                };
                            }
                            if (enterButton) {
                                obj = {
                                    onSearch: () => {
                                        if (rest.name === 'receipt_no') {
                                            setReceiptOpen(true);
                                        } else if (rest.name === 'contract_code') {
                                            if (!form.getFieldValue('sale_man_id')) {
                                                message.warning('请选择所属销售！');
                                                return;
                                            }
                                            setContractOpen(true);
                                        } else if (rest.name === 'invoice_no') {
                                            if (!form.getFieldValue('contract_code')) {
                                                message.warning('请先选择合同单号！');
                                                return;
                                            }
                                            setInvoiceOpen(true);
                                        } else if (rest.name === 'task_code') {
                                            if (!form.getFieldValue('contract_code')) {
                                                message.warning('请先选择合同单号！');
                                                return;
                                            }
                                            setTaskCodeOpen(true);
                                        }
                                    },
                                    enterButton: (
                                        <Fragment>
                                            <BaseIcon icon="icon-choice" type="font" />
                                            {enterButton}
                                        </Fragment>
                                    ),
                                };
                            }
                            return (
                                <Col span={span || 6} key={item.name}>
                                    <Form.Item {...rest}>
                                        <Com
                                            {...obj}
                                            {...comRest}
                                            disabled={customDisabled}
                                            style={{ width: '100%' }}
                                        />
                                    </Form.Item>
                                </Col>
                            );
                        })}
                        <Col span={23}>
                            <Form.Item
                                label="付款凭证"
                                name="fileInfo"
                                valuePropName="fileInfo"
                                rules={[{ required: true, message: '请上传付款凭证' }]}
                            >
                                <FileLocalUpload
                                    disabled={getDisabled(props.type, props.activeKey)}
                                    fileType="allFiles"
                                />
                            </Form.Item>
                        </Col>
                    </Row>
                </Form>
                <ReceiptNoModal open={receiptOpen} setOpen={setReceiptOpen} form={form} />
                <ContractNoModal open={contractOpen} setOpen={setContractOpen} form={form} />
                <InvoiceNoModal open={invoiceOpen} setOpen={setInvoiceOpen} form={form} />
                <TaskCodeModal open={taskCodeOpen} setOpen={setTaskCodeOpen} form={form} />
            </div>
        </Spin>
    );
};
export default Index;
