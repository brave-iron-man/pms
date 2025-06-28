import React from "react";
import { Form, Input, Button, Row, Col, Select, DatePicker } from "antd";

const Index: React.FC = () => {
  const [form] = Form.useForm();

  return (
    <Form form={form}>
      <Form.Item
        label="对账单编号"
        name="bill_no"
      >
        <Input placeholder="请输入对账单编号" />
      </Form.Item>
    </Form>
  );
};

export default Index;
