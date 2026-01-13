import React, { useEffect, useState } from "react";
import { BaseButton, BaseModal } from "@/uiComponents";
import { Form, Input, Select, Row, Col, message } from "antd";
import request, { apiMap } from "@/server";

interface PropsType {
  ids: string[];
  data: ObjType;
  refreshList: () => void;
}

interface OptionsType {
  label: string;
  value: string;
}

const Index: React.FC<PropsType> = (props) => {
  const { ids, refreshList } = props;
  const [open, setOpen] = useState<boolean>(false);
  const [unitData, setUnitData] = useState<ObjType[]>([]);
  const [showOptions, setShowOptions] = useState<OptionsType[]>([]);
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
      setOpen(false);
      const values = await form.validateFields();
      const { status } = await request.post(apiMap.reviewOutsourceOrder, {
        ids: ids,
        datas: {
          outsource: values.name_cn,
        },
      });
      if (status.value === 200) {
        message.success("操作成功！");
        refreshList();
      }
    } catch (err) {
      console.log(err);
    }
  };

  const getUnitData = async () => {
    try {
      const { status, data } = await request.post(apiMap.outsourceUnitList, {
        data_params: {},
      });
      if (status.value === 200) {
        const dataArr = data.result.map((item: ObjType) => item.m_outsource);
        const options = dataArr.map((item: ObjType) => {
          return {
            label: item.name_cn,
            value: item.id,
          };
        });
        setUnitData(dataArr);
        setShowOptions(options);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const unitChange = (value: string) => {
    const target = unitData.find((item: ObjType) => item.id === value);
    if (target) {
      form.setFieldsValue({
        address: target.address,
        contact_name: target.contact_name,
        mobile: target.mobile,
      });
    }
  };

  useEffect(() => {
    if (open) {
      getUnitData();
    }
  }, [open]);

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
        width={1000}
        title={"委外订单审核"}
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
            <Col span={11}>
              <Form.Item
                name="name_cn"
                label="委外单位"
              >
                <Select
                  placeholder={"请选择委外单位"}
                  options={showOptions}
                  onChange={unitChange}
                  showSearch
                  allowClear
                  filterOption={(input, option) =>
                    (option?.label ?? "")
                      .toString()
                      .toLowerCase()
                      .includes(input.toLowerCase())
                  }
                />
              </Form.Item>
            </Col>

            <Col
              span={11}
              offset={2}
            >
              <Form.Item
                name="address"
                label="委外地址"
              >
                <Input disabled />
              </Form.Item>
            </Col>

            <Col span={11}>
              <Form.Item
                name="contact_name"
                label="委外联系人"
              >
                <Input disabled />
              </Form.Item>
            </Col>

            <Col
              span={11}
              offset={2}
            >
              <Form.Item
                name="mobile"
                label="委外联系方式"
              >
                <Input disabled />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </BaseModal>
    </>
  );
};

export default Index;
