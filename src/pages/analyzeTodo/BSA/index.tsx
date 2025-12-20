import { useEffect, useMemo, useState } from "react";
import { Form, message, Input } from "antd";
import SpeciesExplain from "./speciesExplain";
import CompareExplain from "./compareExplain";
import SampleList from "./sampleList";
import FormSubmit from "./formSubmit";
import CompareGroup from "./compareGroup";
import SampleInfo from "./sampleInfo";
import request, { apiMap } from "@/server";
import { FormListType } from "./compareGroup/config";
import { nanoid } from "nanoid";
import { analyzeManageStore } from "@/stores";
import { GroupTableType } from "@/stores/analyzeManageStore";
import Buttons from "../components/buttons";
import style from "../styles/index.module.scss";

const extractFamilyFields = <T extends Record<string, any>>(
  obj: T
): Partial<T> => {
  const result = {} as Partial<T>;

  // 定义需要筛选的前缀
  const prefixes = [
    "father",
    "son",
    "wildFather",
    "wildSon",
    "mutationFather",
    "mutationSon",
  ] as const;

  // 遍历对象的所有属性
  for (const key in obj) {
    // 检查属性是否以指定前缀开头
    if (prefixes.some((prefix) => key.startsWith(prefix))) {
      result[key as keyof T] = obj[key];
    }
  }

  return result;
};

const Index = () => {
  const [form] = Form.useForm();
  const [remarkForm] = Form.useForm();
  const [sampleList, setSampleList] = useState<ObjType[]>([]);
  const [fullSampleList, setFullSampleList] = useState<ObjType[]>([]);
  const [outSourceLink, setOutSourceLink] = useState<string>("");
  const [compareFields, setCompareFields] = useState<ObjType>({});
  const [formList, setFormList] = useState<FormListType>({
    father: [],
    son: [],
    wildFather: [],
    mutationFather: [],
    wildSon: [],
    mutationSon: [],
  });
  const { groupTableDetail } = analyzeManageStore;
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

  const groupOptions = useMemo(() => {
    const allGroups = [...new Set(sampleList.map((item) => item.groupName))];
    const options = allGroups.map((item) => ({
      label: item,
      value: item,
    }));
    return options;
  }, [sampleList]);

  const submitForm = async (callBack?: () => Promise<void>) => {
    try {
      const { order_code, contract_code, product, lib_type, ...values } =
        await form.validateFields();
      const compareFieldsData = extractFamilyFields(values);
      setCompareFields(compareFieldsData);
      const { data } = await request.post(apiMap.groupMangeSave, {
        l_grouporder: {
          id: groupTableDetail?.BSA?.id,
          type: groupTableDetail?.BSA?.type,
          status: groupTableDetail?.BSA?.tab,
          account: values.account || "",
          cloud_system: values.cloud_system || "",
          contract_code: values.contract_code,
          is_his: values.is_his,
          is_other_sources: values.is_other_sources,
          sources_link: outSourceLink,
        },
        groupExp: {
          spec_name: values.spec_name,
          spec_ld: values.spec_ld,
          json_content: JSON.stringify({
            gene_size: values.gene_size,
            item_type: values.item_type,
            gene_link: values.gene_link,
            parent_source: values.parent_source,
            other_parent_source: values.other_parent_source,
            child_type: values.child_type,
            other_child_type: values.other_child_type,
            is_ems: values.is_ems,
            other_mutation_type: values.other_mutation_type,
            f2: values.f2,
            ...compareFieldsData,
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
              rep_samName: item.rep_samName || "",
              groupName: "",
            };
          })
          .filter(Boolean);
      };

      // 双来源模式：优先使用getGroupSamples()，如果为空则使用getOrderDetailSamples()
      let sample_list: ObjType[] =
        getGroupSamples().length > 0
          ? getGroupSamples()
          : getOrderDetailSamples();

      const {
        gene_size,
        gene_link,
        item_type,
        parent_source,
        other_parent_source,
        child_type,
        other_child_type,
        is_ems,
        other_mutation_type,
        f2,
        ...restParams
      } = groupexp_json;

      if (data) {
        form.setFieldsValue({
          account: data.l_grouporder.account,
          cloud_system: data.l_grouporder.cloud_system,
          is_his: data.l_grouporder.is_his,
          is_other_sources: data.l_grouporder.is_other_sources,
          contract_code: data.l_sampleorder?.[0]?.contract_code || "",
          project_type: data.l_sampleorder?.[0]?.project_type || "",
          name_cn: data.l_sampleorder?.[0]?.name_cn || "",
          sample_bath: data.l_sampleorder?.[0]?.sample_bath || "",
          spec_name: data.l_groupexp?.spec_name,
          spec_ld: data.l_groupexp?.spec_ld,
          gene_size,
          gene_link,
          item_type,
          parent_source,
          other_parent_source,
          child_type,
          other_child_type,
          is_ems,
          other_mutation_type,
          f2,
          ...restParams,
        });
        setSampleList(sample_list);
        setFullSampleList(getOrderDetailSamples());
      }
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    if (groupTableDetail?.BSA?.id) {
      // 重置组件本地状态，确保每次加载新数据时都是干净的状态
      setSampleList([]);
      setFullSampleList([]);
      setOutSourceLink("");
      setCompareFields({});
      setFormList({
        father: [],
        son: [],
        wildFather: [],
        mutationFather: [],
        wildSon: [],
        mutationSon: [],
      });
      // 重置表单
      form.resetFields();
      remarkForm.resetFields();
      // 获取新数据
      getFormData(groupTableDetail?.BSA?.id);
    }
  }, [groupTableDetail?.BSA?.id]); // 直接依赖id而不是整个对象

  return (
    <div className={"global-container"}>
      <div className={style.header}>
        <div>BSA分组表提交</div>
        <div>
          <Buttons
            saveMethod={submitForm}
            name={GroupTableType.BSA}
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
          setHistoryProjectData={setSampleList}
          otherDataChange={otherDataChange}
        />
        <SpeciesExplain />
        <SampleList
          fullSampleList={fullSampleList}
          sampleList={sampleList}
          setSampleList={setSampleList}
        />
        <CompareExplain />
        <CompareGroup
          form={form}
          formList={formList}
          setFormList={setFormList}
          compareFields={compareFields}
          groupOptions={groupOptions}
        />
        <SampleInfo
          form={form}
          formList={formList}
        />
      </div>
    </div>
  );
};

export default Index;
