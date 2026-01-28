import React, { useState } from 'react';
import { BaseButton } from '@/uiComponents';
import { Col, Form, Input, Row, Select, Upload, DatePicker } from 'antd';
import { FormInstance } from 'antd/lib';

interface IProps {
    form: FormInstance;
}
const Index: React.FC<IProps> = (props) => {
    const { form } = props;
    // const [isRedo, setIsRedo] = useState<number>(form.getFieldValue("is_redo"));
    const isRedo = Form.useWatch('is_redo', form);

    return (
        <Form form={form} style={{ margin: '20px' }} layout={'vertical'}>
            <Row>
                <Col span={4}>
                    <Form.Item label="申请单号" name="application_code">
                        <Input disabled />
                    </Form.Item>
                </Col>

                <Col span={4} offset={1}>
                    <Form.Item label="所属销售" name="sale_name">
                        <Input disabled />
                    </Form.Item>
                </Col>

                <Col span={4} offset={1}>
                    <Form.Item label="用户部门" name="dept_name">
                        <Input disabled />
                    </Form.Item>
                </Col>

                <Col span={4} offset={1}>
                    <Form.Item label="核销单号" name="verification_no">
                        <Input disabled />
                    </Form.Item>
                </Col>

                <Col span={4} offset={1}>
                    <Form.Item label="合同编号" name="cancel_contract_code">
                        <Input disabled />
                    </Form.Item>
                </Col>

                <Col span={4}>
                    <Form.Item label="客户单位" name="cancel_customer_name">
                        <Input disabled />
                    </Form.Item>
                </Col>

                <Col span={4} offset={1}>
                    <Form.Item label="客户姓名" name="cancel_contact_name">
                        <Input disabled />
                    </Form.Item>
                </Col>

                <Col span={4} offset={1}>
                    <Form.Item label="发票号" name="cancel_invoice_no">
                        <Input disabled />
                    </Form.Item>
                </Col>

                <Col span={4} offset={1}>
                    <Form.Item label="收款单号" name="cancel_receipt_no">
                        <Input disabled />
                    </Form.Item>
                </Col>

                <Col span={4} offset={1}>
                    <Form.Item label="核销金额" name="cancel_amount">
                        <Input disabled />
                    </Form.Item>
                </Col>

                <Col span={4}>
                    <Form.Item label="核销日期" name="verification_date">
                        <DatePicker disabled style={{ width: '100%' }} />
                    </Form.Item>
                </Col>

                <Col span={4} offset={1}>
                    <Form.Item label="反核销金额" name="cancel_amount">
                        <Input disabled />
                    </Form.Item>
                </Col>

                <Col span={24}>
                    <Form.Item label="申请原因" name="reason">
                        <Input.TextArea disabled />
                    </Form.Item>
                </Col>
                {/* 再核销 */}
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
                    <Form.Item label="收款单再次核销" name="is_redo">
                        <Select
                            disabled
                            style={{ width: '100%' }}
                            // onChange={(value) => setIsRedo(value)}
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
                        <Form.Item label="合同编号" name="redo_contract_code">
                            <Input disabled />
                        </Form.Item>
                    </Col>

                    <Col span={4} offset={1}>
                        <Form.Item label="客户单位" name="redo_customer_name">
                            <Input disabled />
                        </Form.Item>
                    </Col>

                    <Col span={4} offset={1}>
                        <Form.Item label="客户姓名" name="redo_contact_name">
                            <Input disabled />
                        </Form.Item>
                    </Col>

                    <Col span={4} offset={1}>
                        <Form.Item label="发票号" name="redo_invoice_no">
                            <Input disabled />
                        </Form.Item>
                    </Col>

                    <Col span={4} offset={1}>
                        <Form.Item label="收款单号" name="cancel_receipt_no">
                            <Input disabled />
                        </Form.Item>
                    </Col>

                    <Col span={4}>
                        <Form.Item label="核销金额" name="redo_amount">
                            <Input disabled />
                        </Form.Item>
                    </Col>
                </Row>
            )}
        </Form>
    );
};

export default Index;
