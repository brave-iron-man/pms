import React, { Fragment, useEffect, useState } from 'react';
import { FormInstance, Form, Row, Col, Input, InputNumber, Select, message } from 'antd';
import FilesUpload from '@/components/filesLocalUpload';
import UserAllListByName from '@/components/userAllListByUserDeptForm';
import { decimalNumRe } from '@/utils/regular';
import { getNumThousandth, getAmountThousandth } from '@/utils/tools';
import request, { apiMap } from '@/server';

const getDisabled = (page: string, activeKey: string) => {
    return (
        ((page === 'apply' || page === 'changeApply') && activeKey === '0') ||
        page === 'review' ||
        page === 'changeReview'
    );
};

type Props = {
    totalAmount: number;
    activeKey: string;
    page: string;
    incrementInfoRest: ObjType;
    setSaleManInfo: (data: ObjType) => void;
};

const Index = ({ page, totalAmount, activeKey, setSaleManInfo, incrementInfoRest }: Props) => {
    return (
        <Row>
            <Col span={6}>
                <Form.Item label="申请单号" name="flow_no">
                    <Input placeholder="系统自动生成" disabled />
                </Form.Item>
            </Col>
            <Col span={6}>
                <Form.Item
                    label="申请人员"
                    name="insert_username"
                    rules={[
                        {
                            required: true,
                            message: '申请人员',
                        },
                    ]}
                >
                    <Input placeholder="申请人员" disabled />
                </Form.Item>
            </Col>
            <Col span={6}>
                {/* 代表申请人所属部门 */}
                <Form.Item label="所属部门" name="insert_dept">
                    <Input placeholder="所属部门" disabled />
                </Form.Item>
            </Col>
            <Col span={6}>
                <Form.Item
                    label="合同所属销售"
                    name="sale_man_id"
                    valuePropName="value"
                    rules={[
                        {
                            required: true,
                            message: '请选择合同所属销售',
                        },
                    ]}
                >
                    <UserAllListByName setUserInfo={setSaleManInfo} disabled={getDisabled(page, activeKey)} />
                </Form.Item>
            </Col>
            {((page === 'data' && activeKey !== '1') || page == 'apply' || page === 'review') && (
                <Fragment>
                    <Col span={6}>
                        <Form.Item
                            label="申请增值启用比例"
                            name="increment_ratio"
                            rules={[
                                {
                                    required: true,
                                    validator: (rule, value) => {
                                        if (!value && value !== 0) {
                                            return Promise.reject('请输入申请增值比例');
                                        } else if (!decimalNumRe.test(value.toString())) {
                                            return Promise.reject('请输入正确的申请增值比例');
                                        }
                                        return Promise.resolve();
                                    },
                                },
                            ]}
                        >
                            <InputNumber
                                min={0}
                                max={100}
                                step={1}
                                addonAfter="%"
                                style={{ width: '100%' }}
                                placeholder="请输入申请增值比例"
                                disabled={
                                    page === 'data' || (page === 'apply' && activeKey === '-1')
                                        ? incrementInfoRest.sub_type === 1
                                        : getDisabled(page, activeKey)
                                }
                            />
                        </Form.Item>
                    </Col>
                    <Col span={6}>
                        <Form.Item
                            label="申请增值启用金额"
                            name="increment_amount"
                            rules={[
                                {
                                    required: true,
                                    validator: (rule, value) => {
                                        const v =
                                            typeof value === 'string' ? value.replace(/,/g, '') : value?.toString();
                                        if (!v) {
                                            return Promise.reject('请输入申请增值金额');
                                        } else if (v > totalAmount) {
                                            return Promise.reject('申请增值金额不能大于合同金额');
                                        } else if (!decimalNumRe.test(v)) {
                                            return Promise.reject('请输入正确格式的申请增值金额');
                                        }
                                        return Promise.resolve();
                                    },
                                },
                            ]}
                        >
                            <InputNumber
                                min={0}
                                step={0.01}
                                style={{ width: '100%' }}
                                formatter={(value) => getAmountThousandth({ value })}
                                parser={(value: string = '') => Number(value.replace(/,/g, ''))}
                                placeholder="请输入申请增值金额"
                                disabled={getDisabled(page, activeKey)}
                            />
                        </Form.Item>
                    </Col>
                </Fragment>
            )}

            {((page === 'data' && activeKey === '1') || page === 'changeApply' || page === 'changeReview') && (
                <Fragment>
                    <Col span={6}>
                        <Form.Item label="原增值比例" name="old_increment_ratio">
                            <Input placeholder="原增值比例" disabled addonAfter="%" />
                        </Form.Item>
                    </Col>
                    <Col span={6}>
                        <Form.Item label="原增值金额" name="old_increment_amount">
                            <Input placeholder="原增值金额" disabled />
                        </Form.Item>
                    </Col>
                    <Col span={6}>
                        <Form.Item
                            label="申请增值变更比例"
                            name="increment_ratio"
                            rules={[
                                {
                                    required: true,
                                    validator: (rule, value) => {
                                        if (!value && value !== 0) {
                                            return Promise.reject('请输入申请增值变更比例');
                                        } else if (!decimalNumRe.test(value)) {
                                            return Promise.reject('请输入正确的申请增值变更比例');
                                        }
                                        return Promise.resolve();
                                    },
                                },
                            ]}
                        >
                            <InputNumber
                                min={0}
                                max={100}
                                step={1}
                                addonAfter="%"
                                style={{ width: '100%' }}
                                placeholder="请输入申请增值变更比例"
                                disabled={getDisabled(page, activeKey)}
                            />
                        </Form.Item>
                    </Col>
                    <Col span={6}>
                        <Form.Item
                            label="申请增值变更金额 "
                            name="increment_amount"
                            rules={[
                                {
                                    required: true,
                                    validator: (rule, value) => {
                                        const v =
                                            typeof value === 'string' ? value.replace(/,/g, '') : value?.toString();
                                        if (!v) {
                                            return Promise.reject('请输入申请增值变更金额');
                                        } else if (v > totalAmount) {
                                            return Promise.reject('申请增值变更金额不能大于合同金额');
                                        } else if (!decimalNumRe.test(v)) {
                                            return Promise.reject('请输入正确格式的申请增值变更金额');
                                        }
                                        return Promise.resolve();
                                    },
                                },
                            ]}
                        >
                            <InputNumber
                                min={0}
                                step={0.01}
                                style={{ width: '100%' }}
                                formatter={(value) => getAmountThousandth({ value })}
                                parser={(value: string = '') => Number(value.replace(/,/g, ''))}
                                placeholder="请输入申请增值变更金额"
                                disabled={getDisabled(page, activeKey)}
                            />
                        </Form.Item>
                    </Col>
                </Fragment>
            )}
            <Col span={24}>
                <Form.Item
                    label="申请原因 "
                    name="reason"
                    style={{ width: '100%' }}
                    rules={[{ required: true, message: '请输入申请原因' }]}
                >
                    <Input.TextArea placeholder="请输入申请原因" disabled={getDisabled(page, activeKey)} />
                </Form.Item>
            </Col>
            <Col span={24}>
                <Form.Item label="附件" name="fileInfo" valuePropName="fileInfo" style={{ width: '100%' }}>
                    <FilesUpload disabled={getDisabled(page, activeKey)} />
                </Form.Item>
            </Col>
        </Row>
    );
};

export default Index;
