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
        <Row>
          <Col span={12}>
            <Form.Item name="return_contact" label="返样联系人" required>
              <Input />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="return_phone" label="联系方式" required>
              <Input />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item name="return_address" label="返样地址">
              <Input.TextArea />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="send_type" label="返样方式" required>
              <Select
                placeholder="请选择返样方式"
                options={[
                  { label: "到付", value: "" },
                  { label: "寄付", value: "" }
                ]}
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="transport" label="保存方式" required>
              <Select
                placeholder="请选择保存方式"
                options={[
                  { label: "常温", value: "" },
                  { label: "冰袋", value: "" },
                  { label: "干冰", value: "" }
                ]}
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="return_type" label="返样类型" required>
              <Select
                placeholder="请选择返样类型"
                options={[
                  {
                    label: "全部返还",
                    value: ""
                  },
                  {
                    label: "可修改原样",
                    value: ""
                  },
                  { label: "核酸", value: "" },
                  { label: "其他衍生物", value: "" }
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
