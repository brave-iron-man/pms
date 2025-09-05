import React, { useState } from "react";
import { BaseModal, BaseButton } from "@/uiComponents";
import { message, Input, Form, Row, Col, Select } from "antd";
import request, { apiMap } from "@/server";

interface IProps {
  refreshList?: () => void;
}

const Index: React.FC<IProps> = (props) => {
  const { refreshList } = props;

  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();
  const [hardDiskType, setHardDiskType] = useState<number>();
  const openModal = () => {
    setOpen(true);
  };

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      const res = await request.post(apiMap.addStorage, {
        datas: {
          m_harddisk: values,
        },
      });
      const { status } = res;
      if (status.value === 200) {
        refreshList?.();
        setOpen(false);
        message.success("新建成功");
      } else {
        message.error("新建失败");
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ display: "inline-block", marginRight: "10px" }}>
      <BaseButton
        type={"cancel"}
        icon={""}
        onClick={openModal}
      >
        新建入库
      </BaseButton>

      <BaseModal
        open={open}
        width={800}
        title={"新建硬盘入库"}
        titleIcon={""}
        onCancel={() => setOpen(false)}
        onOk={handleOk}
      >
        <div style={{ marginBottom: "10px" }}>请确认是否创建新的硬盘编号？</div>
        <Form
          form={form}
          layout="vertical"
        >
          <Row>
            <Col span={11}>
              <Form.Item
                label="硬盘编号"
                name="psn_code"
              >
                <Input
                  placeholder="自动生成"
                  disabled
                />
              </Form.Item>
            </Col>

            <Col
              span={11}
              offset={2}
            >
              <Form.Item
                label={"硬盘类型"}
                name={"type"}
                rules={[{ required: true, message: "请选择硬盘类型" }]}
              >
                <Select
                  placeholder="请选择硬盘编号"
                  onChange={(value) => setHardDiskType(value)}
                  options={[
                    {
                      label: "销售硬盘",
                      value: 3,
                    },
                    {
                      label: "客户硬盘",
                      value: 1,
                    },
                    {
                      label: "公司硬盘",
                      value: 2,
                    },
                  ]}
                />
              </Form.Item>
            </Col>

            <Col span={11}>
              <Form.Item
                label="硬盘大小"
                name="size"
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
                label="硬盘品牌"
                name="brand"
              >
                <Input placeholder="请输入硬盘编号" />
              </Form.Item>
            </Col>

            {hardDiskType === 2 && (
              <>
                <Col span={11}>
                  <Form.Item
                    label="派森诺硬盘命名"
                    name="psn_name"
                  >
                    <Input placeholder="请输入硬盘大小" />
                  </Form.Item>
                </Col>

                <Col
                  span={11}
                  offset={2}
                >
                  <Form.Item
                    label="所属区域"
                    name="sale_area"
                  >
                    <Input placeholder="请输入硬盘大小" />
                  </Form.Item>
                </Col>
              </>
            )}

            {hardDiskType === 1 && (
              <>
                <Col span={11}>
                  <Form.Item
                    label="客户姓名"
                    name="customer_name"
                  >
                    <Input placeholder="请输入客户姓名" />
                  </Form.Item>
                </Col>

                <Col
                  span={11}
                  offset={2}
                >
                  <Form.Item
                    label="客户地址"
                    name="customer_addr"
                  >
                    <Input placeholder="请输入客户地址" />
                  </Form.Item>
                </Col>
              </>
            )}

            {hardDiskType === 3 && (
              <>
                <Col span={11}>
                  <Form.Item
                    label="销售姓名"
                    name="sales_name"
                  >
                    <Input placeholder="请输入销售姓名" />
                  </Form.Item>
                </Col>

                <Col
                  span={11}
                  offset={2}
                >
                  <Form.Item
                    label="销售地址"
                    name="sales_addr"
                  >
                    <Input placeholder="请输入销售地址" />
                  </Form.Item>
                </Col>
              </>
            )}
          </Row>
        </Form>
      </BaseModal>
    </div>
  );
};

export default Index;
