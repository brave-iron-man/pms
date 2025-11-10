import { useEffect } from 'react';
import { Form, Row, Col, Select, Input } from 'antd';
import { BaseModal } from '@/uiComponents';
import { userStore } from '@/stores';

interface Props {
    type?: string;
    open: boolean;
    setOpen: (value: boolean) => void;
    data: any;
    list: (value: Record<string, string>) => void;
}
const Index = ({ open, setOpen, list, data, type }: Props) => {
    const [form] = Form.useForm();

    useEffect(() => {
        form.setFieldsValue({
            ...data,
            user_name: userStore?.userInfo?.user_name,
            type: type === '返样费' ? 1 : 4,
        });
    }, [data]);

    const handleOk = () => {
        form.validateFields().then((datas) => {
            list({
                type: datas.type,
                sample_bath: datas.sample_bath,
                proposal_amount: datas.proposal_amount,
                close_amount: datas.close_amount,
                customer_name: datas.customer_name,
                customer_unit: datas.customer_unit,
                reason: datas.reason,
            });
            setOpen(false);
        });
    };

    return (
        <BaseModal
            open={open}
            title={'样品费用减免申请'}
            titleIcon={'icon-c_zengzhishenhe'}
            onCancel={() => setOpen(false)}
            onOk={handleOk}
        >
            <Form form={form} layout="vertical" clearOnDestroy={true}>
                <Row gutter={20}>
                    <Col span={12}>
                        <Form.Item name="user_name" label="申请人">
                            <Input disabled />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item name="type" label="申请免费类型">
                            <Select
                                placeholder="请选择申请免费类型"
                                options={
                                    type === '返样费'
                                        ? [
                                              { label: '干冰费', value: 1 },
                                              { label: '快递费', value: 2 },
                                              { label: '干冰费+快递费', value: 3 },
                                          ]
                                        : [
                                              { label: '样品保存费-6个月', value: 4 },
                                              { label: '样品保存费-12个月', value: 5 },
                                          ]
                                }
                            />
                        </Form.Item>
                    </Col>
                    <Col span={24}>
                        <Form.Item name="sample_bath" label="订单号">
                            <Input disabled />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item name="" label={type === '返样费' ? '返样批次号' : '申请批次号'}>
                            <Input disabled />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item name="proposal_amount" label="开题单总金额">
                            <Input disabled />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item name="close_amount" label="结题总金额">
                            <Input disabled />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item name="customer_name" label="客户姓名">
                            <Input disabled />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item name="customer_unit" label="客户单位">
                            <Input disabled />
                        </Form.Item>
                    </Col>
                    <Col span={24}>
                        <Form.Item
                            name="reason"
                            label="申请理由"
                            rules={[{ required: true, message: '请填写申请理由' }]}
                        >
                            <Input.TextArea />
                        </Form.Item>
                    </Col>
                </Row>
            </Form>
        </BaseModal>
    );
};
export default Index;
