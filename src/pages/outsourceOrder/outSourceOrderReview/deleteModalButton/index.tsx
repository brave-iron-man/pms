import React, { useEffect, useState } from "react";
import { BaseButton, BaseModal } from "@/uiComponents";
import { Form, Input, Select, Row, Col, message } from "antd";
import request, { apiMap } from "@/server";

interface PropsType {
  ids: string[];
  refreshList: () => void;
  resetKeys: () => void;
}

const Index: React.FC<PropsType> = (props) => {
  const { ids, resetKeys, refreshList } = props;
  const [open, setOpen] = useState<boolean>(false);
  const [form] = Form.useForm();

  const openModal = () => {
    if (ids.length < 1) {
      message.warning("请选择数据进行操作！");
      return;
    }
    setOpen(true);
  };

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      const { status, data, msg } = await request.post(
        apiMap.deleteOutsourceOrder,
        {
          ids: ids,
          datas: {
            remark: values.remark,
          },
        }
      );
      if (status.value === 200) {
        message.success("删除成功");
        refreshList();
        resetKeys();
      } else {
        message.error(msg);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setOpen(false);
    }
  };

  useEffect(() => {
    if (open) {
      form.setFieldsValue({});
    }
  }, [open]);

  return (
    <>
      <BaseButton
        type={"danger"}
        icon={"icon-del2"}
        style={{ marginRight: "10px" }}
        onClick={openModal}
      >
        删除
      </BaseButton>

      <BaseModal
        open={open}
        title={"删除操作"}
        titleIcon={"icon-b_self_produced"}
        onCancel={() => setOpen(false)}
        onOk={handleOk}
      >
        <Form
          form={form}
          layout="horizontal"
        >
          <div>确定要删除此单据吗？</div>
          <Row>
            <Col span={24}>
              <Form.Item
                name={"remark"}
                rules={[{ required: true, message: "请输入备注" }]}
                label={"备注"}
              >
                <Input.TextArea />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </BaseModal>
    </>
  );
};

export default Index;
