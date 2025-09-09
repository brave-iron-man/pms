import React, { useEffect, useState } from "react";
import { BaseModal, BaseButton } from "@/uiComponents";
import { message, Input, Form, Row, Col, Select } from "antd";
import request, { apiMap } from "@/server";

interface IProps {
  ids: string[];
  selectedRows: ObjType[];
  refreshList?: () => void;
}

const fieldCompute = (field: string, dataArr: ObjType[]) => {
  const temp: string[] = [];
  dataArr.forEach((item) => {
    if (!temp.includes(item[field])) {
      temp.push(item[field]);
    }
  });
  return temp.join(",");
};

const expressOptions = [
  {
    label: "顺丰",
    value: "顺丰",
  },
  {
    label: "京东",
    value: "京东",
  },
  {
    label: "德邦",
    value: "德邦",
  },
  {
    label: "圆通",
    value: "圆通",
  },
  {
    label: "中通",
    value: "中通",
  },
  {
    label: "韵达",
    value: "韵达",
  },
  {
    label: "申通",
    value: "申通",
  },
];

const postOptions = [
  {
    label: "到付",
    value: 1,
  },
  {
    label: "寄付",
    value: 2,
  },
  {
    label: "销售自取",
    value: 3,
  },
];

const Index: React.FC<IProps> = (props) => {
  const { refreshList, selectedRows, ids } = props;

  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();
  const [hardDiskType, setHardDiskType] = useState<number>();
  const openModal = () => {
    if (selectedRows.length < 1) {
      message.warning("请选择要修改的硬盘");
      return;
    }
    setOpen(true);
  };

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      const res = await request.post(apiMap.submitCopying, {
        ids: ids,
        datas: {
          p_oasend: values,
        },
      });
      const { status } = res;
      if (status.value === 200) {
        refreshList?.();
        setOpen(false);
        message.success("提交成功");
      } else {
        message.error("提交失败");
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (open && selectedRows.length > 0) {
      form.setFieldsValue({
        task_code: fieldCompute("task_code", selectedRows),
        sales_name: fieldCompute("sale_man", selectedRows),
        disk_code: fieldCompute("disk_code", selectedRows),
        contact_name: fieldCompute("customer_name", selectedRows),
        contact_phone: fieldCompute("contact_phone", selectedRows),
        disk_type: fieldCompute("disk_type", selectedRows),
        disk_psn_code: fieldCompute("disk_psn_code", selectedRows),
        address: fieldCompute("address", selectedRows),
      });
    }
  }, [open, selectedRows]);

  return (
    <div style={{ display: "inline-block", marginRight: "10px" }}>
      <BaseButton
        type={"cancel"}
        icon={"icon-present"}
        onClick={openModal}
      >
        提交
      </BaseButton>
      <BaseModal
        open={open}
        width={800}
        title={"数据释放方式"}
        titleIcon={"icon-b_submit"}
        onCancel={() => setOpen(false)}
        onOk={handleOk}
      >
        <Form
          form={form}
          layout="vertical"
        >
          <Row>
            <Col span={11}>
              <Form.Item
                label={"开题单号"}
                name={"task_code"}
              >
                <Input placeholder="请输入开题单号" />
              </Form.Item>
            </Col>

            <Col
              span={11}
              offset={2}
            >
              <Form.Item
                label={"销售姓名"}
                name={"sales_name"}
                rules={[{ required: true, message: "请选择硬盘类型" }]}
              >
                <Input placeholder="请选择硬盘编号" />
              </Form.Item>
            </Col>

            <Col span={11}>
              <Form.Item
                label={"硬盘编号"}
                name={"disk_code"}
                rules={[{ required: true, message: "请输入硬盘大小" }]}
              >
                <Input placeholder="请输入硬盘大小" />
              </Form.Item>
            </Col>

            <Col
              span={11}
              offset={2}
            >
              <Form.Item
                label={"联系人"}
                name={"contact_name"}
              >
                <Input placeholder="请输入硬盘编号" />
              </Form.Item>
            </Col>

            <Col span={11}>
              <Form.Item
                label="联系人方式"
                name="contact_phone"
              >
                <Input placeholder="请输入硬盘大小" />
              </Form.Item>
            </Col>

            <Col
              span={11}
              offset={2}
            >
              <Form.Item
                label="硬盘类型"
                name="disk_type"
              >
                <Input placeholder="请输入硬盘大小" />
              </Form.Item>
            </Col>

            <Col span={11}>
              <Form.Item
                label="地址"
                name="address"
              >
                <Input.TextArea placeholder="请输入客户地址" />
              </Form.Item>
            </Col>

            <Col
              span={11}
              offset={2}
            >
              <Form.Item
                label="邮寄方式"
                name="send_type"
              >
                <Select
                  options={postOptions}
                  placeholder={"请选择邮寄方式"}
                />
              </Form.Item>
            </Col>

            <Col span={11}>
              <Form.Item
                label="派森诺硬盘编号"
                name="disk_psn_code"
              >
                <Input placeholder="请输入派森诺硬盘编号" />
              </Form.Item>
            </Col>

            <Col
              span={11}
              offset={2}
            >
              <Form.Item
                label="快递公司"
                name="company_code"
              >
                <Select options={expressOptions} />
              </Form.Item>
            </Col>

            {/* <Col span={11}>
              <Form.Item
                label="快递单号"
                name="company_code"
              >
                <Input placeholder="请输入顺丰单号" />
              </Form.Item>
            </Col> */}
          </Row>
        </Form>
      </BaseModal>
    </div>
  );
};

export default Index;
