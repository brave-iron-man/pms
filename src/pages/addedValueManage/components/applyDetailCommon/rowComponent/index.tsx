import React from 'react';
import { Form, Row, Col, Input, InputNumber } from 'antd';
import FilesUpload from '@/components/filesLocalUpload';
import { decimalNumRe } from '@/utils/regular';

type Props = {
    id: string;
    totalAmount: number;
    isAdvance?: boolean;
    activeKey: string;
    type: string;
};

const Index = ({ id, type, totalAmount, isAdvance, activeKey }: Props) => {
    return (
        <Row>
            <Col span={6}>
                <Form.Item label="申请单号" name="flow_no">
                    <Input placeholder="请输入申请单号" disabled />
                </Form.Item>
            </Col>
            <Col span={6}>
                <Form.Item label="申请人员" name="insert_username">
                    <Input placeholder="请输入申请人员" disabled />
                </Form.Item>
            </Col>
            <Col span={6}>
                <Form.Item label="所属部门" name="part">
                    <Input placeholder="请输入所属部门" disabled />
                </Form.Item>
            </Col>
            <Col span={6}>
                <Form.Item label="合同所属销售" name="sale_man">
                    <Input placeholder="请输入合同所属销售" disabled />
                </Form.Item>
            </Col>
            <Col span={6}>
                <Form.Item
                    label="申请增值启用比例"
                    name="increment_ratio"
                    rules={[
                        {
                            required: true,
                            validator: (rule, value) => {
                                if (!value) {
                                    return Promise.reject('请输入申请增值启用比例');
                                } else if (value < 0) {
                                    return Promise.reject('申请增值启用比例不能小于0');
                                } else if (value > 100) {
                                    return Promise.reject('申请增值启用比例不能大于100');
                                } else if (!decimalNumRe.test(value)) {
                                    return Promise.reject('请输入正确的申请增值启用比例');
                                }
                                return Promise.resolve();
                            },
                        },
                    ]}
                >
                    <Input
                        placeholder="请输入申请增值启用比例"
                        // disabled={type === 'data' ? !isAdvance : activeKey === '0'}
                    />
                    {/* <InputNumber
                        min={0}
                        max={100}
                        step={0.01}
                        addonAfter="%"
                        style={{ width: '100%' }}
                        placeholder="请输入申请增值启用比例"
                        disabled={type === 'data' ? !isAdvance : activeKey === '0'}
                    /> */}
                </Form.Item>
            </Col>
            <Col span={6}>
                <Form.Item
                    label="申请增值启用金额 "
                    name="increment_amount"
                    rules={[
                        {
                            required: true,
                            validator: (rule, value) => {
                                if (!value.toString()) {
                                    return Promise.reject('请输入申请增值启用金额');
                                } else if (value < 0) {
                                    return Promise.reject('申请增值启用金额不能小于0');
                                } else if (value > totalAmount) {
                                    return Promise.reject('申请增值启用金额不能大于合同金额');
                                } else if (value < 0 || value > totalAmount || !decimalNumRe.test(value)) {
                                    return Promise.reject('请输入正确格式的申请增值启用金额');
                                }
                                return Promise.resolve();
                            },
                        },
                    ]}
                >
                    <Input placeholder="请输入申请增值启用金额" disabled={type !== 'data' && activeKey === '0'} />
                    {/* <InputNumber
                        min={0}
                        max={totalAmount}
                        step={0.01}
                        style={{ width: '100%' }}
                        placeholder="请输入申请增值启用金额"
                        disabled={type === 'data' ? !isAdvance : activeKey === '0'}
                    /> */}
                </Form.Item>
            </Col>
            <Col span={24}>
                <Form.Item
                    label="申请原因 "
                    name="reason"
                    style={{ width: '100%' }}
                    rules={[{ required: true, message: '请输入申请原因' }]}
                >
                    <Input.TextArea placeholder="请输入申请原因" disabled={type !== 'data' && activeKey === '0'} />
                </Form.Item>
            </Col>
            <Col span={24}>
                <Form.Item label="附件" name="fileInfo" valuePropName="fileInfo" style={{ width: '100%' }}>
                    <FilesUpload
                        // id={id}
                        // path="pms.contract.increment"
                        disabled={type !== 'data' && activeKey === '0'}
                    />
                </Form.Item>
            </Col>
        </Row>
    );
};

export default Index;
