import { Form, Row, Col, Input, InputNumber, FormInstance } from 'antd';
import FilesLocalUpload from '@/components/filesLocalUpload';
import UserAllListByDeptNo from '@/components/userAllListByDeptNo';
import { decimalNumRe } from '@/utils/regular';
import { getNumThousandth, getAmountThousandth } from '@/utils/tools';
import React from 'react';

const getDisabled = (type: string, activeKey: string) => {
    return !(type === 'create' || (type === 'apply' && activeKey === '0'));
};
interface Props {
    type: string;
    module: string;
    form: FormInstance;
    activeKey: string;
    setContractSelectedRowKeys: (value: React.Key[]) => void;
    setInvoiceSelectedRowKeys: (value: React.Key[]) => void;
    setContractData: (value: ObjType[]) => void;
    setInvoiceData: (value: ObjType[]) => void;
    setSaleNameInfo: (value: ObjType) => void;
}
const Index = ({
    form,
    type,
    module,
    activeKey,
    setContractSelectedRowKeys,
    setInvoiceSelectedRowKeys,
    setSaleNameInfo,
    setContractData,
    setInvoiceData,
}: Props) => {
    const saleNameInfoChange = (data: ObjType) => {
        form.setFieldsValue({
            ...form.getFieldsValue(),
            dept_name: data.dept_name,
        });
        setSaleNameInfo(data);
        setContractData([]);
        setInvoiceData([]);
        setContractSelectedRowKeys([]);
        setInvoiceSelectedRowKeys([]);
    };

    return (
        <Form form={form} layout="vertical" wrapperCol={{ span: 24 }}>
            <Row gutter={16}>
                <Col span={6}>
                    <Form.Item label="申请单号" name="application_code">
                        <Input disabled placeholder="系统自动生成" />
                    </Form.Item>
                </Col>
                <Col span={6}>
                    <Form.Item
                        label="所属销售"
                        name="sale_id"
                        valuePropName="value"
                        rules={[
                            {
                                required: true,
                                message: '请选择所属销售',
                            },
                        ]}
                    >
                        <UserAllListByDeptNo
                            isRandom={false}
                            deptNos={[3]}
                            callback={saleNameInfoChange}
                            disabled={module === 'sale' || getDisabled(type, activeKey)}
                        />
                    </Form.Item>
                </Col>
                <Col span={6}>
                    <Form.Item label="用户部门" name="dept_name">
                        <Input placeholder="用户部门" disabled />
                    </Form.Item>
                </Col>
                <Col span={6}>
                    <Form.Item
                        label="申请坏账金额"
                        name="bad_debt_amount"
                        rules={[
                            {
                                required: true,
                                validator: (rule, value) => {
                                    const v = typeof value === 'string' ? value.replace(/,/g, '') : value?.toString();
                                    if (!v) {
                                        return Promise.reject('请输入申请坏账金额');
                                    } else if (!decimalNumRe.test(v)) {
                                        return Promise.reject('请输入正确格式的申请坏账金额');
                                    }
                                    return Promise.resolve();
                                    // if (!value && value !== 0) {
                                    //     return Promise.reject('请输入申请坏账金额');
                                    // }
                                    // // else if (value < 0) {
                                    // //     return Promise.reject('申请坏账金额不能小于0');
                                    // // } else if (!decimalNumRe.test(value.toString())) {
                                    // //     return Promise.reject('请输入正确格式的申请坏账金额');
                                    // // }
                                    // return Promise.resolve();
                                },
                            },
                        ]}
                    >
                        <InputNumber
                            min={0}
                            step={0.01}
                            disabled={getDisabled(type, activeKey)}
                            style={{ width: '100%' }}
                            placeholder="请输入申请坏账金额"
                            formatter={(value) => getAmountThousandth({ value })}
                            parser={(value: string = '') => Number(value.replace(/,/g, ''))}
                        />
                    </Form.Item>
                </Col>
                <Col span={24}>
                    <Form.Item label="申请原因" name="reason" rules={[{ required: true, message: '请输入申请原因' }]}>
                        <Input.TextArea disabled={getDisabled(type, activeKey)} placeholder="请输入申请原因" />
                    </Form.Item>
                </Col>
                <Col span={24}>
                    <Form.Item label="附件" name="fileInfo" valuePropName="fileInfo">
                        <FilesLocalUpload
                            disabled={(type === 'apply' && activeKey === '1') || type === 'review'}
                            // disabled={(type === 'apply' || type === 'review') && activeKey === '1'}
                            fileType="allFiles"
                        />
                    </Form.Item>
                </Col>
            </Row>
        </Form>
    );
};
export default Index;
