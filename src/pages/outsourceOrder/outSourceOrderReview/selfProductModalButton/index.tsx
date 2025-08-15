import React, { useEffect, useState } from "react";
import { BaseButton, BaseModal } from "@/uiComponents";
import { Form, Input, Select, Row, Col, message } from "antd";
import request, { apiMap } from "@/server";

interface PropsType {
  ids: string[];
}

const Index: React.FC<PropsType> = (props) => {
  const { ids } = props;
  const [open, setOpen] = useState<boolean>(false);
  const [form] = Form.useForm();

  const openModal = () => {
    // if (ids.length === 0) {
    //   message.warning("请至少选择一条数据");
    // }
    if (ids.length > 1) {
      message.warning("只能对单条数据进行操作,请重新选择！");
    }
    setOpen(true);
  };

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      const { status, data } = await request.post(apiMap.outSourceOrderReview);
      if (status.value === 200) {
        message.success("审核成功");
        setOpen(false);
      }
      console.log(data);
    } catch (err) {
      console.log(err);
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
        type={"cancel"}
        icon={"icon-self_produced"}
        style={{ marginRight: "10px" }}
        onClick={openModal}
      >
        转自产
      </BaseButton>

      <BaseModal
        open={open}
        title={"转自产"}
        titleIcon={"icon-b_self_produced"}
        onCancel={() => setOpen(false)}
        onOk={handleOk}
      >
        <Form
          form={form}
          layout="vertical"
        >
          <Row>
            <Col span={24}>
              <Form.Item
                name="a"
                label="实验平台"
              >
                <Select
                  placeholder="请选择委外单位"
                  options={[
                    { label: "基因工程", value: "1" },
                    { label: "蛋白代谢", value: "2" },
                  ]}
                />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item
                name="b"
                label="备注"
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
