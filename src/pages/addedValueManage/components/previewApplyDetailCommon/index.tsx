import React, { Component } from 'react';
import { Form, Row, Col, Input, Table, Select } from 'antd';
import { BaseButton } from '@/uiComponents';
import HeaderDetial from '@/components/headerDetail';
import Collapse from '@/pages/addedValueManage/components/collapse';
import FilesUpload from '@/components/filesUpload';
import { contractColumns, writeOffColumns, proposalColumns } from './data';
const marginBottom = { marginBottom: 24 };
const Index = () => {
    const [form] = Form.useForm();
    return (
        <div className="detail-container">
            <HeaderDetial title="增值启用申请详情">
                <BaseButton type="success" icon="icon-save" style={{ marginRight: 16 }}>
                    保存
                </BaseButton>
                <BaseButton type="cancel" icon="icon-submitc">
                    提交
                </BaseButton>
            </HeaderDetial>
            <Collapse
                defaultActiveKey={['1', '2', '3', '4']}
                items={[
                    {
                        key: '1',
                        label: '申请内容',
                        children: (
                            <Form form={form} layout="vertical">
                                <Row gutter={22}>
                                    <Col span={6} className="gutter-row">
                                        <Form.Item label="申请单号" name="apply_code">
                                            <Input placeholder="请输入申请单号" disabled />
                                        </Form.Item>
                                    </Col>
                                    <Col span={6} className="gutter-row">
                                        <Form.Item
                                            label="所属销售"
                                            name="apply_name"
                                            rules={[{ required: true, message: '请选择所属销售' }]}
                                        >
                                            <Select options={[]} placeholder="请选择所属销售" />
                                        </Form.Item>
                                    </Col>
                                    <Col span={6} className="gutter-row">
                                        <Form.Item label="所属部门" name="part">
                                            <Input placeholder="请输入所属部门" disabled />
                                        </Form.Item>
                                    </Col>
                                    <Col span={6} className="gutter-row">
                                        <Form.Item
                                            label="申请增值启用比例 "
                                            name="applyRatio"
                                            rules={[{ required: true, message: '请输入申请增值启用比例' }]}
                                        >
                                            <Input placeholder="请输入申请增值启用比例" />
                                        </Form.Item>
                                    </Col>
                                    <Col span={6} className="gutter-row">
                                        <Form.Item
                                            label="申请增值启用金额 "
                                            name="applyAmount"
                                            rules={[{ required: true, message: '申请增值启用金额' }]}
                                        >
                                            <Input placeholder="请输入申请增值启用金额 " />
                                        </Form.Item>
                                    </Col>
                                </Row>
                                <Row>
                                    <Form.Item
                                        label="备注 "
                                        name="remark"
                                        style={{ width: '100%' }}
                                        rules={[{ required: true, message: '请输入备注' }]}
                                    >
                                        <Input.TextArea placeholder="请输入备注" />
                                    </Form.Item>
                                </Row>
                                <Row>
                                    <Form.Item label="附件" name="file" valuePropName="items" style={{ width: '100%' }}>
                                        <FilesUpload form={form} formKey="files" />
                                    </Form.Item>
                                </Row>
                            </Form>
                        ),
                        style: marginBottom,
                    },
                    {
                        key: '2',
                        label: '合同列表',
                        children: (
                            <Table
                                columns={contractColumns}
                                dataSource={[]}
                                pagination={false}
                                scroll={{ x: 2200, y: 500 }}
                            />
                        ),
                        style: marginBottom,
                    },
                    {
                        key: '3',
                        label: '发票核销列表',
                        children: (
                            <Table
                                columns={writeOffColumns}
                                dataSource={[]}
                                pagination={false}
                                scroll={{ x: 1800, y: 500 }}
                            />
                        ),
                        style: marginBottom,
                    },
                    {
                        key: '4',
                        label: '合同开题列表',
                        children: (
                            <Table
                                columns={proposalColumns}
                                dataSource={[]}
                                pagination={false}
                                scroll={{ x: 1800, y: 500 }}
                            />
                        ),
                    },
                ]}
            />
        </div>
    );
};
export default Index;
