import { Form, Row, Col, Input, InputNumber, FormInstance } from 'antd';
import FilesLocalUpload from '@/components/filesLocalUpload';
import { decimalNumRe } from '@/utils/regular';

interface Props {
    form: FormInstance;
    disabled: boolean;
}
const Index = ({ form, disabled }: Props) => {
    return (
        <Form form={form} layout="vertical" wrapperCol={{ span: 23 }}>
            <Row>
                <Col span={6}>
                    <Form.Item label="申请单号" name="application_code">
                        <Input disabled />
                    </Form.Item>
                </Col>
                <Col span={6}>
                    <Form.Item label="所属销售" name="sale_name">
                        <Input disabled />
                    </Form.Item>
                </Col>
                <Col span={6}>
                    <Form.Item label="用户部门" name="dept_name">
                        <Input disabled />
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
                                    if (!value.toSring()) {
                                        return Promise.reject('请输入申请坏账金额');
                                    } else if (value < 0) {
                                        return Promise.reject('申请坏账金额不能小于0');
                                    } else if (!decimalNumRe.test(value)) {
                                        return Promise.reject('请输入正确格式的请输入申请坏账金额');
                                    }
                                    return Promise.resolve();
                                },
                            },
                        ]}
                    >
                        <InputNumber min={0} step={0.01} disabled={disabled} style={{ width: '100%' }} />
                    </Form.Item>
                </Col>
                <Col span={24}>
                    <Form.Item label="申请原因" name="reason" rules={[{ required: true, message: '请输入申请原因' }]}>
                        <Input.TextArea disabled={disabled} />
                    </Form.Item>
                </Col>
                <Col span={24}>
                    <Form.Item label="附件" name="fileInfo" valuePropName="fileInfo">
                        <FilesLocalUpload disabled={disabled} />
                    </Form.Item>
                </Col>
            </Row>
        </Form>
    );
};
export default Index;
