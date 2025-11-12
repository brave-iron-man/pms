import React, { Fragment, useEffect, useState } from 'react';
import { Form, Input, Select, Row, Col, InputNumber, message, Spin } from 'antd';
import { BaseIcon } from '@/uiComponents';
import HeaderDetail from '@/components/headerDetail';
import FileLocalUpload from '@/components/filesLocalUpload';
import UserAllListByName from '@/components/userAllListByName';
import Button from './button';
import ReceiptNoModal from './receiptNoModal';
import ContractNoModal from './contractCodeModal';
import InvoiceNoModal from './invoiceNoModal';
import TaskCodeModal from './taskCodeModal';
import request, { apiMap } from '@/server';
import { getItem } from '@/utils/tools';
import { formItems, headerStyle } from './data';

const components: Record<string, any> = {
    input: Input,
    search: Input.Search,
    inputNumber: InputNumber,
    textarea: Input.TextArea,
    select: Select,
    userAllListByName: UserAllListByName,
};

interface Props {
    type: string; // receipt-收款创建、create-创建、apply-申请、review-审核
    name_cn?: string; // 收款单位
    part_b_company?: string; // 付款单位
    payment_date?: string; // 付款日期
    receipt_amount?: string; // 收款金额
    un_verification_amount?: string; // 未核销金额
    receipt_no?: React.Key; // 未核销金额
    remark?: string; // 收款单备注
    id?: string; // 申请单id
    disabled?: boolean;
    list?: () => void;
}

const Index = (props: Props) => {
    const [form] = Form.useForm();
    const [spinning, setSpinning] = useState<boolean>(false);
    const [receiptOpen, setReceiptOpen] = useState<boolean>(false);
    const [contractOpen, setContractOpen] = useState<boolean>(false);
    const [invoiceOpen, setInvoiceOpen] = useState<boolean>(false);
    const [taskCodeOpen, setTaskCodeOpen] = useState<boolean>(false);
    const [saleManInfo, setSaleManInfo] = useState<ObjType>({}); // 新增：存储销售信息

    // 处理所属销售变化的函数
    const handleSaleManChange = (value: any, info?: ObjType) => {
        if (info) {
            setSaleManInfo(info); // 存储销售信息
            // 直接将销售相关的完整信息设置到表单中
            form.setFieldsValue({
                sale_man: info.user_name, // 用户名
                sale_man_id: info.id, // 销售用户ID
                sale_dept: info.dept_name, // 用户部门字段
                dept_id: info.dept_id, // 部门ID
            });
        }
    };

    useEffect(() => {
        if (props.type === 'receipt') {
            const { list, type, ...rest } = props;
            form.setFieldsValue({
                ...form.getFieldsValue(),
                ...rest,
            });
        }

        if (props.type === 'create') {
            form.setFieldsValue({
                ...form.getFieldsValue(),
                sale_man_id: getItem('userStore')?.userInfo?.id,
            });
        }

        if (props.type === 'apply' || props.type === 'review') {
            getAdvanceApplyDetail();
        }
    }, [props]);

    // 获取垫款申请详情
    const getAdvanceApplyDetail = async () => {
        const { data, status, msg } = await request.get(apiMap.getAdvanceApplyDetail + props.id);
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
                sale_man: data.advancesInfo.sale_man,
                task_code: data.advancesInfo.task_code,
                make_advances_amount: data.advancesInfo.make_advances_amount,
                sale_dept: data.advancesInfo.sale_dept,
            });
        } else {
            message.error(msg);
        }
    };
    return (
        <Spin spinning={spinning}>
            <div className="detail-container">
                <HeaderDetail title="垫款认领申请详情" containerStyle={headerStyle}>
                    <Button {...props} setSpinning={setSpinning} form={form} saleManInfo={saleManInfo} />
                </HeaderDetail>
                <Form form={form} layout="vertical" wrapperCol={{ span: 24 }} style={{ padding: '0 16px' }}>
                    <Row gutter={16}>
                        {formItems.map((item: Record<string, any>) => {
                            const { type, componentProps, span, ...rest } = item;
                            const { enterButton, disabled, ...comRest } = componentProps;
                            let obj: ObjType = {};
                            const Com = components[type];
                            let customDisabled = disabled || props.disabled;
                            if (props.type !== 'receipt' && rest.name === 'sale_man') {
                                customDisabled = true;
                            }
                            if (props.type === 'receipt' && rest.name === 'receipt_no') {
                                customDisabled = props.type === 'receipt';
                            }
                            if (type === 'userAllListByName') {
                                obj = {
                                    ...obj,
                                    onChange: handleSaleManChange,
                                };
                            }
                            if (enterButton) {
                                obj = {
                                    onSearch: () => {
                                        if (rest.name === 'receipt_no') {
                                            setReceiptOpen(true);
                                        } else if (rest.name === 'contract_code') {
                                            if (!form.getFieldValue('sale_man')) {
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
                                <FileLocalUpload disabled={props.disabled} fileType="allFiles" />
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
