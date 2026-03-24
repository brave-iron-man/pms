import { useEffect, useState, useRef } from "react";
import {
  Card,
  Col,
  Form,
  Input,
  Radio,
  Row,
  Select,
  Modal,
  message,
  Checkbox
} from "antd";
import { QuestionCircleOutlined } from "@ant-design/icons";
import { FormInstance } from "antd/lib";
import AddHistoryButton from "../../components/addHistoryButton";
import OtherDataAnalysis from "../../components/otherDataAnalysis";
import request, { apiMap } from "@/server";
import { analyzeManageStore } from "@/stores";

interface IProps {
  isCloudSystem: boolean;
  setIsCloudSystem: (value: boolean) => void;
  form: FormInstance;
  otherDataChange: (data: ObjType) => void;
  setHistoryProjectData: (data: ObjType[]) => void;
}

const { confirm } = Modal;

const options = [
  { label: "是", value: 1 },
  { label: "否", value: -1 }
];
const Index: React.FC<IProps> = props => {
  const {
    form,
    setHistoryProjectData,
    otherDataChange,
    isCloudSystem,
    setIsCloudSystem
  } = props;
  const [isOtherData, setIsOtherData] = useState<boolean>(false);
  const [cloudSystemOptions, setCloudSystemOptions] = useState<any>([]);
  const init_historyData = Form.useWatch("is_his", form);
  const database_selection = Form.useWatch("database_selection", form);
  const sample_bath = Form.useWatch("sample_bath", form);
  const { groupTableDetail } = analyzeManageStore;
  const validSeqTrimRef = useRef([]);

  const getCloudSystemOptions = async () => {
    try {
      const { data } = await request.post(apiMap.dictList, {
        datas: {
          type: "proposal_cloud_system"
        }
      });
      const result = data.s_dict
        .map((item: ObjType, index: number) => {
          if (index > 0) {
            return {
              label: item.label,
              value: item.label
            };
          }
        })
        .filter(Boolean);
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
      }
    });
  };

  useEffect(() => {
    if (isCloudSystem) {
      getCloudSystemOptions();
    }
  }, [isCloudSystem]);

  useEffect(() => {
    setIsCloudSystem(!!form.getFieldValue("cloud_system"));
  }, [form.getFieldValue("cloud_system")]);

  const handleCheckboxChange = (value: any) => {
    const list = [
      "需要去除非细菌序列",
      "需要去除非古菌序列",
      "需要去除非真菌序列"
    ];
    const selected = value.filter((v: any) => list.includes(v));
    if (selected.length > 1) {
      form.setFieldsValue({ seq_trim: validSeqTrimRef.current });
      message.error("不能同时选择需要去除非细菌/古菌/真菌序列选项！");
    } else {
      validSeqTrimRef.current = value;
      form.setFieldsValue({ seq_trim: value });
    }
  };

  return (
    <Form form={form} layout={"horizontal"}>
      <Card title={"项目信息"}>
        <Row>
          <Col span={7}>
            <Form.Item
              label="订单编号"
              name="sample_bath"
              rules={[{ required: true, message: "请输入订单编号" }]}
            >
              <Input disabled placeholder="请输入订单编号" />
            </Form.Item>
          </Col>

          <Col span={7} offset={1}>
            <Form.Item
              label="合同编号"
              name={"contract_code"}
              rules={[{ required: true, message: "请输入合同编号" }]}
            >
              <Input disabled placeholder="请输入合同编号" />
            </Form.Item>
          </Col>

          <Col span={7} offset={1}>
            <Form.Item
              label="产品名称"
              name="name_cn"
              rules={[{ required: true, message: "请输入产品名称" }]}
            >
              <Input disabled placeholder="请输入产品名称" />
            </Form.Item>
          </Col>

          <Col span={7}>
            <Form.Item
              label="建库类型"
              name="project_type"
              rules={[{ required: true, message: "请输入建库类型" }]}
            >
              <Input disabled placeholder="请输入建库类型" />
            </Form.Item>
          </Col>

          {isCloudSystem && (
            <Col span={7} offset={1}>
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
                    }
                  }
                ]}
              >
                <Input
                  disabled={groupTableDetail?.microbiome?.tab === 2}
                  placeholder="请输入云平台账号"
                />
              </Form.Item>
            </Col>
          )}

          {isCloudSystem && (
            <Col span={7} offset={1}>
              <Form.Item
                label="云平台系统"
                name={"cloud_system"}
                rules={[{ required: true, message: "请选择云平台系统" }]}
              >
                <Select
                  disabled={groupTableDetail?.microbiome?.tab === 2}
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
                  cursor: "pointer"
                }}
              />
            </Col>
          )}

          <Col span={isCloudSystem ? 14 : 13} offset={isCloudSystem ? 0 : 1}>
            <Form.Item
              label="是否跟历史项目一起分析"
              name="is_his"
              rules={[{ required: true, message: "请选择" }]}
            >
              <Select
                disabled={groupTableDetail?.microbiome?.tab === 2}
                placeholder="请选择"
                options={options}
              />
            </Form.Item>
          </Col>
          {init_historyData === 1 && (
            <Col span={1}>
              <AddHistoryButton
                disabled={groupTableDetail?.microbiome?.tab === 2}
                sample_bath={sample_bath}
                onChange={data =>
                  setHistoryProjectData(((preData: any) => [
                    ...data,
                    ...preData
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
                disabled={groupTableDetail?.microbiome?.tab === 2}
                placeholder="请选择"
                options={options}
                onChange={value => setIsOtherData(value === 1)}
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

      <Card title={"数据库选择与序列去除设置"} style={{ marginTop: "20px" }}>
        <Row>
          <Col span={24}>
            <Form.Item
              label="参考数据库"
              name="database_selection"
              rules={[{ required: true, message: "请输入物种中文名" }]}
            >
              <Radio.Group
                disabled={groupTableDetail?.microbiome?.tab === 2}
                options={[
                  { label: "Greengenes", value: "Greengenes" },
                  { label: "Greengenes2", value: "Greengenes2" },
                  { label: "Sliva", value: "Sliva" },
                  { label: "NCBI", value: "NCBI" },
                  { label: "Unite", value: "Unite" },
                  { label: "HOMD", value: "HOMD" },
                  { label: "Maarjam", value: "Maarjam" },
                  { label: "其他，请提供链接", value: 0 }
                ]}
              />
            </Form.Item>
          </Col>

          {database_selection === 0 && (
            <Col span={10} offset={1}>
              <Form.Item
                label="链接"
                name="database_selection_link"
                rules={[{ required: true, message: "请输入链接" }]}
              >
                <Input
                  disabled={groupTableDetail?.microbiome?.tab === 2}
                  placeholder="请输入链接"
                />
              </Form.Item>
            </Col>
          )}

          <Col span={24}>
            <Form.Item label="序列去除选择" name="seq_trim">
              <Checkbox.Group
                disabled={groupTableDetail?.microbiome?.tab === 2}
                options={[
                  { label: "需要去除非细菌序列", value: "需要去除非细菌序列" },
                  { label: "需要去除非古菌序列", value: "需要去除非古菌序列" },
                  { label: "需要去除非真菌序列", value: "需要去除非真菌序列" },
                  {
                    label: "需要去除动物宿主序列（如线粒体、叶绿体）",
                    value: "需要去除动物宿主序列（如线粒体、叶绿体）"
                  },
                  {
                    label: "需要去除植物宿主序列（如线粒体、叶绿体）",
                    value: "需要去除植物宿主序列（如线粒体、叶绿体）"
                  }
                ]}
                onChange={handleCheckboxChange}
              />
            </Form.Item>
          </Col>
        </Row>
      </Card>
    </Form>
  );
};

export default Index;
