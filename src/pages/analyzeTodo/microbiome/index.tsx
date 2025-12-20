import { useEffect, useState } from "react";
import { Form, message, Input } from "antd";
import SpeciesExplain from "./speciesExplain";
import SampleList from "./sampleList";
import FormSubmit from "./formSubmit";
import request, { apiMap } from "@/server";
import style from "../styles/index.module.scss";
import { separateGroupNameFields } from "@/utils/addGroups";
import { analyzeManageStore } from "@/stores";
import { GroupTableType } from "@/stores/analyzeManageStore";
import Buttons from "../components/buttons";
import { nanoid } from "nanoid";

const Index = () => {
  const [form] = Form.useForm();
  const [remarkForm] = Form.useForm();
  const [sampleList, setSampleList] = useState<ObjType[]>([]);
  const [fullSampleList, setFullSampleList] = useState<ObjType[]>([]);
  const [outSourceLink, setOutSourceLink] = useState<string>("");
  const [isCloudSystem, setIsCloudSystem] = useState<boolean>(true);
  const { groupTableDetail } = analyzeManageStore;

  const submitForm = async (callBack?: () => Promise<void>) => {
    try {
      const { order_code, contract_code, product, lib_type, ...values } = await form.validateFields();

      // 预处理样本数据：只遍历一次sampleList数组，同时构建两个所需的数组
      const groupSample: ObjType[] = [];
      const groupSampleExp: ObjType[] = [];
      sampleList.forEach((item) => {
        const { otherFields, targetFields } = separateGroupNameFields(
          item,
          "groupName"
        );
        groupSample.push(otherFields);
        groupSampleExp.push({
          rep_samName: item.rep_samName,
          json_content: JSON.stringify({
            other_tag_seq: item.other_tag_seq,
            primer_seq: item.primer_seq,
            ...targetFields,
          }),
        });
      });

      const { data } = await request.post(apiMap.groupMangeSave, {
        l_grouporder: {
          id: groupTableDetail?.microbiome?.id,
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
            database_selection:
              values.database_selection || values.database_selection_link,
            seq_trim: values.seq_trim,
          }),
        },
        GroupSample: groupSample,
        GroupSampleExp: groupSampleExp,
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
                other_tag_seq: sample_json?.other_tag_seq || "",
                primer_seq: sample_json?.primer_seq || "",
                ...sample_json,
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
            };
          })
          .filter(Boolean);
      };

      // 双来源模式：优先使用getGroupSamples()，如果为空则使用getOrderDetailSamples()
      let sample_list: ObjType[] =
        getGroupSamples().length > 0
          ? getGroupSamples()
          : getOrderDetailSamples();

      const selectionArr = [
        "Greengenes",
        "Greengenes2",
        "Sliva",
        "NCBI",
        "Unite",
        "HOMD",
        "Maarjam",
      ];
      const selectionData = selectionArr.includes(
        groupexp_json?.database_selection
      )
        ? groupexp_json.database_selection
        : 0;
      if (data) {
        form.setFieldsValue({
          account: data.l_grouporder.account,
          cloud_system: data.l_grouporder.cloud_system,
          is_his: data.l_grouporder.is_his,
          is_other_sources: data.l_grouporder.is_other_sources,
          database_selection: selectionData,
          seq_trim: groupexp_json?.seq_trim,
          database_selection_link:
            selectionData === 0 ? groupexp_json?.database_selection : undefined,
          contract_code: data.l_sampleorder[0]?.contract_code,
          project_type: data.l_sampleorder[0]?.project_type,
          name_cn: data.l_sampleorder[0]?.name_cn,
          sample_bath: data.l_sampleorder[0].sample_bath,
        });
        setSampleList(sample_list);
        setIsCloudSystem(!!data.l_grouporder.cloud_system);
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
    if (groupTableDetail?.microbiome?.id) {
      // 重置组件本地状态，确保每次加载新数据时都是干净的状态
      setSampleList([]);
      setFullSampleList([]);
      setOutSourceLink("");
      setIsCloudSystem(true);
      // 重置表单
      form.resetFields();
      remarkForm.resetFields();
      // 获取新数据
      getFormData(groupTableDetail?.microbiome?.id);
    }
  }, [groupTableDetail?.microbiome?.id]); // 直接依赖id而不是整个对象

  return (
    <div className={"global-container"}>
      <div className={style.header}>
        <div>微生物多样性分组表提交</div>
        <div>
          <Buttons
            saveMethod={submitForm}
            name={GroupTableType.microbiome}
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
          isCloudSystem={isCloudSystem}
          setIsCloudSystem={setIsCloudSystem}
          setHistoryProjectData={setSampleList}
          otherDataChange={otherDataChange}
        />
        <SpeciesExplain />
        <SampleList
          isCloudSystem={isCloudSystem}
          fullSampleList={fullSampleList}
          sampleList={sampleList}
          setSampleList={setSampleList}
        />
      </div>
    </div>
  );
};

export default Index;
