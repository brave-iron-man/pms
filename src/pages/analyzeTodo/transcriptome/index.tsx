import { useEffect, useMemo, useState } from "react";
import Buttons from "../components/buttons";
import { Form, Input, message } from "antd";
import SpeciesExplain from "./speciesExplain";
import SampleList from "./sampleList";
import SampleExplain from "./sampleExplain";
import CompareGroup from "./compareGroup";
import CompareExplain from "./compareExplain";
import VennList from "./vennList";
import FormSubmit from "./formSubmit";
import request, { apiMap } from "@/server";
import analyzeManageStore, {
  GroupTableType,
} from "@/stores/analyzeManageStore";
import { nanoid } from "nanoid";
import style from "../styles/index.module.scss";

const Index = () => {
  const { groupTableDetail } = analyzeManageStore;
  const [form] = Form.useForm();
  const [remarkForm] = Form.useForm();
  const [sampleList, setSampleList] = useState<ObjType[]>([]);
  const [fullSampleList, setFullSampleList] = useState<ObjType[]>([]);
  const [compareGroupData, setCompareGroupData] = useState<ObjType[]>([]);
  const [vennData, setVennData] = useState<ObjType[]>([]);
  const [outSourceLink, setOutSourceLink] = useState<string>("");

  const groupOptions = useMemo(() => {
    const allGroups = [...new Set(sampleList.map((item) => item.groupName))];
    const options = allGroups.map((item) => ({
      label: item,
      value: item,
    }));
    return options;
  }, [sampleList]);

  const vennOptions = useMemo(() => {
    const options = compareGroupData.map((item: ObjType) => {
      return {
        label: item.compareMethod,
        value: item.compareMethod,
      };
    });
    return options;
  }, [compareGroupData]);

  const groupMethodsData = useMemo(() => {
    const compareMethods = compareGroupData.map((item) => item.compareMethod);
    return compareMethods;
  }, [compareGroupData]);

  const submitForm = async (callBack?: () => Promise<void>) => {
    try {
      const { order_code, contract_code, name_cn, project_type, ...values } =
        await form.validateFields();
      const { data } = await request.post(apiMap.groupMangeSave, {
        l_grouporder: {
          id: groupTableDetail.transcriptome?.id,
          type: groupTableDetail.transcriptome?.type,
          status: groupTableDetail.transcriptome?.tab,
          account: values.account,
          cloud_system: values.cloud_system,
          contract_code: values.contract_code,
          is_his: values.is_his,
          is_other_sources: values.is_other_sources,
          sources_link: outSourceLink,
        },
        groupExp: {
          spec_name: values.spec_name,
          spec_ld: values.spec_ld,
          is_para: values.is_para,
          para_link: values.para_link,
          json_content: JSON.stringify({
            compareList: compareGroupData,
            vennList: vennData,
            species: values.species,
          }),
        },
        GroupSample: sampleList.map((item) => {
          const { groupName, ...rest } = item;
          return rest;
        }),
        GroupSampleExp: sampleList.map((item) => {
          return {
            rep_samName: item.rep_samName,
            json_content: JSON.stringify({
              groupName: item.groupName,
            }),
          };
        }),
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
      let groupexp_json: ObjType = {};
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
              let sample_json: ObjType = {};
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
                groupName: sample_json?.groupName || "",
              };
            } catch (parseError) {
              console.error(`解析第${index}个样本的数据失败:`, parseError);
              return null;
            }
          })
          .filter(Boolean); // 过滤null值
      };

      // 从l_sampleorderdetail获取样本数据
      const getOrderDetailSamples = () => {
        if (!Array.isArray(data?.l_sampleorderdetail)) return [];

        return data.l_sampleorderdetail
          .map((item: ObjType) => {
            if (!item) return null;
            return {
              id: item.id || nanoid(),
              name_cn: item.name_cn || "",
              sample_bath: item.sample_bath || "",
              remark: item.remark || "",
              rep_samName: item.rep_samName || "",
            };
          })
          .filter(Boolean); // 过滤null值
      };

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
          species: groupexp_json?.species,
          contract_code: data.l_sampleorder[0]?.contract_code || "",
          project_type: data.l_sampleorder[0]?.project_type || "",
          name_cn: data.l_sampleorder[0]?.name_cn || "",
          sample_bath: data.l_sampleorder[0].sample_bath,
        });
        setCompareGroupData(groupexp_json?.compareList || []);
        setVennData(groupexp_json?.vennList || []);
        setSampleList(sample_list);
        // 设置完整样本列表
        setFullSampleList(getOrderDetailSamples());
      }
    } catch (e) {
      console.log(e);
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
    if (groupTableDetail?.transcriptome?.id) {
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
      getFormData(groupTableDetail?.transcriptome?.id);
    }
  }, [groupTableDetail?.transcriptome?.id]); // 直接依赖id而不是整个对象

  return (
    <div className={"global-container"}>
      <div className={style.header}>
        <div>转录组分组表提交</div>
        <Buttons
          saveMethod={submitForm}
          name={GroupTableType.transcriptome}
          remarkForm={remarkForm}
        />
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
          setHistoryProjectData={setSampleList}
          otherDataChange={otherDataChange}
        />
        <SpeciesExplain />
        <SampleList
          sampleList={sampleList}
          fullSampleList={fullSampleList}
          setSampleList={setSampleList}
        />
        <SampleExplain />
        <CompareGroup
          groupOptions={groupOptions}
          compareGroupData={compareGroupData}
          setCompareGroupData={setCompareGroupData}
        />
        <CompareExplain />
        <VennList
          vennData={vennData}
          setVennData={setVennData}
          vennOptions={vennOptions}
          groupMethodsData={groupMethodsData}
        />
      </div>
    </div>
  );
};

export default Index;
