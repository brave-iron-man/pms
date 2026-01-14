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
    // if (ids.length < 1) {
    //   message.warning("请选择数据进行操作！");
    //   return;
    // }
    // setOpen(true);
    message.warning("功能暂未开放！");
  };

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      const { status, data } = await request.post(apiMap.outSourceOrderReview);
      if (status.value === 200) {
        message.success("转自产成功");
        setOpen(false);
      }
      console.log(data);
    } catch (err) {
      console.log(err);
    }
  };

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
        afterClose={() => form.resetFields()}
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
