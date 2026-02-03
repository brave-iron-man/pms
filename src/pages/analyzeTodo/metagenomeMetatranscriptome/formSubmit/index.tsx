import { useEffect, useState } from "react";
import {
  Card,
  Col,
  Form,
  Input,
  message,
  Modal,
  Radio,
  Row,
  Select,
} from "antd";
import { FormInstance } from "antd/lib";
import AddHistoryButton from "../../components/addHistoryButton";
import OtherDataAnalysis from "../../components/otherDataAnalysis";
import { QuestionCircleOutlined } from "@ant-design/icons";
import httpClient, { apiMap } from "@/server";
import { analyzeManageStore } from "@/stores";

interface IProps {
  form: FormInstance;
  otherDataChange: (values: ObjType) => void;
  setHistoryProjectData: (data: ObjType[]) => void;
}

const options = [
  { label: "是", value: 1 },
  { label: "否", value: -1 },
];

const { confirm } = Modal;

const Index: React.FC<IProps> = (props) => {
  const { form, setHistoryProjectData, otherDataChange } = props;
  const [isOtherData, setIsOtherData] = useState<boolean>(false);
  const [isCloudSystem, setIsCloudSystem] = useState<boolean>(true);
  const init_historyData = Form.useWatch("is_his", form);
  const is_remove_host = Form.useWatch("is_remove_host", form);
  const sample_bath = Form.useWatch("sample_bath", form);
  const [cloudSystemOptions, setCloudSystemOptions] = useState<any>([]);
  const { groupTableDetail } = analyzeManageStore;
  const getCloudSystemOptions = async () => {
    try {
      const { data } = await httpClient.post(apiMap.dictList, {
        datas: {
          type: "proposal_cloud_system",
        },
      });
      const result = data.s_dict.slice(1).map((item: ObjType) => {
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
                          const data = await httpClient.get(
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
                  disabled={
                    groupTableDetail?.metagenomeMetatranscriptome?.tab === 2
                  }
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
                  disabled={
                    groupTableDetail?.metagenomeMetatranscriptome?.tab === 2
                  }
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
                disabled={
                  groupTableDetail?.metagenomeMetatranscriptome?.tab === 2
                }
                placeholder="请选择"
                options={options}
              />
            </Form.Item>
          </Col>

          {init_historyData === 1 && (
            <Col span={1}>
              <AddHistoryButton
                sample_bath={sample_bath}
                disabled={
                  groupTableDetail?.metagenomeMetatranscriptome?.tab === 2
                }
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
                disabled={
                  groupTableDetail?.metagenomeMetatranscriptome?.tab === 2
                }
                placeholder="请选择"
                options={options}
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
      <Card
        title="剔除宿主与数据库选择"
        style={{ marginTop: 20 }}
      >
        <Col span={7}>
          <Form.Item
            label="是否需要剔除宿主"
            name="is_remove_host"
            rules={[{ required: true, message: "请输入建库类型" }]}
          >
            <Radio.Group
              disabled={
                groupTableDetail?.metagenomeMetatranscriptome?.tab === 2
              }
              options={options}
            />
          </Form.Item>
        </Col>

        {is_remove_host === 1 && (
          <Col
            span={7}
            offset={1}
          >
            <Form.Item
              label="链接"
              name="host_link"
              rules={[{ required: true, message: "请输入建库类型" }]}
            >
              <Input
                disabled={
                  groupTableDetail?.metagenomeMetatranscriptome?.tab === 2
                }
                placeholder="宿主拉丁文名或基因组链接"
              />
            </Form.Item>
          </Col>
        )}

        <Col span={7}>
          <Form.Item
            label="参考数据库选择"
            name="database_selection"
            rules={[{ required: true, message: "请输入建库类型" }]}
          >
            <Radio.Group
              disabled={
                groupTableDetail?.metagenomeMetatranscriptome?.tab === 2
              }
              options={[
                { label: "GTDB", value: "GTDB" },
                { label: "NCBI", value: "NCBI" },
              ]}
            />
          </Form.Item>
        </Col>
      </Card>
    </Form>
  );
};

export default Index;
