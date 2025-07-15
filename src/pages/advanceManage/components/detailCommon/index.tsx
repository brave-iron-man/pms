import React, { Component } from 'react';
import { Form, Input, Select, Row, Col, InputNumber } from 'antd';
import Button from './button';
import { formItems } from './data';
import styles from './index.module.scss';

const components: Record<string, any> = {
    input: Input,
    inputSearch: Input.Search,
    inputNumber: InputNumber,
    textarea: Input.TextArea,
    select: Select,
};
const Index = () => {
    const [form] = Form.useForm();
    return (
        <div className="detail-container">
            <div className={styles.header}>
                <div>垫款认领申请详情</div>
                <div>
                    <Button type="apply" />
                </div>
            </div>
            <Form form={form} wrapperCol={{ span: 22 }} layout="vertical" style={{ padding: 16 }}>
                <Row>
                    {formItems.map((item: Record<string, any>) => {
                        const { type, componentProps, span, ...rest } = item;
                        const Com = components[type];
                        return (
                            <Col span={span || 6} key={item.name}>
                                <Form.Item {...rest}>
                                    <Com {...componentProps} style={{ width: '100%' }} />
                                </Form.Item>
                            </Col>
                        );
                    })}
                </Row>
            </Form>
        </div>
    );
};
export default Index;
