import { useState } from "react";
import { Card, Col, Form, Input, Row, Select } from "antd";
import { BaseButton } from "@/uiComponents";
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
  const sample_bath = Form.useWatch("sample_bath", form);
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
                disabled={groupTableDetail?.animalPlantGeneMap?.tab === 2}
                options={options}
              />
            </Form.Item>
          </Col>

          {init_historyData === 1 && (
            <AddHistoryButton
              sample_bath={sample_bath}
              disabled={groupTableDetail?.animalPlantGeneMap?.tab === 2}
              onChange={(data) =>
                setHistoryProjectData(((preData: any) => [
                  ...data,
                  ...preData,
                ]) as any)
              }
            />
          )}

          <Col span={16}>
            <Form.Item
              label="是否跟其他来源数据一起分析"
              name="is_other_sources"
              rules={[{ required: true, message: "请选择" }]}
            >
              <Select
                placeholder={"请选择"}
                disabled={groupTableDetail?.animalPlantGeneMap?.tab === 2}
                options={options}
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

      <Card
        title={"物种信息"}
        style={{ marginTop: "20px" }}
      >
        <Row>
          <Col span={7}>
            <Form.Item
              label="物种中文名"
              name="spec_name"
              rules={[{ required: true, message: "请输入物种中文名" }]}
            >
              <Input
                disabled={groupTableDetail?.animalPlantGeneMap?.tab === 2}
                placeholder="请输入物种中文名"
              />
            </Form.Item>
          </Col>

          <Col
            span={7}
            offset={1}
          >
            <Form.Item
              label="物种拉丁名"
              name="spec_ld"
              rules={[{ required: true, message: "请输入物种拉丁名" }]}
            >
              <Input
                disabled={groupTableDetail?.animalPlantGeneMap?.tab === 2}
                placeholder="请输入物种拉丁名"
              />
            </Form.Item>
          </Col>

          <Col
            span={7}
            offset={1}
          >
            <Form.Item
              label="基因组大小"
              name="gene_size"
              rules={[{ required: true, message: "请选择物种大类" }]}
            >
              <Input
                disabled={groupTableDetail?.animalPlantGeneMap?.tab === 2}
                placeholder="请选择物种大类"
              />
            </Form.Item>
          </Col>

          <Col span={7}>
            <Form.Item
              label="参考基因组链接"
              name="gene_link"
              rules={[{ required: true, message: "请选择物种大类" }]}
            >
              <Input
                disabled={groupTableDetail?.animalPlantGeneMap?.tab === 2}
                placeholder="注：需组装到染色体水平"
              />
            </Form.Item>
          </Col>
          <Col span={24}></Col>
          <Col
            span={7}
            offset={2}
          >
            <BaseButton
              type={"cancel"}
              icon={"icon-down"}
              onClick={() => {
                const link = document.createElement("a");
                link.href = "/files/BSA.xlsx";
                link.download = "动植物基因组参考基因组链接.xlsx";
                link.click();
              }}
            >
              参考基因组列表.excel
            </BaseButton>
          </Col>
        </Row>
      </Card>
    </Form>
  );
};

export default Index;
