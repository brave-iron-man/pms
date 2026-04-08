import React, { useEffect, useState } from "react";
import { BaseButton, BaseModal } from "@/uiComponents";
import { Form, Input, Select, Row, Col, message } from "antd";
import request, { apiMap } from "@/server";

interface PropsType {
  ids: string[];
  rows: ObjType[];
  refreshList: () => void;
  resetKeys: () => void;
}

const Index: React.FC<PropsType> = (props) => {
  const { ids, rows, refreshList, resetKeys } = props;
  const [open, setOpen] = useState<boolean>(false);
  const [form] = Form.useForm();

  const openModal = () => {
    if (ids.length === 0) {
      message.warning("请至少选择一条数据");
      return;
    }
    if (ids.length > 1) {
      message.warning("只能对单条数据进行操作,请重新选择！");
      return;
    }
    setOpen(true);
  };

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      const { status, data } = await request.post(apiMap.qualityExamine, {
        ids: ids,
        datas: values,
      });
      if (status.value === 200) {
        message.success("审核成功");
        setOpen(false);
        refreshList();
        resetKeys();
      }
      console.log(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (open && rows.length > 0) {
      form.setFieldsValue({
        out_contract_code: rows[0].out_contract_code,
      });
    }
  }, [rows, open]);

  return (
    <>
      <BaseButton
        type={"cancel"}
        icon={"icon-zengzhishenhe"}
        style={{ marginRight: "10px" }}
        onClick={openModal}
      >
        审核
      </BaseButton>

      <BaseModal
        open={open}
        title={"审核操作"}
        titleIcon={"icon-c_zengzhishenhe"}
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
                name="result"
                label="质检结果"
              >
                <Select
                  placeholder="请选择质检结果"
                  options={[
                    { label: "合格", value: "合格" },
                    { label: "部分合格", value: "部分合格" },
                    { label: "不合格", value: "不合格" },
                  ]}
                />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item
                name="out_contract_code"
                label="委外合同号"
              >
                <Input placeholder="请填写委外合同号" />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item
                name="remark"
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
