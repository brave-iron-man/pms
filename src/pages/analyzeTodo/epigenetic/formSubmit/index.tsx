import { useEffect, useState } from "react";
import { Card, Col, Form, Input, Radio, Row, Select } from "antd";
import { FormInstance } from "antd/lib";
import AddHistoryButton from "../../components/addHistoryButton";
import OtherDataAnalysis from "../../components/otherDataAnalysis";
import SpeciesExplain from "../speciesExplain";
import httpClient, { apiMap } from "@/server";
import { useRouter } from "@/hooks";
import { BaseButton } from "@/uiComponents";
import type { RuleObject } from "antd/es/form";

interface IProps {
  form: FormInstance;
  otherDataChange: (data: ObjType) => void;
  setHistoryProjectData: (data: ObjType[]) => void;
}

const options = [
  { label: "是", value: 1 },
  { label: "否", value: -1 }
];
const Index: React.FC<IProps> = props => {
  const { location } = useRouter();
  const { form, setHistoryProjectData, otherDataChange } = props;
  const [isOtherData, setIsOtherData] = useState<boolean>(false);
  const [speciesOptions, setSpeciesOptions] = useState<any>([]);

  const init_historyData = Form.useWatch("is_his", form);
  const init_isPara = Form.useWatch("is_para", form);
  const sample_bath = Form.useWatch("sample_bath", form);

  const getSpeciesOption = async () => {
    try {
      const { data } = await httpClient.post(apiMap.dictList, {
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
  }, []);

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
              <Input placeholder="请输入订单编号" disabled={true} />
            </Form.Item>
          </Col>

          <Col span={7} offset={1}>
            <Form.Item
              label="合同编号"
              name={"contract_code"}
              rules={[{ required: true, message: "请输入合同编号" }]}
            >
              <Input placeholder="请输入合同编号" disabled={true} />
            </Form.Item>
          </Col>

          <Col span={7} offset={1}>
            <Form.Item
              label="产品类型"
              name="name_cn"
              rules={[{ required: true, message: "请输入产品名称" }]}
            >
              <Input placeholder="请输入产品名称" disabled={true} />
            </Form.Item>
          </Col>

          <Col span={7}>
            <Form.Item
              label="建库类型"
              name="project_type"
              rules={[{ required: true, message: "请输入建库类型" }]}
            >
              <Input placeholder="请输入建库类型" disabled={true} />
            </Form.Item>
          </Col>

          <Col span={13} offset={1}>
            <Form.Item
              label="是否跟历史项目一起分析"
              name="is_his"
              rules={[{ required: true, message: "请选择" }]}
            >
              <Select
                placeholder="请选择"
                options={options}
                disabled={location.state?.tab === 2}
              />
            </Form.Item>
          </Col>

          {init_historyData === 1 && (
            <AddHistoryButton
              sample_bath={sample_bath}
              disabled={location.state?.tab === 2}
              onChange={data =>
                setHistoryProjectData(((preData: any) => [
                  ...data,
                  ...preData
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
                placeholder="请选择"
                options={options}
                disabled={location.state?.tab === 2}
                onChange={value => setIsOtherData(value === 1)}
              />
            </Form.Item>
          </Col>
        </Row>
        <OtherDataAnalysis
          open={isOtherData}
          sample_bath={sample_bath}
          onChange={otherDataChange}
          setOpen={setIsOtherData}
        />
      </Card>
      <SpeciesExplain />
      <Card title={"物种信息"} style={{ marginTop: "20px" }}>
        <Row>
          <Col span={7}>
            <Form.Item
              label="物种中文名"
              name="spec_name"
              rules={[{ required: true, message: "请输入物种中文名" }]}
            >
              <Input
                disabled={location.state?.tab === 2}
                placeholder="请输入物种中文名"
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
                disabled={location.state?.tab === 2}
                placeholder="请输入物种拉丁名"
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
                options={speciesOptions}
                disabled={location.state?.tab === 2}
                placeholder="请选择物种大类"
              />
            </Form.Item>
          </Col>

          <Col span={24}>
            <Form.Item label="是否有参" name="is_para">
              <Radio.Group
                options={options}
                disabled={location.state?.tab === 2}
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
                  disabled={location.state?.tab === 2}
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
                    link.href = "/files/epigenetic.xlsx";
                    link.download = "epigenetic.xlsx";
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
