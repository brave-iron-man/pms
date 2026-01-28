import React, { Component } from 'react';
import { Row, Col, Form, Input, InputNumber, Select, DatePicker, FormInstance, SelectProps } from 'antd';
import { getOutsourceData } from './data';

const typeMap: Record<string, React.FC> = {
    input: Input,
    number: InputNumber,
    select: Select,
    search: Input.Search,
    textarea: Input.TextArea,
    time: DatePicker,
};

interface Props {
    webOperateType: number;
    outsourceType: number;
    proposalType: number;
    analyzeTodoType: number;
    isOutsource: boolean;
    disabled: boolean;
}

const Index = ({ webOperateType, proposalType, analyzeTodoType, isOutsource, outsourceType, disabled }: Props) => {
    return (
        <Row gutter={16}>
            {getOutsourceData({ webOperateType, proposalType, analyzeTodoType, isOutsource, outsourceType }).map(
                (item: ObjType) => {
                    const { type, props, span, isSubmit, ...rest } = item;
                    const Com = typeMap[type];
                    const customDisabled = disabled || props.disabled;
                    return (
                        <Col span={span || 6} key={item.name}>
                            <Form.Item label={item.label} {...rest}>
                                <Com {...props} disabled={customDisabled} />
                            </Form.Item>
                        </Col>
                    );
                }
            )}
        </Row>
    );
};
export default Index;
