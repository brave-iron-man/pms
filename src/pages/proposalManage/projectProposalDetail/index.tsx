import React, { useRef, Fragment } from 'react';
import { Form, Row, Col, Input, Select, InputNumber } from 'antd';
import Collapse from '@/components/collapse';
import HeaderDetail from '@/components/headerDetail';
import Button from './button';
import SubProjectTable from './subProjectTable';
import { headerStyle, contractData, subProjectData, collapseStyle } from './data';

const typeMap: ObjType = {
    input: Input,
    select: Select,
    inputNumber: InputNumber,
    textarea: Input.TextArea,
};
const Index = () => {
    const [form] = Form.useForm();
    const subProjectRef = useRef<ObjType>(null);

    return (
        <div className="detail-container">
            <HeaderDetail title="开题单详情" containerStyle={headerStyle}>
                <Button />
            </HeaderDetail>
            <Form form={form} layout="vertical" wrapperCol={{ span: 23 }}>
                <Collapse
                    defaultActiveKey={['1', '2']}
                    items={[
                        {
                            key: '1',
                            label: '合同信息',
                            style: collapseStyle,
                            children: (
                                <Row>
                                    {contractData.map((item) => {
                                        const { props, ...rest } = item;
                                        return (
                                            <Col span={6} key={item.name}>
                                                <Form.Item {...rest}>
                                                    <Input {...props} disabled={true} />
                                                </Form.Item>
                                            </Col>
                                        );
                                    })}
                                </Row>
                            ),
                        },
                        {
                            key: '2',
                            label: '子项目信息',
                            style: collapseStyle,
                            children: (
                                <Fragment>
                                    <Row>
                                        {subProjectData.map((item) => {
                                            const { props, ...rest } = item;
                                            return (
                                                <Col span={6} key={item.name}>
                                                    <Form.Item {...rest}>
                                                        <Input {...props} disabled={true} />
                                                    </Form.Item>
                                                </Col>
                                            );
                                        })}
                                    </Row>
                                    <SubProjectTable ref={subProjectRef} />
                                </Fragment>
                            ),
                        },
                    ]}
                />
            </Form>
        </div>
    );
};
export default Index;
