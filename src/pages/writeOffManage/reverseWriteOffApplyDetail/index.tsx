import React, { useEffect, useState } from "react";
import DetailHeader from "@/components/detailHeader";
import { BaseButton } from "@/uiComponents";
import { Form, Input, Select, Row, Col, Upload } from "antd";
import SubTitle from "@/components/subTitle";
import { writeOffManageStore } from "@/stores";
import request, { apiMap } from "@/server";
const Index: React.FC = () => {
  const [form] = Form.useForm();
  const { reverseWriteOffApplyDetail } = writeOffManageStore;
  const detailData = async () => {
    try {
      const { data } = await request.get(
        apiMap.getWriteOffDetail + reverseWriteOffApplyDetail.ids[0]
      );
      const values = data.result[0];
      if (values) {
        form.setFieldsValue({
          application_code: values.p_cancelverification.application_code,
          sale_name: values.p_cancelverification.sale_name,
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    detailData();
  }, [reverseWriteOffApplyDetail]);

  return (
    <div className="detail-container">
      <DetailHeader text="对账单审核详情">
        <BaseButton
          type="success"
          style={{ marginRight: "10px" }}
        >
          保存
        </BaseButton>
        <BaseButton type="cancel">提交</BaseButton>
      </DetailHeader>
      <SubTitle title={"详情信息"} />
      <Form
        form={form}
        style={{ margin: "20px" }}
        layout="vertical"
      >
        <Row>
          <Col span={4}>
            <Form.Item
              label="申请单号"
              name="application_code"
            >
              <Input disabled />
            </Form.Item>
          </Col>

          <Col
            span={4}
            offset={1}
          >
            <Form.Item
              label="所属销售"
              name="sale_name"
            >
              <Input disabled />
            </Form.Item>
          </Col>

          <Col
            span={4}
            offset={1}
          >
            <Form.Item
              label="用户部门"
              name="department_name"
            >
              <Input disabled />
            </Form.Item>
          </Col>

          <Col
            span={4}
            offset={1}
          >
            <Form.Item
              label="核销单号"
              name="department_name"
            >
              <Input disabled />
            </Form.Item>
          </Col>

          <Col
            span={4}
            offset={1}
          >
            <Form.Item
              label="合同编号"
              name="contract_code"
            >
              <Input disabled />
            </Form.Item>
          </Col>

          <Col span={4}>
            <Form.Item
              label="客户单位"
              name="name_cn"
            >
              <Input disabled />
            </Form.Item>
          </Col>

          <Col
            span={4}
            offset={1}
          >
            <Form.Item
              label="客户姓名"
              name="saler_name"
            >
              <Input disabled />
            </Form.Item>
          </Col>

          <Col
            span={4}
            offset={1}
          >
            <Form.Item
              label="发票号"
              name="department_name"
            >
              <Input disabled />
            </Form.Item>
          </Col>

          <Col
            span={4}
            offset={1}
          >
            <Form.Item
              label="收款单号"
              name="department_name"
            >
              <Input disabled />
            </Form.Item>
          </Col>

          <Col
            span={4}
            offset={1}
          >
            <Form.Item
              label="核销金额"
              name="department_name"
            >
              <Input disabled />
            </Form.Item>
          </Col>

          <Col span={4}>
            <Form.Item
              label="客户单位"
              name="flow_no"
            >
              <Input disabled />
            </Form.Item>
          </Col>

          <Col
            span={4}
            offset={1}
          >
            <Form.Item
              label="客户姓名"
              name="saler_name"
            >
              <Input disabled />
            </Form.Item>
          </Col>

          <Col
            span={4}
            offset={1}
          >
            <Form.Item
              label="发票号"
              name="department_name"
            >
              <Input disabled />
            </Form.Item>
          </Col>

          <Col
            span={4}
            offset={1}
          >
            <Form.Item
              label="收款单号"
              name="department_name"
            >
              <Input disabled />
            </Form.Item>
          </Col>

          <Col
            span={4}
            offset={1}
          >
            <Form.Item
              label="核销金额"
              name="department_name"
            >
              <Input disabled />
            </Form.Item>
          </Col>

          <Col span={4}>
            <Form.Item
              label="核销日期"
              name="saler_name"
            >
              <Input disabled />
            </Form.Item>
          </Col>

          <Col
            span={4}
            offset={1}
          >
            <Form.Item
              label="反核销金额"
              name="department_name"
            >
              <Input disabled />
            </Form.Item>
          </Col>

          <Col span={24}>
            <Form.Item
              label="申请原因"
              name="apply_reason"
            >
              <Input.TextArea rows={4} />
            </Form.Item>
          </Col>

          <Col span={24}>
            <Form.Item
              label="附件"
              rules={[{ required: true, message: "请上传附件!" }]}
            >
              <Upload>
                <BaseButton
                  type={"cancel"}
                  icon={"icon-Upload"}
                >
                  上传附件
                </BaseButton>
              </Upload>
            </Form.Item>
          </Col>

          <Col span={4}>
            <Form.Item label="收款单再次核销">
              <Select style={{ width: "100%" }} />
            </Form.Item>
          </Col>
        </Row>
        <Row>
          <Col span={4}>
            <Form.Item label="合同编号">
              <Input />
            </Form.Item>
          </Col>

          <Col
            span={4}
            offset={1}
          >
            <Form.Item label="客户单位">
              <Input />
            </Form.Item>
          </Col>

          <Col
            span={4}
            offset={1}
          >
            <Form.Item label="客户姓名">
              <Input />
            </Form.Item>
          </Col>

          <Col
            span={4}
            offset={1}
          >
            <Form.Item label="发票号">
              <Input />
            </Form.Item>
          </Col>

          <Col
            span={4}
            offset={1}
          >
            <Form.Item label="收款单号">
              <Input />
            </Form.Item>
          </Col>

          <Col span={4}>
            <Form.Item label="核销金额">
              <Input />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </div>
  );
};

export default Index;
