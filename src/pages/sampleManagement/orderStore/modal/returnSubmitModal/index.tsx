import React, { useState, useEffect, useRef } from "react";
import { Form, Row, Col, Select, Input } from "antd";
import { BaseModal } from "@/uiComponents";

interface Props {
  open: boolean;
  setOpen: (value: boolean) => void;
  data: any;
  list: (value: Record<string, string>) => void;
}
const Index = ({ open, setOpen, list, data }: Props) => {
  const [form] = Form.useForm();

  useEffect(() => {
    form.setFieldsValue({
      ...data
    });
  }, [data]);

  const handleOk = () => {
    form.validateFields().then(datas => {
      list(datas);
      setOpen(false);
    });
  };

  return (
    <BaseModal
      open={open}
      title={"返样提交"}
      titleIcon={"icon-c_zengzhishenhe"}
      onCancel={() => setOpen(false)}
      onOk={handleOk}
    >
      <Form form={form} layout="vertical" clearOnDestroy={true}>
        <Row gutter={20}>
          <Col span={12}>
            <Form.Item
              name="return_contact"
              label="返样联系人"
              rules={[{ required: true, message: "请填写返样联系人" }]}
            >
              <Input />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="return_phone"
              label="联系方式"
              rules={[{ required: true, message: "请填写联系方式" }]}
            >
              <Input />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item
              name="return_address"
              label="返样地址"
              rules={[{ required: true, message: "请填写返样地址" }]}
            >
              <Input.TextArea />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="send_type"
              label="返样方式"
              rules={[{ required: true, message: "请填写返样方式" }]}
            >
              <Select
                placeholder="请选择返样方式"
                options={[
                  { label: "到付", value: "到付" },
                  { label: "寄付", value: "寄付" }
                ]}
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="transport"
              label="保存方式"
              rules={[{ required: true, message: "请填写保存方式" }]}
            >
              <Select
                placeholder="请选择保存方式"
                options={[
                  { label: "常温", value: "常温" },
                  { label: "冰袋", value: "冰袋" },
                  { label: "干冰", value: "干冰" }
                ]}
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="return_type"
              label="返样类型"
              rules={[{ required: true, message: "请填写返样类型" }]}
            >
              <Select
                placeholder="请选择返样类型"
                options={[
                  { label: "返原样", value: 1 },
                  { label: "返核酸", value: 2 },
                  { label: "返原样", value: 3 },
                  { label: "返蛋白", value: 4 },
                  { label: "返原样&返蛋白", value: 5 }
                ]}
              />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </BaseModal>
  );
};
export default Index;
