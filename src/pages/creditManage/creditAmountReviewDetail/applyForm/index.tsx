import React, { useEffect } from "react";
import {
  Form,
  Input,
  Row,
  Col,
  DatePicker,
  Select,
  FormInstance,
  Upload,
} from "antd";
import request, { apiMap } from "@/server";
import dayjs from "dayjs";
import { BaseButton } from "@/uiComponents";

interface IProps {
  form: FormInstance;
}

const Index: React.FC<IProps> = (props) => {
  const { form } = props;

  return (
    <Form
      form={form}
      style={{ padding: "20px" }}
      layout="vertical"
    >
      <Row>
        <Col span={5}>
          <Form.Item
            label="申请单号"
            name="flow_no"
          >
            <Input
              placeholder="请输入申请单号"
              disabled
            />
          </Form.Item>
        </Col>

        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="所属销售"
            name="build_date"
            rules={[{ required: true, message: "请输入所属销售" }]}
          >
            <Select
              placeholder="选择人员"
              options={[]}
            />
          </Form.Item>
        </Col>

        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="用户部门"
            name="dimension"
          >
            <Input disabled />
          </Form.Item>
        </Col>

        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="开题金额"
            name="reconcile_start"
            rules={[{ required: true, message: "请输入开题金额" }]}
          >
            <Input placeholder="请输入开题金额" />
          </Form.Item>
        </Col>

        <Col span={5}>
          <Form.Item
            label="申请信用金额"
            name="reconcile_end"
            rules={[{ required: true, message: "请输入申请信用金额" }]}
          >
            <Input placeholder="请输入申请信用金额" />
          </Form.Item>
        </Col>

        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="预计核销日期"
            name="contact_name"
            rules={[{ required: true, message: "请选择预计核销日期" }]}
          >
            <DatePicker
              placeholder="请选择预计核销日期"
              format={"YYYY/MM/DD"}
              style={{ width: "100%" }}
            />
          </Form.Item>
        </Col>

        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="入库单号"
            name="contact_mobile"
            rules={[{ required: true, message: "请输入入库单号!" }]}
          >
            <Input placeholder="请输入入库单号!" />
          </Form.Item>
        </Col>

        <Col span={24}>
          <Form.Item
            label="申请原因"
            name="contact_email"
            rules={[{ required: true, message: "请输入申请原因!" }]}
          >
            <Input.TextArea placeholder="请输入申请原因" />
          </Form.Item>
        </Col>

        <Col span={24}>
          <Form.Item
            label="附件"
            rules={[{ required: true, message: "请上传附件!" }]}
          >
            <Upload>
              <BaseButton
                type="cancel"
                icon={"icon-Upload"}
              >
                上传附件
              </BaseButton>
            </Upload>
          </Form.Item>
        </Col>
      </Row>
    </Form>
  );
};

export default Index;
