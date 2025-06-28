import React from "react";
import { Form, Input, Button, Row, Col, Select, DatePicker } from "antd";

const Index: React.FC = () => {
  const [form] = Form.useForm();

  return (
    <Form
      form={form}
      labelCol={{ span: 10 }}
      wrapperCol={{ span: 14 }}
      style={{ marginTop: "16px" }}
      layout="horizontal"
    >
      <Row>
        <Col span={5}>
          <Form.Item
            label="对账单编号"
            name="bill_no"
          >
            <Input placeholder="请输入对账单编号" />
          </Form.Item>
        </Col>

        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="生成日期"
            name="generate_date"
          >
            <DatePicker
              placeholder="请选择生成日期"
              style={{ width: "100%" }}
            />
          </Form.Item>
        </Col>

        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="对账维度"
            name="dimension"
          >
            <Input placeholder="请输入对账维度" />
          </Form.Item>
        </Col>

        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="对账起始日期"
            name="start_date"
          >
            <DatePicker
              placeholder="请输入对账起始日期"
              style={{ width: "100%" }}
            />
          </Form.Item>
        </Col>

        <Col span={5}>
          <Form.Item
            label="对账截止日期"
            name="generate_date"
          >
            <DatePicker
              placeholder="请选择对账截止日期"
              style={{ width: "100%" }}
            />
          </Form.Item>
        </Col>

        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="客户姓名"
            name="customer_name"
          >
            <Input placeholder="请输入客户姓名" />
          </Form.Item>
        </Col>

        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="客户电话"
            name="customer_phone"
          >
            <Input placeholder="请输入客户电话" />
          </Form.Item>
        </Col>

        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="客户邮箱"
            name="customer_email"
          >
            <Input placeholder="请输入客户邮箱" />
          </Form.Item>
        </Col>

        <Col span={5}>
          <Form.Item
            label="销售姓名"
            name="sale_name"
          >
            <Input placeholder="请输入销售姓名" />
          </Form.Item>
        </Col>

        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="销售总金额"
            name="sale_total_price"
          >
            <Input placeholder="请输入销售总金额" />
          </Form.Item>
        </Col>
        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="开票总金额"
            name="invoice_total_price"
          >
            <Input placeholder="请输入开票总金额" />
          </Form.Item>
        </Col>
        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="收款总金额"
            name="collect_total_price"
          >
            <Input placeholder="请输入收款总金额" />
          </Form.Item>
        </Col>

        <Col span={5}>
          <Form.Item
            label="开题总金额"
            name="open_total_price"
          >
            <Input placeholder="请输入开题总金额" />
          </Form.Item>
        </Col>

        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="结题总金额"
            name="close_total_price"
          >
            <Input placeholder="请输入结题总金额" />
          </Form.Item>
        </Col>
        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="开票应收总金额"
            name="invoice_total_price2"
          >
            <Input placeholder="请输入开票应收总金额" />
          </Form.Item>
        </Col>
        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="开题应收总金额"
            name="open_total_price2"
          >
            <Input placeholder="请输入开题应收总金额" />
          </Form.Item>
        </Col>
        <Col span={5}>
          <Form.Item
            label="结题应收总金额"
            name="close_total_price2"
          >
            <Input placeholder="请输入结题应收总金额" />
          </Form.Item>
        </Col>
      </Row>
    </Form>
  );
};

export default Index;
