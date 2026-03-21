import React, { useEffect, useState } from "react";
import { BaseButton, BaseModal } from "@/uiComponents";
import { Form, Input, Select, Row, Col, message } from "antd";
import request, { apiMap } from "@/server";

interface PropsType {
  ids: string[];
  refreshList: () => void;
}

const Index: React.FC<PropsType> = (props) => {
  const { ids, refreshList } = props;
  const [open, setOpen] = useState<boolean>(false);
  const [form] = Form.useForm();
  const [platformData, setPlatformData] = useState<OptionsType[]>([]);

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
      const { status, msg } = await request.post(apiMap.assignLibGroup, {
        ids: ids,
        datas: values,
      });
      if (status.value === 200) {
        message.success("转自产成功");
        setOpen(false);
        refreshList();
      } else {
        message.error(msg);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const getPlatforms = async () => {
    try {
      const { data, status } = await request.post(apiMap.getLibGroupList, {
        page: 1,
        page_size: 999,
        data_params: {
          b_executivegroup: {
            data_status: {
              value: 0,
              is_null: -1,
              is_precision: 1,
            },
          },
        },
      });
      if (status.value === 200) {
        setPlatformData(
          data.map((item: string) => ({
            label: item,
            value: item,
          })),
        );
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (open) {
      getPlatforms();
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
        afterClose={() => form.resetFields()}
      >
        <div>确定要把订单转派到Lims？</div>
        <Form
          form={form}
          layout="vertical"
        >
          <Row>
            <Col span={24}>
              <Form.Item
                name="lib_group"
                label="实验平台"
                rules={[{ required: true, message: "请选择实验平台" }]}
              >
                <Select
                  options={platformData}
                  placeholder="请选择实验平台"
                />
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
