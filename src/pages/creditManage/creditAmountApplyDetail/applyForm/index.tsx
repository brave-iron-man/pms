import React, { useEffect, useState } from 'react';
import { Form, Input, Row, Col, DatePicker, FormInstance, message } from 'antd';
import { creditManageStore } from '@/stores';
import StorageCodeModal from './storageCodeModal';
import ProposalTaskCodeModal from './proposaltaskCodeModal';
import FilesLocalUpload from '@/components/filesLocalUpload';
import request, { apiMap } from '@/server';
import { getItem } from '@/utils/tools';
import UserAllListByDeptNo from '@/components/userAllListByDeptNo';

interface IProps {
    form: FormInstance;
    baseInfo: ObjType;
    selectedSale: ObjType;
    setSelectedOrder: (value: ObjType) => void;
    setSelectedSale: (value: ObjType) => void;
}

interface IOptionType {
    label: string;
    value: string;
}

const Index: React.FC<IProps> = (props) => {
    const { form, baseInfo, setSelectedOrder, selectedSale, setSelectedSale } = props;
    const { creditAmountApplyDetail } = creditManageStore;
    const { credit_type } = creditAmountApplyDetail;
    const [salesOption, setSalesOption] = useState<IOptionType[]>([]);

    const [employeeData, setEmployeeData] = useState<ObjType[]>([]);
    const [flowNo, setFlowNo] = useState<string>('');
    const getSalesData = async () => {
        try {
            const user = await getItem('userStore');
            const { data, status } = await request.post(apiMap.getEmployeeInfo, {
                id: user?.userInfo?.id,
            });
            if (status.value === 200) {
                const salesArr = data.map((item: ObjType) => {
                    return {
                        value: item.user_name,
                        label: item.user_name,
                    };
                });
                setEmployeeData(data);
                setSalesOption(salesArr);
            }
        } catch (error) {
            console.log(error);
        }
    };
    const saleChange = async (info: ObjType) => {
        try {
            setSelectedSale(info);
            if (info) {
                form.setFieldValue('depart', info.dept_name);
            }
        } catch (error) {
            console.log(error);
        }
    };
    //   const saleChange = async (id: string, info?: ObjType) => {
    //   try {
    //     setSelectedSale({ id, ...info });
    //     if (info) {
    //       form.setFieldValue("depart", info.dept_name);
    //     }
    //   } catch (error) {
    //     console.log(error);
    //   }
    // };

    useEffect(() => {
        getSalesData();
    }, [baseInfo?.apply_user_id]);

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
                        name={'apply_user'}
                        rules={[{ required: true, message: '请输入所属销售' }]}
                    >
                        <UserAllListByDeptNo deptNo={3} callback={saleChange} />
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
                                message: credit_type === 0 ? '请输入开题金额' : '开题金额不能为空',
                            },
                        ]}
                    >
                        <Input
                            placeholder={credit_type === 0 ? '请输入开题金额' : '系统自动带出'}
                            disabled={creditAmountApplyDetail.type === 'view' || credit_type !== 0}
                        />
                    </Form.Item>
                </Col>

                <Col span={5}>
                    <Form.Item
                        label="申请信用金额"
                        name="apply_credit_amount"
                        rules={[{ required: true, message: '请输入申请信用金额' }]}
                    >
                        <Input placeholder="请输入申请信用金额" disabled={creditAmountApplyDetail.type === 'view'} />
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
                            disabled={creditAmountApplyDetail.type === 'view'}
                        />
                    </Form.Item>
                </Col>

                {credit_type !== 1 && (
                    <Col span={5} offset={1}>
                        <Form.Item
                            label="入库单号"
                            name="storage_code"
                            rules={[{ required: true, message: '请选择入库单号!' }]}
                        >
                            <StorageCodeModal
                                employee_id={selectedSale?.id}
                                disabled={creditAmountApplyDetail.type === 'view'}
                                onChange={(value: string, id?: string) => {
                                    setSelectedOrder((preValue: ObjType) => {
                                        return { ...preValue, code: value, id };
                                    });
                                }}
                            />
                        </Form.Item>
                    </Col>
                )}
                {credit_type === 1 && (
                    <Col span={5} offset={1}>
                        <Form.Item
                            label="开题单号"
                            name="task_code"
                            rules={[{ required: true, message: '请输入开题单号!' }]}
                        >
                            <ProposalTaskCodeModal
                                employee_id={selectedSale?.id}
                                disabled={creditAmountApplyDetail.type === 'view'}
                                onChange={(value: string, id?: string) => {
                                    setSelectedOrder((preValue: ObjType) => {
                                        return { ...preValue, code: value, id };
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
                        <Input.TextArea
                            placeholder="请输入申请原因"
                            disabled={creditAmountApplyDetail.type === 'view'}
                        />
                    </Form.Item>
                </Col>

                <Col span={24}>
                    <Form.Item label="附件" rules={[{ required: true, message: '请上传附件!' }]}>
                        <FilesLocalUpload id={flowNo} path={'pms.credit.apply'} />
                    </Form.Item>
                </Col>
            </Row>
        </Form>
    );
};

export default Index;
