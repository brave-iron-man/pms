import React, { Component } from 'react';
import { Form, Row, Col, Input, Table } from 'antd';
import HeaderDetail from '@/components/headerDetail';
import Collapse from '@/components/collapse';
import Button from '@/pages/receivableManage/components/reviewButton';
import { projectColumns, invoiceColumns, marginBottom } from './data';

const Index = () => {
    return (
        <div className="detail-container">
            <HeaderDetail title="坏账审核详情">
                <Button disabled={false} selectedRowKeys={[]} list={() => {}} />
            </HeaderDetail>
            <Collapse
                defaultActiveKey={['1', '2', '3']}
                items={[
                    {
                        key: '1',
                        label: '申请内容',
                        children: (
                            <Form layout="vertical" wrapperCol={{ span: 23 }}>
                                <Row>
                                    <Col span={6}>
                                        <Form.Item label="申请单号">
                                            <Input disabled />
                                        </Form.Item>
                                    </Col>
                                    <Col span={6}>
                                        <Form.Item label="所属销售">
                                            <Input disabled />
                                        </Form.Item>
                                    </Col>
                                    <Col span={6}>
                                        <Form.Item label="用户部门">
                                            <Input disabled />
                                        </Form.Item>
                                    </Col>
                                    <Col span={6}>
                                        <Form.Item label="申请坏账金额">
                                            <Input disabled />
                                        </Form.Item>
                                    </Col>
                                    <Col style={{ width: '100%' }}>
                                        <Form.Item label="申请原因">
                                            <Input.TextArea disabled />
                                        </Form.Item>
                                    </Col>
                                </Row>
                            </Form>
                        ),
                        style: marginBottom,
                    },
                    {
                        key: '2',
                        label: '坏账项目列表',
                        children: (
                            <Table
                                columns={projectColumns}
                                dataSource={[]}
                                pagination={false}
                                scroll={{ x: 2400, y: 600 }}
                            />
                        ),
                        style: marginBottom,
                    },
                    {
                        key: '3',
                        label: '发票坏账列表',
                        children: (
                            <Table
                                columns={invoiceColumns}
                                dataSource={[]}
                                pagination={false}
                                scroll={{ x: 2400, y: 600 }}
                            />
                        ),
                    },
                ]}
            />
        </div>
    );
};
export default Index;
