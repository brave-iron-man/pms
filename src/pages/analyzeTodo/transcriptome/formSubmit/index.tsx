import { useEffect, useState } from "react";
import {
  Card,
  Col,
  Form,
  Input,
  Radio,
  Row,
  Select,
  Modal,
  message
} from "antd";
import { QuestionCircleOutlined } from "@ant-design/icons";
import { FormInstance } from "antd/lib";
import AddHistoryButton from "../../components/addHistoryButton";
import OtherDataAnalysis from "../../components/otherDataAnalysis";
import request, { apiMap } from "@/server";
import { analyzeManageStore } from "@/stores";
import { BaseButton } from "@/uiComponents";
import type { RuleObject } from "antd/es/form";

interface IProps {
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
  const { form, setHistoryProjectData, otherDataChange } = props;
  const [isCloudSystem, setIsCloudSystem] = useState<boolean>(true);
  const [isOtherData, setIsOtherData] = useState<boolean>(false);
  const [speciesOptions, setSpeciesOptions] = useState<any>([]);
  const [cloudSystemOptions, setCloudSystemOptions] = useState<any>([]);
  const { groupTableDetail } = analyzeManageStore;

  const getCloudSystemOptions = async () => {
    try {
      const { data } = await request.post(apiMap.dictList, {
        datas: {
          type: "proposal_cloud_system"
        }
      });
      const result = data.s_dict.slice(1).map((item: ObjType) => {
        return {
          label: item.label,
          value: item.label
        };
      });
      setCloudSystemOptions(result);
    } catch (err) {
      console.log(err);
    }
  };

  const init_historyData = Form.useWatch("is_his", form);
  const init_isPara = Form.useWatch("is_para", form);
  const sample_bath = Form.useWatch("sample_bath", form);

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

  const getSpeciesOption = async () => {
    try {
      const { data } = await request.post(apiMap.dictList, {
        datas: {
          type: "group_species"
        }
      });
      const result = data.s_dict.map((item: ObjType) => {
        return {
          label: item.label,
          value: item.label
        };
      });
      setSpeciesOptions(result);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getSpeciesOption();
    getCloudSystemOptions();
  }, []);

  useEffect(() => {
    setIsCloudSystem(!!form.getFieldValue("cloud_system"));
  }, [form.getFieldValue("cloud_system")]);

  // 自定义校验逻辑
  const checkNumberRules = (_: RuleObject, value: any) => {
    if (!value) {
      return Promise.resolve();
    }

    // 判断首个字符是否为数字 (\d 代表数字 0-9)
    if (/^\d/.test(value)) {
      // 如果首字符是数字，再判断整个字符串是否全为数字
      if (!/^\d+$/.test(value)) {
        return Promise.reject(
          new Error("首字符为数字时，后续内容也必须全是数字")
        );
      }
    }

    // 首字符不是数字的情况，直接校验通过
    return Promise.resolve();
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
                  disabled={groupTableDetail?.transcriptome?.tab === 2}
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
                  disabled={groupTableDetail?.transcriptome?.tab === 2}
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
                disabled={groupTableDetail?.transcriptome?.tab === 2}
                placeholder={"请选择"}
                options={options}
              />
            </Form.Item>
          </Col>

          {init_historyData === 1 && (
            <Col span={1}>
              <AddHistoryButton
                disabled={groupTableDetail?.transcriptome?.tab === 2}
                sample_bath={sample_bath}
                onChange={data =>
                  setHistoryProjectData(((preData: any) => {
                    return [...data, ...preData];
                  }) as any)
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
                disabled={groupTableDetail?.transcriptome?.tab === 2}
                placeholder="请选择"
                options={options}
                onChange={value => setIsOtherData(value === 1)}
              />
            </Form.Item>
          </Col>
        </Row>
        <OtherDataAnalysis
          sample_bath={form.getFieldValue("sample_bath")}
          open={isOtherData}
          setOpen={setIsOtherData}
          onChange={otherDataChange}
        />
      </Card>
      <Card title={"物种信息"} style={{ marginTop: "20px" }}>
        <Row>
          <Col span={7}>
            <Form.Item
              label="物种中文名"
              name="spec_name"
              rules={[{ required: true, message: "请输入物种中文名" }]}
            >
              <Input
                disabled={groupTableDetail?.transcriptome?.tab === 2}
                placeholder={"请输入物种中文名"}
              />
            </Form.Item>
          </Col>

          <Col span={7} offset={1}>
            <Form.Item
              label="物种拉丁名"
              name="spec_ld"
              rules={[{ required: true, message: "请输入物种拉丁名" }]}
            >
              <Input
                disabled={groupTableDetail?.transcriptome?.tab === 2}
                placeholder="请输入物种中文名"
              />
            </Form.Item>
          </Col>

          <Col span={7} offset={1}>
            <Form.Item
              label="物种大类"
              name="species"
              rules={[{ required: true, message: "请选择物种大类" }]}
            >
              <Select
                disabled={groupTableDetail?.transcriptome?.tab === 2}
                options={speciesOptions}
                placeholder="请选择物种大类"
              />
            </Form.Item>
          </Col>

          <Col span={24}>
            <Form.Item label="是否有参" name="is_para">
              <Radio.Group
                disabled={groupTableDetail?.transcriptome?.tab === 2}
                options={options}
              />
            </Form.Item>
          </Col>

          {init_isPara === 1 && (
            <Col span={16}>
              <Form.Item
                label="有参链接"
                name="para_link"
                rules={[
                  { required: true, message: "请输入有参链接" },
                  { validator: checkNumberRules } // 绑定自定义校验
                ]}
              >
                <Input
                  disabled={groupTableDetail?.transcriptome?.tab === 2}
                  placeholder="链接：有参转录组，必填，请在参考基因组列表中选择，有则写编号，无则写自己确认好的链接"
                />
              </Form.Item>
            </Col>
          )}
          {init_isPara === 1 && (
            <>
              <Col span={24}></Col>
              <Col span={7} offset={2}>
                <BaseButton
                  type={"cancel"}
                  icon={"icon-down"}
                  onClick={() => {
                    const link = document.createElement("a");
                    link.href = "/files/transcriptome.xlsx";
                    link.download = "transcriptome.xlsx";
                    link.click();
                  }}
                >
                  参考基因组列表.excel
                </BaseButton>
              </Col>
            </>
          )}
        </Row>
      </Card>
    </Form>
  );
};

export default Index;
