import { useState, useEffect } from "react";
import { Card, Col, Form, Input, Row, Select, Modal, message } from "antd";
import { QuestionCircleOutlined } from "@ant-design/icons";
import { FormInstance } from "antd/lib";
import AddHistoryButton from "../../components/addHistoryButton";
import OtherDataAnalysis from "../../components/otherDataAnalysis";
import SpeciesExplain from "../speciesExplain";
import request, { apiMap } from "@/server";
import { analyzeManageStore } from "@/stores";
import { BaseButton } from "@/uiComponents";

interface IProps {
  form: FormInstance;
  otherDataChange: (values: ObjType) => void;
  setHistoryProjectData: (data: ObjType[]) => void;
}

const { confirm } = Modal;

const options = [
  { label: "是", value: 1 },
  { label: "否", value: -1 },
];
const Index: React.FC<IProps> = (props) => {
  const { form, setHistoryProjectData, otherDataChange } = props;
  const [isCloudSystem, setIsCloudSystem] = useState<boolean>(true);
  const [isOtherData, setIsOtherData] = useState<boolean>(false);
  const [cloudSystemOptions, setCloudSystemOptions] = useState<any>([]);
  const { groupTableDetail } = analyzeManageStore;

  const init_historyData = Form.useWatch("is_his", form);
  const sample_bath = Form.useWatch("sample_bath", form);

  const getCloudSystemOptions = async () => {
    try {
      const { data } = await request.post(apiMap.dictList, {
        datas: {
          type: "proposal_cloud_system",
        },
      });
      const result = data.s_dict.map((item: ObjType) => {
        return {
          label: item.label,
          value: item.label,
        };
      });
      setCloudSystemOptions(result);
    } catch (err) {
      console.log(err);
    }
  };

  const applyAnalysis = () => {
    confirm({
      title: "申请线下分析",
      icon: null,
      content: (
        <div style={{ padding: "12px 0" }}>
          不想使用云平台系统分析？可申请选择线下分析
        </div>
      ),
      onOk: () => {
        setIsCloudSystem(false);
        message.success("申请成功");
      },
    });
  };

  useEffect(() => {
    getCloudSystemOptions();
  }, []);

  useEffect(() => {
    setIsCloudSystem(!!form.getFieldValue("cloud_system"));
  }, [form.getFieldValue("cloud_system")]);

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
                disabled
                placeholder="请输入订单编号"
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
                disabled
                placeholder="请输入合同编号"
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
                disabled
                placeholder="请输入产品名称"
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
                disabled
                placeholder="请输入建库类型"
              />
            </Form.Item>
          </Col>

          {isCloudSystem && (
            <Col
              span={7}
              offset={1}
            >
              <Form.Item
                label="云平台账号"
                name={"account"}
                rules={[
                  { required: true, message: "请输入云平台账号" },
                  { min: 6, message: "云平台账号长度不能小于6位" },
                  {
                    async validator(_: any, value: string) {
                      // 如果值为空，不进行验证
                      if (!value) {
                        return Promise.resolve();
                      }
                      if (value.length >= 6) {
                        try {
                          const data = await request.get(
                            `https://www.genescloud.cn/api/v1/user/userunique/${value}`
                          );
                          if (data?.code === 2000 && data?.user_count === 1) {
                            return Promise.resolve();
                          }
                          return Promise.reject(new Error("云平台账号不存在"));
                        } catch (err: any) {
                          return Promise.reject(new Error("云平台账号不存在"));
                        }
                      }
                    },
                  },
                ]}
              >
                <Input
                  disabled={groupTableDetail?.protein?.tab === 2}
                  placeholder="请输入云平台账号"
                />
              </Form.Item>
            </Col>
          )}

          {isCloudSystem && (
            <Col
              span={7}
              offset={1}
            >
              <Form.Item
                label="云平台系统"
                name={"cloud_system"}
                rules={[{ required: true, message: "请选择云平台系统" }]}
              >
                <Select
                  disabled={groupTableDetail?.protein?.tab === 2}
                  options={cloudSystemOptions}
                  placeholder={"请选择云平台系统"}
                />
              </Form.Item>
            </Col>
          )}

          {isCloudSystem && (
            <Col span={1}>
              <QuestionCircleOutlined
                onClick={applyAnalysis}
                style={{
                  color: "#888",
                  fontSize: "16px",
                  margin: "6px 0 0 10px",
                  cursor: "pointer",
                }}
              />
            </Col>
          )}

          <Col
            span={isCloudSystem ? 14 : 13}
            offset={isCloudSystem ? 0 : 1}
          >
            <Form.Item
              label="是否跟历史项目一起分析"
              name="is_his"
              rules={[{ required: true, message: "请选择" }]}
            >
              <Select
                placeholder="请选择"
                options={options}
                disabled={groupTableDetail?.protein?.tab === 2}
              />
            </Form.Item>
          </Col>

          {init_historyData === 1 && (
            <Col span={1}>
              <AddHistoryButton
                sample_bath={sample_bath}
                onChange={(data) =>
                  setHistoryProjectData(((preData: any) => [
                    ...data,
                    ...preData,
                  ]) as any)
                }
                disabled={groupTableDetail?.protein?.tab === 2}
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
                disabled={groupTableDetail?.protein?.tab === 2}
                onChange={(value) => setIsOtherData(value === 1)}
              />
            </Form.Item>
          </Col>
        </Row>
        <OtherDataAnalysis
          open={isOtherData}
          sample_bath={form.getFieldValue("sample_bath")}
          onChange={otherDataChange}
          setOpen={setIsOtherData}
        />
      </Card>
      <SpeciesExplain />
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
                disabled={groupTableDetail?.protein?.tab === 2}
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
                disabled={groupTableDetail?.protein?.tab === 2}
                placeholder="请输入物种中文名"
              />
            </Form.Item>
          </Col>

          <Col span={16}>
            <Form.Item
              label="参考数据库链接"
              name="reference_database_link"
            >
              <Input
                disabled={groupTableDetail?.protein?.tab === 2}
                placeholder="若蛋白数据库参考链接表格有对应链接，请备注编号，若没有，请备注具体链接"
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
                link.href = "/files/protein.xlsx";
                link.download = "protein.xlsx";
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
