import React from 'react';
import { Form, Input, Row, Col, DatePicker, FormInstance, message } from 'antd';
import StorageCodeModal from './storageCodeModal';
import ProposalTaskCodeModal from './proposaltaskCodeModal';
import FilesLocalUpload from '@/components/filesLocalUpload';
import request, { apiMap } from '@/server';
import dayjs from 'dayjs';
import UserAllListByDeptNo from '@/components/userAllListByDeptNo';
import { decimalNumRe, negativeDecimalNumRe } from '@/utils/regular';

interface IProps {
    form: FormInstance;
    type: string;
    page: string;
    credit_type?: number;
    baseInfo: ObjType;
    selectedSale: ObjType;
    selectedOrder: ObjType;
    contractId: string;
    targetId: string;
    setSelectedOrder: (value: ObjType) => void;
    setSelectedSale: (value: ObjType) => void;
}

const Index: React.FC<IProps> = (props) => {
    const {
        form,
        page,
        type,
        credit_type,
        targetId,
        baseInfo,
        contractId,
        setSelectedOrder,
        selectedSale,
        setSelectedSale,
        selectedOrder,
    } = props;

    const flowNo = Form.useWatch('flow_no', form);

    const saleChange = async (info: ObjType) => {
        try {
            setSelectedSale(info);
            if (info) {
                form.setFieldValue('depart', info.dept_name);
                form.setFieldValue('storage_code', '');
            }
        } catch (error) {
            console.log(error);
        }
    };

    const transTime = (val: Date) => {
        return dayjs(val).format('YYYY-MM-DD');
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
            const formValues = form.getFieldsValue();
            if (formValues) {
                const res = await request.post(apiMap.saveCreditTask, {
                    datas: {
                        creditTask: {
                            ...baseInfo,
                            ...formValues,
                            id: targetId,
                            depart_id: selectedSale.dept_id,
                            // apply_user_id: selectedSale.id,
                            detail_id: '',
                            sampleorder_id: '',
                            proposaltask_id: '',
                            [selectedOrder.field]: selectedOrder.id,
                            contract_id: contractId,
                            credit_type: credit_type,
                            apply_user: selectedSale.user_name,
                            apply_credit_amount: +formValues.apply_credit_amount,
                            proposal_amount: +formValues.proposal_amount,
                            verif_date: transTime(formValues.verif_date),
                        },
                        node: 'apply',
                        remark: '',
                        flag: false,
                    },
                });
                const { status, msg } = res;
                if (status.value === 200) {
                    getDetailData([msg]);
                    message.success('保存成功');
                } else {
                    message.error(msg);
                }
            }
        } catch (error) {
            console.log(error);
        }
    };

    const getDetailData = async (ids: string[]) => {
        try {
            const { data, msg, status } = await request.post(apiMap.getTaskDetailInfo, {
                ids: ids,
                datas: {
                    node: 'apply',
                    subNode: 'pending',
                },
            });
            if (status.value === 200) {
                form.setFieldsValue({
                    ...data.baseInfo,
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

    return (
        <Form form={form} style={{ padding: '20px' }} layout="vertical">
            <Row>
                <Col span={5}>
                    <Form.Item label="申请单号" name="flow_no">
                        <Input disabled placeholder="系统自动生成" />
                    </Form.Item>
                </Col>

                <Col span={5} offset={1}>
                    <Form.Item
                        label={'所属销售'}
                        name={'apply_user_id'}
                        rules={[{ required: true, message: '请输入所属销售' }]}
                    >
                        <UserAllListByDeptNo
                            deptNos={[3]}
                            callback={saleChange}
                            disabled={page === 'saleCreditAmountApplyDetail'}
                        />
                    </Form.Item>
                </Col>

                <Col span={5} offset={1}>
                    <Form.Item label="用户部门" name="depart">
                        <Input disabled placeholder="自动带出" />
                    </Form.Item>
                </Col>

                <Col span={5} offset={1}>
                    <Form.Item
                        label="开题金额"
                        name="proposal_amount"
                        rules={[
                            {
                                required: true,
                                validator: (rule, value) => {
                                    if (credit_type === 0) {
                                        const v =
                                            typeof value === 'undefined' ? '' : value.toString().replace(/,/g, '');
                                        if (!v) {
                                            return Promise.reject('请输入开题金额！');
                                        } else if (!negativeDecimalNumRe.test(v)) {
                                            return Promise.reject('请输入正确的开题金额！');
                                        }
                                        return Promise.resolve();
                                    } else {
                                        if (!value && value !== 0) {
                                            return Promise.reject('开题金额不能为空');
                                        }
                                        return Promise.resolve();
                                    }
                                },
                                // message: credit_type === 0 ? '请输入开题金额' : '开题金额不能为空',
                            },
                        ]}
                    >
                        <Input
                            placeholder={credit_type === 0 ? '请输入开题金额' : '系统自动带出'}
                            disabled={type === 'view' || credit_type !== 0}
                        />
                    </Form.Item>
                </Col>

                <Col span={5}>
                    <Form.Item
                        label="申请信用金额"
                        name="apply_credit_amount"
                        rules={[
                            {
                                required: true,
                                validator: (rule, value) => {
                                    const v = typeof value === 'undefined' ? '' : value.toString().replace(/,/g, '');
                                    if (!v) {
                                        return Promise.reject('请输入申请信用金额！');
                                    } else if (!negativeDecimalNumRe.test(v)) {
                                        return Promise.reject('请输入正确的申请信用金额！');
                                    }
                                    return Promise.resolve();
                                },
                                // message: '请输入申请信用金额'
                            },
                        ]}
                    >
                        <Input placeholder="请输入申请信用金额" disabled={type === 'view'} />
                    </Form.Item>
                </Col>

                <Col span={5} offset={1}>
                    <Form.Item
                        label="预计核销日期"
                        name="verif_date"
                        rules={[{ required: true, message: '请选择预计核销日期' }]}
                    >
                        <DatePicker
                            placeholder="请选择预计核销日期"
                            style={{ width: '100%' }}
                            disabled={type === 'view'}
                        />
                    </Form.Item>
                </Col>

                {credit_type === 0 && (
                    <Col span={5} offset={1}>
                        <Form.Item
                            label="入库单号"
                            name="storage_code"
                            rules={[{ required: true, message: '请选择入库单号!' }]}
                        >
                            <StorageCodeModal
                                employee_id={selectedSale?.id}
                                disabled={type === 'view'}
                                onChange={(storage_code: string, data?: ObjType) => {
                                    setSelectedOrder((preValue: ObjType) => {
                                        return { ...preValue, code: storage_code, id: data?.id };
                                    });
                                }}
                            />
                        </Form.Item>
                    </Col>
                )}
                {credit_type !== 0 && (
                    <Col span={5} offset={1}>
                        <Form.Item
                            label="开题单号"
                            name="task_code"
                            rules={[{ required: true, message: '请输入开题单号!' }]}
                        >
                            <ProposalTaskCodeModal
                                employee_id={selectedSale?.id}
                                disabled={type === 'view'}
                                onChange={(value: string, record?: ObjType) => {
                                    setSelectedOrder((preValue: ObjType) => {
                                        return { ...preValue, code: value, id: record?.id };
                                    });
                                    form.setFieldsValue({
                                        proposal_amount: record?.proposal_amount,
                                    });
                                }}
                            />
                        </Form.Item>
                    </Col>
                )}

                <Col span={24}>
                    <Form.Item
                        label="申请原因"
                        name="apply_reason"
                        rules={[{ required: true, message: '请输入申请原因!' }]}
                    >
                        <Input.TextArea placeholder="请输入申请原因" disabled={type === 'view'} />
                    </Form.Item>
                </Col>

                <Col span={24}>
                    <Form.Item label="附件" rules={[{ required: true, message: '请上传附件!' }]}>
                        <FilesLocalUpload id={flowNo} path={'pms.credit.apply'} onChange={saveForm} />
                    </Form.Item>
                </Col>
            </Row>
        </Form>
    );
};

export default Index;
