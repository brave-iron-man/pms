import React, { useEffect, useState } from 'react';
import DetailHeader from '@/components/detailHeader';
import { BaseButton } from '@/uiComponents';
import { Form, Input, Select, Row, Col, Upload, DatePicker, InputNumber, message } from 'antd';
import SubTitle from '@/components/subTitle';
import { writeOffManageStore, saleWriteOffManageStore } from '@/stores';
import request, { apiMap } from '@/server';
import WorkflowPreview from '@/components/workflowPreview';
import ContractCodeModal from './contractCodeModal';
import InvoiceCodeModal from './invoiceCodeModal';
import WriteOffCodeModal from './writeOffCodeModal';
import dayjs from 'dayjs';
import { observer } from 'mobx-react-lite';
import UserAllListByUserDept from '@/components/userAllListByUserDept';
import { getItem } from '@/utils/tools';

interface Props {
    page?: string;
}
const Index: React.FC<Props> = ({ page = 'reverseWriteOffApplyDetail' }) => {
    const [form] = Form.useForm();
    const { type, ids, workflow_node } =
        page === 'reverseWriteOffApplyDetail'
            ? writeOffManageStore.reverseWriteOffApplyDetail
            : saleWriteOffManageStore.saleReverseWriteOffApplyDetail;
    const [contractData, setContractData] = useState<ObjType>();
    const [targetSale, setTargetSale] = useState<ObjType>();
    const [detailType, setDetailType] = useState<'view' | 'edit' | 'add'>(type);
    const [targetId, setTargetId] = useState<string>(ids[0]);

    const cancel_amount_value = Form.useWatch('cancel_amount', form);
    const isRedo = Form.useWatch('is_redo', form);

    const detailData = async (id: string) => {
        try {
            const { data } = await request.get(apiMap.getWriteOffDetail + id);
            const values = data.result[0];
            if (values) {
                // 使用可选链和空值合并操作符进行判空处理
                setTargetSale({
                    id: values.p_cancelverification.sale_id,
                    user_name: values.p_cancelverification?.sale_name || '',
                    // dept_id: values.p_cancelverification?.dept_id, // 后面目前没要求要
                });
                if (['edit', 'add'].includes(type)) {
                    setContractData(values.contract2?.contract_code || '');
                    form.setFieldsValue({
                        application_code: values.p_cancelverification?.application_code || '',
                        sale_id: values.p_cancelverification?.sale_id || '',
                        dept_name: values.p_cancelverification?.dept_name || '',
                        verification_no: values.p_cancelverification?.verification_no || '',
                        cancel_contract_code: values.m_contract?.contract_code || '',
                        cancel_customer_name: values.m_customer?.name_cn || '',
                        cancel_contact_name: values.m_contact?.name_cn || '',
                        cancel_invoice_no: values.m_invoice?.invoice_no || '',
                        cancel_receipt_no: values.m_verification?.receipt_no || '',
                        verification_amount: values.m_verification?.verification_amount || 0,
                        verification_date: values.m_verification?.verification_date
                            ? dayjs(values.m_verification.verification_date)
                            : null,
                        cancel_amount: values.p_cancelverification?.cancel_amount || 0,
                        reason: values.p_cancelverification?.reason || '',
                        is_redo: values.p_cancelverification?.is_redo ?? 0,
                        redo_contract_code: values.contract2?.contract_code || '',
                        redo_customer_name: values.m_customer?.name_cn || '',
                        redo_contact_name: values.contact2?.name_cn || '',
                        redo_invoice_no: values.invoice2?.invoice_no || '',
                        redo_amount: values.p_cancelverification?.redo_amount || 0,
                    });
                }
                if (type === 'view') {
                    setContractData(values.p_cancelverification.cancel_contract_code);
                    form.setFieldsValue({
                        ...values.p_cancelverification,
                        ...values.pl_operaterecord,
                        verification_date: values.p_cancelverification?.verification_date
                            ? dayjs(values.p_cancelverification.verification_date)
                            : null,
                    });
                }
            }
        } catch (error) {
            console.log(error);
        }
    };

    const transTime = (time: Date) => {
        return dayjs(time).format('YYYY-MM-DD');
    };

    const saveForm = async () => {
        // if (module === 'sale') {
        //     // 销售多个部门时阻断
        //     const { deptList = [] } = getItem('userStore');
        //     if (deptList.length > 1) {
        //         message.warning('申请人存在多个部门！');
        //         return;
        //     }
        // }
        try {
            const values = await form.validateFields();
            const { status, data } = await request.post(apiMap.writeOffDetailSave, {
                datas: {
                    p_cancelverification: {
                        ...values,
                        id: targetId,
                        verification_date: transTime(values.verification_date),
                    },
                },
            });
            if (status.value === 200) {
                message.success('保存成功！');
                setTargetId(data?.id);
                detailData(data.id);
            } else {
                message.error('保存失败');
            }
        } catch (error) {
            console.log(error);
        }
    };

    const submitForm = async () => {
        try {
            const values = await form.validateFields();
            const { status, msg } = await request.post(apiMap.writeOffDetailSubmit, {
                datas: {
                    p_cancelverification: {
                        ...values,
                        id: targetId,
                        verification_date: transTime(values.verification_date),
                    },
                },
            });
            if (status.value === 200) {
                message.success('提交成功！');
            } else {
                message.error('提交失败:' + msg);
            }
        } catch (error) {
            console.log(error);
        }
    };

    const saleChange = (item: ObjType) => {
        setTargetSale(item);
        form.setFieldsValue({
            dept_name: item.dept_name,
        });
    };

    const contractChange = (value: string, info?: ObjType) => {
        setContractData(info);
        form.setFieldValue('redo_customer_name', info?.customer_unit);
        form.setFieldValue('redo_contact_name', info?.customer_name);
    };

    const writeOffCodeChange = (code: string, info?: ObjType) => {
        if (info) {
            form.setFieldsValue({
                cancel_contract_code: info.contract_code,
                cancel_customer_name: info.customer_unit,
                cancel_contact_name: info.name_cn,
                cancel_invoice_no: info.invoice_no,
                cancel_receipt_no: info.receipt_no,
                verification_amount: info.verification_amount,
                cancel_amount: info.verification_amount,
                verification_date: dayjs(info.verification_date),
            });
        }
    };

    useEffect(() => {
        if (ids[0]) {
            detailData(ids[0]);
        } else {
            form.resetFields();
            form.setFieldsValue({
                is_redo: 0,
            });
            setContractData({});
            setTargetSale({});
        }

        // 针对销售中心模块
        if (page === 'saleReverseWriteOffApplyDetail' && type === 'add') {
            // 当遇到多个部门时取第一个值，产品要求的
            const { userInfo = {}, deptList = [] } = getItem('userStore');
            form.setFieldsValue({
                ...form.getFieldsValue(),
                sale_id: userInfo.id,
                dept_name: deptList[0]?.name_cn,
                // dept_name: deptList.length > 1 ? '': deptList[0]?.name_cn,
            });
            setTargetSale({
                id: userInfo.id,
                user_name: userInfo.name_cn,
                // dept_id: deptList[0]?.id,// 后面目前没要求要
                // dept_id: deptList.length > 1 ? '': deptList[0]?.id,
            });
        }
        setTargetId(ids[0]);
    }, [ids[0]]);

    useEffect(() => {
        if (!isRedo) {
            form.setFieldValue('redo_amount', cancel_amount_value);
        }
    }, [isRedo, cancel_amount_value]);

    useEffect(() => {
        setDetailType(type);
    }, [type]);

    return (
        <div className="detail-container">
            <WorkflowPreview business_id={ids?.[0]} workflow_id={workflow_node!} />
            <DetailHeader text="反核销申请详情">
                <BaseButton
                    type="success"
                    icon="icon-save"
                    onClick={saveForm}
                    disabled={detailType === 'view'}
                    style={{ marginRight: '10px' }}
                >
                    保存
                </BaseButton>
                <BaseButton type="cancel" onClick={submitForm} disabled={detailType === 'view'} icon={'icon-submitc'}>
                    提交
                </BaseButton>
            </DetailHeader>
            <SubTitle title={'详情信息'} />
            <Form form={form} style={{ margin: '20px' }} layout="vertical">
                <Row>
                    <Col span={4}>
                        <Form.Item label="申请单号" name="application_code">
                            <Input disabled placeholder="系统自动生成" />
                        </Form.Item>
                    </Col>

                    <Col span={4} offset={1}>
                        <Form.Item
                            label={'所属销售'}
                            name={'sale_id'}
                            valuePropName="value"
                            rules={[{ required: true, message: '请选择所属销售' }]}
                        >
                            <UserAllListByUserDept
                                callback={saleChange}
                                disabled={page === 'saleReverseWriteOffApplyDetail'}
                            />
                        </Form.Item>
                    </Col>

                    <Col span={4} offset={1}>
                        <Form.Item label="用户部门" name="dept_name">
                            <Input disabled placeholder="系统自动带出" />
                        </Form.Item>
                    </Col>

                    <Col span={4} offset={1}>
                        <Form.Item
                            label="核销单号"
                            name="verification_no"
                            rules={[{ required: true, message: '请选择核销单号' }]}
                        >
                            <WriteOffCodeModal
                                sales={targetSale?.id}
                                onChange={writeOffCodeChange}
                                disabled={detailType === 'view'}
                            />
                        </Form.Item>
                    </Col>

                    <Col span={4} offset={1}>
                        <Form.Item label="合同编号" name="cancel_contract_code">
                            <Input disabled placeholder="系统自动带出" />
                        </Form.Item>
                    </Col>

                    <Col span={4}>
                        <Form.Item
                            label="客户单位"
                            name="cancel_customer_name" // name_cn
                        >
                            <Input disabled placeholder="系统自动带出" />
                        </Form.Item>
                    </Col>

                    <Col span={4} offset={1}>
                        <Form.Item
                            label="客户姓名"
                            name="cancel_contact_name" // name_cn
                        >
                            <Input disabled placeholder="系统自动带出" />
                        </Form.Item>
                    </Col>

                    <Col span={4} offset={1}>
                        <Form.Item label="发票号" name="cancel_invoice_no">
                            <Input disabled placeholder="系统自动带出" />
                        </Form.Item>
                    </Col>

                    <Col span={4} offset={1}>
                        <Form.Item label="收款单号" name="cancel_receipt_no">
                            <Input disabled placeholder="系统自动带出" />
                        </Form.Item>
                    </Col>

                    <Col span={4} offset={1}>
                        <Form.Item label={'原核销金额'} name={'verification_amount'}>
                            <Input disabled placeholder="请输入核销金额" />
                        </Form.Item>
                    </Col>

                    <Col span={4}>
                        <Form.Item label="核销日期" name="verification_date">
                            <DatePicker disabled style={{ width: '100%' }} placeholder="请选择核销日期" />
                        </Form.Item>
                    </Col>

                    <Col span={4} offset={1}>
                        <Form.Item
                            label="反核销金额"
                            name="cancel_amount"
                            rules={[{ required: true, message: '请输入核销金额' }]}
                        >
                            <Input disabled={detailType === 'view'} placeholder="请输入反核销金额" />
                        </Form.Item>
                    </Col>

                    <Col span={24}>
                        <Form.Item
                            label="申请原因"
                            name="reason"
                            rules={[{ required: true, message: '请输入申请原因!' }]}
                        >
                            <Input.TextArea placeholder="请输入申请原因" disabled={detailType === 'view'} />
                        </Form.Item>
                    </Col>

                    <Col span={24}>
                        <Form.Item label="附件" rules={[{ required: true, message: '请上传附件!' }]}>
                            <Upload>
                                <BaseButton type={'cancel'} icon={'icon-Upload'}>
                                    上传附件
                                </BaseButton>
                            </Upload>
                        </Form.Item>
                    </Col>

                    <Col span={4}>
                        <Form.Item label="收款单再次核销" name={'is_redo'}>
                            <Select
                                style={{ width: '100%' }}
                                disabled={detailType === 'view'}
                                placeholder="请选择"
                                options={[
                                    {
                                        label: '是',
                                        value: 1,
                                    },
                                    {
                                        label: '否',
                                        value: 0,
                                    },
                                ]}
                            />
                        </Form.Item>
                    </Col>
                </Row>
                {isRedo === 1 && (
                    <Row>
                        <Col span={4}>
                            <Form.Item
                                label={'合同编号'}
                                name={'redo_contract_code'} // contract_code
                                rules={[{ required: true, message: '请选择合同编号!' }]}
                            >
                                <ContractCodeModal
                                    sales={targetSale?.id}
                                    onChange={contractChange}
                                    disabled={detailType === 'view'}
                                />
                            </Form.Item>
                        </Col>

                        <Col span={4} offset={1}>
                            <Form.Item
                                label="客户单位" // name_cn
                                name={'redo_customer_name'}
                            >
                                <Input placeholder="系统自动带出" disabled />
                            </Form.Item>
                        </Col>

                        <Col span={4} offset={1}>
                            <Form.Item
                                label="客户姓名" // name_cn
                                name={'redo_contact_name'}
                            >
                                <Input placeholder={'系统自动带出'} disabled />
                            </Form.Item>
                        </Col>

                        <Col span={4} offset={1}>
                            <Form.Item
                                label="发票号"
                                name="redo_invoice_no"
                                rules={[{ required: true, message: '请输入发票号!' }]}
                            >
                                <InvoiceCodeModal
                                    codes={contractData?.contract_code}
                                    disabled={detailType === 'view'}
                                />
                            </Form.Item>
                        </Col>

                        <Col span={4} offset={1}>
                            <Form.Item label="收款单号" name="cancel_receipt_no">
                                <Input placeholder="系统自动带出" disabled />
                            </Form.Item>
                        </Col>

                        <Col span={4}>
                            <Form.Item
                                label="核销金额"
                                name="redo_amount"
                                rules={[{ required: true, message: '请输入核销金额!' }]}
                            >
                                <InputNumber
                                    disabled={detailType === 'view'}
                                    placeholder={'系统自动带出'}
                                    style={{ width: '100%' }}
                                />
                            </Form.Item>
                        </Col>
                    </Row>
                )}
            </Form>
        </div>
    );
};

export default observer(Index);
