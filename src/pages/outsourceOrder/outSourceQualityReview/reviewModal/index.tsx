import React, { Component } from 'react';
import { Form, Row, Col, Select, Input } from 'antd';
import { BaseModal } from '@/uiComponents';

interface Props {
    open: boolean;
    setOpen: (value: boolean) => void;
    list: (value: Record<string, string>) => void;
}
const Index = ({ open, setOpen, list }: Props) => {
    const [form] = Form.useForm();

    const handleOk = () => {
        form.validateFields().then((datas) => {
            list(datas);
            setOpen(false);
        });
    };

    return (
        <BaseModal
            open={open}
            title={'审核操作'}
            titleIcon={'icon-c_zengzhishenhe'}
            onCancel={() => setOpen(false)}
            onOk={handleOk}
        >
            <Form form={form} layout="vertical" clearOnDestroy={true}>
                <Row>
                    <Col span={24}>
                        <Form.Item name="result" label="质检结果">
                            <Select
                                placeholder="请选择委外单位"
                                options={[
                                    { label: '合格', value: '合格' },
                                    { label: '部分合格', value: '部分合格' },
                                    { label: '不合格', value: '不合格' },
                                ]}
                            />
                        </Form.Item>
                    </Col>
                    <Col span={24}>
                        <Form.Item name="remark" label="备注">
                            <Input.TextArea />
                        </Form.Item>
                    </Col>
                </Row>
            </Form>
        </BaseModal>
    );
};
export default Index;
