import React, { Fragment, useEffect, useState } from 'react';
import { FormInstance, Form, Row, Col, Input, InputNumber, Select, message } from 'antd';
import FilesUpload from '@/components/filesLocalUpload';
import UserAllListByName from '../userAllListByName';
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
    setSaleManRest: (data: ObjType) => void;
};

const Index = ({ page, totalAmount, activeKey, setSaleManRest, incrementInfoRest }: Props) => {
    // const [saleDept, setSaleDept] = useState<ObjType[]>([]);

    // useEffect(() => {
    //     form.getFieldValue('sale_man_id') && getEmployeeInfo();
    // }, [form.getFieldValue('sale_man_id')]);
    // const getEmployeeInfo = async () => {
    //     const { data, status, msg } = await request.post(apiMap.getEmployeeInfo, {
    //         id: form.getFieldValue('sale_man_id'),
    //     });
    //     if (status.value === 200) {
    //         const arr: ObjType[] = [];
    //         data.forEach((item: ObjType) => {
    //             arr.push({
    //                 ...item,
    //                 label: item.dept_name,
    //                 value: item.dept_id,
    //             });
    //         });

    //         setSaleDept(arr);
    //         // 防止从增值管理进入详情时销售可能有多个部门，这个时候部门只能手动选择
    //         if (data.length && data.length < 2) {
    //             form.setFieldsValue({
    //                 ...form.getFieldsValue(),
    //                 sale_dept_id: data[0].dept_id,
    //             });
    //             setSaleManRest({
    //                 sale_man: data[0].user_name,
    //                 sale_dept: data[0].dept_name,
    //             });
    //         }
    //     } else {
    //         message.error(msg);
    //     }
    // };

    // // 部门事件
    // const onchange = (value: string) => {
    //     const item = saleDept.find((item) => item.value === value);
    //     setSaleManRest({
    //         sale_man: item?.user_name,
    //         sale_dept: item?.dept_name,
    //     });
    // };

    return (
        <Row>
            <Col span={6}>
                <Form.Item label="申请单号" name="flow_no">
                    <Input placeholder="自动生成" disabled />
                </Form.Item>
            </Col>
            <Col span={6}>
                <Form.Item label="申请人员" name="insert_username" dependencies={['sale_man_id']}>
                    <Input placeholder="申请人员" disabled />
                </Form.Item>
            </Col>
            <Col span={6}>
                {/* 代表申请人所属部门 */}
                <Form.Item
                    label="所属部门"
                    name="insert_dept"
                    // rules={[
                    //     {
                    //         required: true,
                    //         message: '请选择所属部门',
                    //     },
                    // ]}
                >
                    <Input placeholder="所属部门" disabled />
                    {/* <Select
                        options={saleDept}
                        placeholder="所属部门"
                        disabled={getDisabled(page, activeKey)}
                        onChange={onchange}
                    /> */}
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
                    <UserAllListByName setData={setSaleManRest} disabled={getDisabled(page, activeKey)} />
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
                                            // } else if (value < 0) {
                                            //     return Promise.reject('申请增值比例不能小于0');
                                            // } else if (value > 100) {
                                            //     return Promise.reject('申请增值比例不能大于100');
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
                                        if (!value && value !== 0) {
                                            return Promise.reject('请输入申请增值金额');
                                            // } else if (value < 0) {
                                            //     return Promise.reject('申请增值金额不能小于0');
                                        } else if (value > totalAmount) {
                                            return Promise.reject('申请增值金额不能大于合同金额');
                                        } else if (!decimalNumRe.test(value)) {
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
                                            // } else if (value < 0) {
                                            //     return Promise.reject('申请增值变更比例不能小于0');
                                            // } else if (value > 100) {
                                            //     return Promise.reject('申请增值变更比例不能大于100');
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
                                        if (!value && value !== 0) {
                                            return Promise.reject('请输入申请增值变更金额');
                                            // } else if (value < 0) {
                                            //     return Promise.reject('申请增值变更金额不能小于0');
                                        } else if (value > totalAmount) {
                                            return Promise.reject('申请增值变更金额不能大于合同金额');
                                        } else if (!decimalNumRe.test(value)) {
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
