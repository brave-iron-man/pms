import React, { Component } from "react";
import { Input, Form } from "antd";
import { BaseModal } from "@/uiComponents";
import { marginBottom } from "@/pages/addedValueManage/components/applyDetailCommon/data";

interface Props {
  content?: string | React.ReactNode;
  open: boolean;
  setOpen: (value: boolean) => void;
  list: (value: ObjType) => void;
}
const Index = ({ content, open, setOpen, list }: Props) => {
  const [form] = Form.useForm();
  return (
    <BaseModal
      open={open}
      width={600}
      title="确定要把单据提交到下一个页面"
      onCancel={() => setOpen(false)}
      onOk={() => {
        list(form.getFieldsValue());
        setOpen(false);
      }}
    >
      {content && <div style={{ marginBottom: 14 }}>{content}</div>}
      <Form
        form={form}
        clearOnDestroy={true}
      >
        <Form.Item
          label="备注"
          name="remark"
        >
          <Input.TextArea placeholder="请输入内容" />
        </Form.Item>
      </Form>
    </BaseModal>
  );
};
export default Index;
