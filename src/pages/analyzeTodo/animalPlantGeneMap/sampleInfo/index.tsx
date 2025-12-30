import React, { useState } from "react";
import { Card, Radio, Input, Form } from "antd";
import { FormInstance } from "antd/lib";

interface IProps {
  form: FormInstance;
}
const Index: React.FC<IProps> = (props) => {
  const { form } = props;
  const initChildType = Form.useWatch("childType", form);

  return (
    <Card
      title={"样本信息"}
      style={{ marginTop: "20px" }}
    >
      <Form form={form}>
        <Form.Item
          label="子代类型"
          name={"childType"}
          rules={[{ required: true, message: "请选择子代类型" }]}
        >
          <Radio.Group
            options={[
              { label: "F2", value: "F2" },
              { label: "RIL", value: "RIL" },
              { label: "F1", value: "F1" },
              { label: "DH", value: "DH" },
              { label: "其他", value: 0 },
            ]}
          />
        </Form.Item>
        {initChildType === 0 && (
          <Form.Item
            label="其他"
            name="other_child_type"
            rules={[{ required: true, message: "请输入子代类型" }]}
          >
            <Input placeholder="请输入子代类型" />
          </Form.Item>
        )}
      </Form>
    </Card>
  );
};

export default Index;
