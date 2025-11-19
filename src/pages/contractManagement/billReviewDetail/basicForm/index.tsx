import React, { useEffect } from "react";
import { Form, Input, Row, Col, DatePicker, Select, FormInstance } from "antd";
import dayjs from "dayjs";

interface IProps {
  form: FormInstance;
  formData: ObjType;
}

const dimOptions = [
  { value: 0, label: "开题日期" },
  { value: 1, label: "结题日期" },
  { value: 2, label: "送样日期" },
  { value: 3, label: "合同生效日期" },
];

const Index: React.FC<IProps> = (props) => {
  const { form, formData } = props;

  useEffect(() => {
    const { build_date, reconcile_start, reconcile_end, dimension, ...rest } =
      formData;
    form.setFieldsValue({
      ...rest,
      build_date: dayjs(build_date),
      reconcile_start: dayjs(reconcile_start),
      reconcile_end: dayjs(reconcile_end),
      dimension: dimension?.value,
    });
  }, [formData]);

  return (
    <Form
      form={form}
      style={{ padding: "20px" }}
      layout="vertical"
    >
      <Row>
        <Col span={5}>
          <Form.Item
            label="对账单编号"
            name="statement_code"
          >
            <Input
              placeholder="请输入对账单编号"
              disabled
            />
          </Form.Item>
        </Col>

        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="生成日期"
            name="build_date"
          >
            <DatePicker
              placeholder="请选择生成日期"
              format={"YYYY/MM/DD"}
              disabled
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
            rules={[{ required: true, message: "请选择对账维度" }]}
          >
            <Select
              options={dimOptions}
              disabled
              placeholder="请选择对账维度"
            />
          </Form.Item>
        </Col>

        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="对账起始日期"
            name="reconcile_start"
            rules={[{ required: true, message: "请选择对账起始日期" }]}
          >
            <DatePicker
              placeholder="请输入对账起始日期"
              format={"YYYY/MM/DD"}
              disabled
              style={{ width: "100%" }}
            />
          </Form.Item>
        </Col>

        <Col span={5}>
          <Form.Item
            label="对账截止日期"
            name="reconcile_end"
            rules={[{ required: true, message: "请选择对账截止日期" }]}
          >
            <DatePicker
              placeholder="请选择对账截止日期"
              format={"YYYY/MM/DD"}
              disabled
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
            name="contact_name"
            rules={[{ required: true, message: "请输入客户姓名!" }]}
          >
            <Input
              placeholder="请输入客户姓名"
              disabled
            />
          </Form.Item>
        </Col>

        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="客户电话"
            name="contact_mobile"
            rules={[{ required: true, message: "请输入客户电话!" }]}
          >
            <Input
              placeholder="请输入客户电话"
              disabled
            />
          </Form.Item>
        </Col>

        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="客户邮箱"
            name="contact_email"
            rules={[{ required: true, message: "请输入客户邮箱!" }]}
          >
            <Input
              placeholder="请输入客户邮箱"
              disabled
            />
          </Form.Item>
        </Col>

        <Col span={5}>
          <Form.Item
            label="销售姓名"
            name="sale_name"
            rules={[{ required: true, message: "请输入销售姓名!" }]}
          >
            <Input
              placeholder="请输入销售姓名"
              disabled
            />
          </Form.Item>
        </Col>

        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="合同总金额"
            name="total_contract_money"
          >
            <Input
              placeholder="请输入销售总金额"
              disabled
            />
          </Form.Item>
        </Col>
        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="开票总金额"
            name="total_invoice_money"
          >
            <Input
              placeholder="请输入开票总金额"
              disabled
            />
          </Form.Item>
        </Col>
        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="收款总金额"
            name="total_receive_money"
          >
            <Input
              placeholder="请输入收款总金额"
              disabled
            />
          </Form.Item>
        </Col>

        <Col span={5}>
          <Form.Item
            label="开题总金额"
            name="total_opening_money"
          >
            <Input
              placeholder="请输入开题总金额"
              disabled
            />
          </Form.Item>
        </Col>

        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="结题总金额"
            name="total_closed_money"
          >
            <Input
              placeholder="请输入结题总金额"
              disabled
            />
          </Form.Item>
        </Col>
        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="开票应收总金额"
            name="receive_total_invoice_money"
          >
            <Input
              placeholder="请输入开票应收总金额"
              disabled
            />
          </Form.Item>
        </Col>
        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="开题应收总金额"
            name="receive_total_opening_money"
          >
            <Input
              placeholder="请输入开题应收总金额"
              disabled
            />
          </Form.Item>
        </Col>
        <Col span={5}>
          <Form.Item
            label="结题应收总金额"
            name="receive_total_closing_money"
          >
            <Input
              placeholder="请输入结题应收总金额"
              disabled
            />
          </Form.Item>
        </Col>
      </Row>
    </Form>
  );
};

export default Index;
