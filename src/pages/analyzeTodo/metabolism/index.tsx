import { useEffect, useMemo, useState } from "react";
import Buttons from "../components/buttons";
import { Form, Input, message } from "antd";
import { GroupTableType } from "@/stores/analyzeManageStore";
import SpeciesExplain from "./speciesExplain";
import SampleList from "./sampleList";
import CompareGroup from "./compareGroup";
import VennList from "./vennList";
import FormSubmit from "./formSubmit";
import request, { apiMap } from "@/server";
import { analyzeManageStore } from "@/stores";
import style from "../styles/index.module.scss";
import { nanoid } from "nanoid";

const Index = () => {
  const [form] = Form.useForm();
  const [remarkForm] = Form.useForm();
  const [sampleList, setSampleList] = useState<ObjType[]>([]);
  const [fullSampleList, setFullSampleList] = useState<ObjType[]>([]);
  const [compareGroupData, setCompareGroupData] = useState<ObjType[]>([]);
  const [vennData, setVennData] = useState<ObjType[]>([]);
  const [outSourceLink, setOutSourceLink] = useState<string>("");
  const { groupTableDetail } = analyzeManageStore;

  const groupOptions = useMemo(() => {
    const allgroups = [...new Set(sampleList.map((item) => item.groupName))];
    const options = allgroups.map((item) => ({
      label: item,
      value: item,
    }));
    return options;
  }, [sampleList]);

  const submitForm = async (callBack?: () => Promise<void>) => {
    try {
      const { order_code, contract_code, product, lib_type, ...values } =
        await form.validateFields();
      const { data } = await request.post(apiMap.groupMangeSave, {
        l_grouporder: {
          id: groupTableDetail?.metabolism?.id || "",
          type: groupTableDetail?.metabolism?.type || "",
          status: groupTableDetail?.metabolism?.tab || "",
          account: values?.account || "",
          cloud_system: values?.cloud_system || "",
          is_his: values?.is_his || false,
          is_other_sources: values?.is_other_sources || false,
          sources_link: outSourceLink || "",
        },
        groupExp: {
          spec_name: values?.spec_name || "",
          spec_ld: values?.spec_ld || "",
          json_content: JSON.stringify({
            compareList: Array.isArray(compareGroupData)
              ? compareGroupData
              : [],
            vennList: Array.isArray(vennData) ? vennData : [],
          }),
        },
        GroupSample: Array.isArray(sampleList)
          ? sampleList.map((item) => {
              if (!item) return {};
              const { groupName, ...rest } = item;
              return rest;
            })
          : [],
        GroupSampleExp: Array.isArray(sampleList)
          ? sampleList.map((item) => {
              if (!item)
                return { rep_samName: "", json_content: JSON.stringify({}) };
              return {
                rep_samName: item.rep_samName || "",
                json_content: JSON.stringify({
                  groupName: item.groupName || "",
                }),
              };
            })
          : [],
      });
      if (data?.result === "success") {
        callBack?.();
      } else {
        message.error(data?.msg);
      }
    } catch (e: any) {
      message.error(e.message);
    }
  };

  const getFormData = async (id: string) => {
    try {
      const { data } = await request.get(apiMap.groupManageDetail + id);
      console.log("详情数据", data);

      // 安全地获取并解析 groupExp json 内容
      let groupexp_json = { compareList: [], vennList: [] };
      if (data?.l_groupexp?.json_content) {
        try {
          groupexp_json = JSON.parse(data.l_groupexp.json_content);
        } catch (parseError) {
          console.error("解析 groupexp_json 失败:", parseError);
        }
      }

      // 安全地生成 sample_list - 双来源模式
      const getGroupSamples = () => {
        if (!Array.isArray(data?.l_groupsample)) return [];

        return data.l_groupsample
          .map((item: ObjType, index: number) => {
            if (!item) return null;

            let groupName = "";
            try {
              const groupExpItem = data.l_groupsampleexp?.[index];
              if (groupExpItem?.json_content) {
                const parsedContent = JSON.parse(groupExpItem.json_content);
                groupName = parsedContent?.groupName || "";
              }
            } catch (parseError) {
              console.error(`解析第${index}个样本的groupName失败:`, parseError);
            }

            return {
              id: item.id || "",
              name_cn: item.name_cn || "",
              remark: item.remark || "",
              rep_samName: item.rep_samName || "",
              sample_bath: item.sample_bath || "",
              groupName: groupName,
            };
          })
          .filter(Boolean);
      };

      const getOrderDetailSamples = () => {
        if (!Array.isArray(data?.l_sampleorderdetail)) return [];

        return data.l_sampleorderdetail
          .map((item: ObjType) => {
            if (!item) return null;

            return {
              id: nanoid(),
              name_cn: item.name_cn || "",
              sample_bath: item.sample_bath || "",
              remark: item.remark || "",
              rep_samName: item.rep_samName || "",
              groupName: "",
            };
          })
          .filter(Boolean);
      };

      let sample_list: ObjType[] =
        getGroupSamples().length > 0
          ? getGroupSamples()
          : getOrderDetailSamples();

      if (data) {
        form.setFieldsValue({
          account: data.l_grouporder?.account || "",
          cloud_system: data.l_grouporder?.cloud_system || "",
          is_his: data.l_grouporder?.is_his || false,
          is_other_sources: data.l_grouporder?.is_other_sources || false,
          spec_name: data.l_groupexp?.spec_name || "",
          spec_ld: data.l_groupexp?.spec_ld || "",
          contract_code: data.l_sampleorder[0]?.contract_code || "",
          project_type: data.l_sampleorder[0]?.project_type || "",
          name_cn: data.l_sampleorder[0]?.name_cn || "",
          sample_bath: data.l_sampleorder[0]?.sample_bath || "",
        });
        setCompareGroupData(groupexp_json?.compareList || []);
        setVennData(groupexp_json?.vennList || []);
        setSampleList(sample_list);
        setFullSampleList(getOrderDetailSamples());
      }
    } catch (e) {
      console.log(e);
      // 可以添加适当的错误提示
      message.error("获取表单数据失败，请稍后重试");
    }
  };

  const otherDataChange = (values: ObjType) => {
    // 校验插入数据的rep_samName与现有sampleList中的rep_samName是否重复
    const existingRepSamNames = new Set(
      sampleList.map((item) => item.rep_samName)
    );
    const duplicateRepSamNames = values.sampleList.filter((item: ObjType) =>
      existingRepSamNames.has(item.rep_samName)
    );

    if (duplicateRepSamNames.length > 0) {
      // 找到重复的rep_samName
      const duplicateNames = duplicateRepSamNames
        .map((item: ObjType) => item.rep_samName)
        .join(", ");
      setTimeout(() => {
        message.error(
          `结题报告中展示的样品名称[${duplicateNames}]已存在，请不要重复输入！`
        );
      }, 500);
      return; // 终止插入操作
    }

    setSampleList([...sampleList, ...values.sampleList]);
    setOutSourceLink(values.sources_link);
  };

  useEffect(() => {
    if (groupTableDetail?.metabolism?.id) {
      // 重置组件本地状态，确保每次加载新数据时都是干净的状态
      setSampleList([]);
      setFullSampleList([]);
      setCompareGroupData([]);
      setVennData([]);
      setOutSourceLink("");
      // 重置表单
      form.resetFields();
      remarkForm.resetFields();
      // 获取新数据
      getFormData(groupTableDetail?.metabolism?.id);
    }
  }, [groupTableDetail?.metabolism?.id]); // 直接依赖id而不是整个对象

  return (
    <div className={"global-container"}>
      <div className={style.header}>
        <div>代谢分组表提交</div>
        <div>
          <Buttons
            saveMethod={submitForm}
            name={GroupTableType.metabolism}
            remarkForm={remarkForm}
          />
        </div>
      </div>
      <div className={style.content}>
        <Form
          form={remarkForm}
          layout="vertical"
        >
          <Form.Item
            label="分组表备注"
            name="remark"
          >
            <Input.TextArea
              autoSize={{ minRows: 2, maxRows: 4 }}
              placeholder={"请输入分组表备注"}
            />
          </Form.Item>
        </Form>
        <FormSubmit
          form={form}
          otherDataChange={otherDataChange}
          setHistoryProjectData={setSampleList}
        />
        <SpeciesExplain />
        <SampleList
          fullSampleList={fullSampleList}
          sampleList={sampleList}
          setSampleList={setSampleList}
        />
        <CompareGroup
          groupOptions={groupOptions}
          compareGroupData={compareGroupData}
          setCompareGroupData={setCompareGroupData}
        />
        <VennList
          vennData={vennData}
          setVennData={setVennData}
          vennOptions={groupOptions}
        />
      </div>
    </div>
  );
};

export default Index;
