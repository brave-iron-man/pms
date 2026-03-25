import { useEffect, useState } from "react";
import { Form, message, Input } from "antd";
import SpeciesExplain from "./speciesExplain";
import SampleList from "./sampleList";
import FormSubmit from "./formSubmit";
import { analyzeManageStore } from "@/stores";
import { GroupTableType } from "@/stores/analyzeManageStore";
import Buttons from "../components/buttons";
import request, { apiMap } from "@/server";
import style from "../styles/index.module.scss";
import { separateGroupNameFields } from "@/utils/addGroups";
import { nanoid } from "nanoid";

const Index = () => {
  const [form] = Form.useForm();
  const [remarkForm] = Form.useForm();
  const [sampleList, setSampleList] = useState<ObjType[]>([]);
  const [fullSampleList, setFullSampleList] = useState<ObjType[]>([]);
  const [outSourceLink, setOutSourceLink] = useState<string>("");
  const { groupTableDetail } = analyzeManageStore;

  const submitForm = async (callBack?: () => Promise<void>) => {
    try {
      const { order_code, contract_code, name_cn, project_type, ...values } =
        await form.validateFields();

      // 预处理样本数据：只遍历一次sampleList数组，同时构建两个所需的数组
      const groupSample: ObjType[] = [];
      const groupSampleExp: ObjType[] = [];
      sampleList.forEach(item => {
        const { otherFields, targetFields } = separateGroupNameFields(
          item,
          "groupName"
        );
        groupSample.push(otherFields);
        groupSampleExp.push({
          rep_samName: item.rep_samName,
          json_content: JSON.stringify(targetFields)
        });
      });

      const { data } = await request.post(apiMap.groupMangeSave, {
        l_grouporder: {
          id: groupTableDetail?.macroVirus?.id,
          type: groupTableDetail?.macroVirus?.type,
          status: groupTableDetail?.macroVirus?.tab,
          account: values.account,
          cloud_system: values.cloud_system,
          contract_code: values.contract_code,
          is_his: values.is_his,
          is_other_sources: values.is_other_sources,
          sources_link: outSourceLink
        },
        groupExp: {
          json_content: JSON.stringify({
            is_remove_host: values.is_remove_host,
            host_link: values.host_link,
            database_selection: values.database_selection,
            focus_content: values.focus_content
          })
        },
        GroupSample: groupSample,
        GroupSampleExp: groupSampleExp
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
      // 安全地解析groupexp_json
      let groupexp_json = {
        is_remove_host: -1,
        host_link: "",
        focus_content: ""
      };
      if (data?.l_groupexp?.json_content) {
        try {
          groupexp_json = JSON.parse(data.l_groupexp.json_content);
        } catch (parseError) {
          console.error("解析groupexp_json失败:", parseError);
        }
      }

      // 从l_groupsample获取并处理样本数据
      const getGroupSamples = () => {
        if (!Array.isArray(data?.l_groupsample)) return [];

        return data.l_groupsample
          .map((item: ObjType, index: number) => {
            if (!item) return null;

            try {
              let sample_json = {};
              if (data.l_groupsampleexp?.[index]?.json_content) {
                sample_json = JSON.parse(
                  data.l_groupsampleexp[index].json_content
                );
              }

              return {
                id: item.id || "",
                name_cn: item.name_cn || "",
                remark: item.remark || "",
                rep_samName: item.rep_samName || "",
                sample_bath: item.sample_bath || "",
                ...sample_json
              };
            } catch (parseError) {
              console.error(`解析第${index}个样本的数据失败:`, parseError);
              return null;
            }
          })
          .filter(Boolean);
      };

      // 从l_sampleorderdetail获取样本数据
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
              rep_samName: item.rep_samName || ""
            };
          })
          .filter(Boolean);
      };

      // 双来源模式：优先使用getGroupSamples()，如果为空则使用getOrderDetailSamples()
      let sample_list: ObjType[] =
        getGroupSamples().length > 0
          ? getGroupSamples()
          : getOrderDetailSamples();

      if (data) {
        form.setFieldsValue({
          account: data.l_grouporder?.account,
          cloud_system: data.l_grouporder?.cloud_system,
          is_his: data.l_grouporder?.is_his,
          is_other_sources: data.l_grouporder?.is_other_sources,
          spec_name: data.l_groupexp?.spec_name,
          spec_ld: data.l_groupexp?.spec_ld,
          is_para: data.l_groupexp?.is_para,
          para_link: data.l_groupexp?.para_link,
          is_remove_host: groupexp_json?.is_remove_host,
          host_link: groupexp_json?.host_link,
          database_selection: "NCBI",
          focus_content: groupexp_json?.focus_content,
          contract_code: data.l_sampleorder?.[0]?.contract_code || "",
          project_type: data.l_sampleorder?.[0]?.project_type || "",
          name_cn: data.l_sampleorder?.[0]?.name_cn || "",
          sample_bath: data.l_sampleorder?.[0]?.sample_bath
        });
        setSampleList(sample_list);
        setFullSampleList(getOrderDetailSamples());
      }
    } catch (e) {
      console.log(e);
    }
  };

  const otherDataChange = (values: ObjType) => {
    // 校验插入数据的rep_samName与现有sampleList中的rep_samName是否重复
    const existingRepSamNames = new Set(
      sampleList.map(item => item.rep_samName)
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
    if (groupTableDetail?.macroVirus?.id) {
      // 重置组件本地状态，确保每次加载新数据时都是干净的状态
      setSampleList([]);
      setFullSampleList([]);
      setOutSourceLink("");
      // 重置表单
      form.resetFields();
      remarkForm.resetFields();
      // 获取新数据
      getFormData(groupTableDetail?.macroVirus?.id);
    }
  }, [groupTableDetail?.macroVirus?.id]); // 直接依赖id而不是整个对象

  return (
    <div className={"global-container"}>
      <div className={style.header}>
        <div>宏病毒分组表提交</div>
        <div>
          <Buttons
            saveMethod={submitForm}
            name={GroupTableType.macroVirus}
            remarkForm={remarkForm}
          />
        </div>
      </div>
      <div className={style.content}>
        <Form form={remarkForm} layout="vertical">
          <Form.Item label="分组表备注" name="remark">
            <Input.TextArea
              autoSize={{ minRows: 2, maxRows: 4 }}
              placeholder={"请输入分组表备注"}
            />
          </Form.Item>
        </Form>
        <FormSubmit
          form={form}
          setHistoryProjectData={setSampleList}
          otherDataChange={otherDataChange}
        />
        <SpeciesExplain />
        <SampleList
          fullSampleList={fullSampleList}
          sampleList={sampleList}
          setSampleList={setSampleList}
        />
      </div>
    </div>
  );
};

export default Index;
