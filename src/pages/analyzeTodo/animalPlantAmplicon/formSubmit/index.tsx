import { useState } from "react";
import { Card, Col, Form, Input, Row, Select } from "antd";
import { FormInstance } from "antd/lib";
import AddHistoryButton from "../../components/addHistoryButton";
import OtherDataAnalysis from "../../components/otherDataAnalysis";
import { analyzeManageStore } from "@/stores";

interface IProps {
  form: FormInstance;
  otherDataChange: (data: ObjType) => void;
  setHistoryProjectData: (data: ObjType[]) => void;
}

const options = [
  { label: "是", value: 1 },
  { label: "否", value: -1 },
];

const Index: React.FC<IProps> = (props) => {
  const { form, setHistoryProjectData, otherDataChange } = props;
  const [isOtherData, setIsOtherData] = useState<boolean>(false);

  const init_historyData = Form.useWatch("is_his", form);
  const { sample_bath } = form.getFieldsValue();
  const { groupTableDetail } = analyzeManageStore;

  return (
    <Form
      form={form}
      layout={"horizontal"}
    >
      <Card title={"项目信息"}>
        <Row>
          <Col span={7}>
            <Form.Item
              label="订单编号"
              name="sample_bath"
              rules={[{ required: true, message: "请输入订单编号" }]}
            >
              <Input
                placeholder="请输入订单编号"
                disabled={true}
              />
            </Form.Item>
          </Col>

          <Col
            span={7}
            offset={1}
          >
            <Form.Item
              label="合同编号"
              name={"contract_code"}
              rules={[{ required: true, message: "请输入合同编号" }]}
            >
              <Input
                placeholder="请输入合同编号"
                disabled={true}
              />
            </Form.Item>
          </Col>

          <Col
            span={7}
            offset={1}
          >
            <Form.Item
              label="产品名称"
              name="name_cn"
              rules={[{ required: true, message: "请输入产品名称" }]}
            >
              <Input
                placeholder="请输入产品名称"
                disabled={true}
              />
            </Form.Item>
          </Col>

          <Col span={7}>
            <Form.Item
              label="建库类型"
              name="project_type"
              rules={[{ required: true, message: "请输入建库类型" }]}
            >
              <Input
                placeholder="请输入建库类型"
                disabled={true}
              />
            </Form.Item>
          </Col>
          <Col
            span={13}
            offset={1}
          >
            <Form.Item
              label="是否跟历史项目一起分析"
              name="is_his"
              rules={[{ required: true, message: "请选择" }]}
            >
              <Select
                placeholder="请选择"
                disabled={groupTableDetail?.animalPlantAmplicon?.tab === 2}
                options={options}
              />
            </Form.Item>
          </Col>

          {init_historyData === 1 && (
            <Col span={1}>
              <AddHistoryButton
                sample_bath={sample_bath}
                disabled={groupTableDetail?.animalPlantAmplicon?.tab === 2}
                onChange={(data) =>
                  setHistoryProjectData(((preData: any) => [
                    ...data,
                    ...preData,
                  ]) as any)
                }
              />
            </Col>
          )}

          <Col span={16}>
            <Form.Item
              label="是否跟其他来源数据一起分析"
              name="is_other_sources"
              rules={[{ required: true, message: "请选择" }]}
            >
              <Select
                placeholder="请选择"
                options={options}
                disabled={groupTableDetail?.animalPlantAmplicon?.tab === 2}
                onChange={(value) => setIsOtherData(value === 1)}
              />
            </Form.Item>
          </Col>
        </Row>
        <OtherDataAnalysis
          onChange={otherDataChange}
          sample_bath={sample_bath}
          open={isOtherData}
          setOpen={setIsOtherData}
        />
      </Card>
    </Form>
  );
};

export default Index;
