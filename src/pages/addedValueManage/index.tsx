import { useEffect, useState } from "react";
import { EntryTabs } from "@/components/projectEntryTabs";
import { message, TabsProps, Tabs } from "antd";
import { BaseTabs } from "@/uiComponents";
import request, { apiMap } from "@/server";

const TAB_DATAMAP: ObjType = {
  addValueData: {
    icon: "icon-contract_data",
    label: "增值数据",
    color: "#2BBA25",
    task_name: "addValueData",
  },
  addValueApply: {
    icon: "icon-contract_return",
    label: "增值启用申请",
    color: "#FF762E",
    task_name: "addValueApply",
  },
  addValueReview: {
    icon: "icon-collection_list",
    label: "增值启用审核",
    color: "#C578F6",
    task_name: "addValueReview",
  },
  addValueChangeApply: {
    icon: "icon-bill_application",
    label: "增值变更申请",
    color: "#00BEF8",
    task_name: "addValueChangeApply",
  },
  addValueChangeReview: {
    icon: "icon-bill_review",
    label: "增值变更审核",
    color: "#FF9500",
    task_name: "addValueChangeReview",
  },
  addValueDisableApply: {
    icon: "icon-bill_review",
    label: "增值禁用申请",
    color: "#FF9500",
    task_name: "addValueDisableApply",
  },
  addValueDisableReview: {
    icon: "icon-bill_review",
    label: "增值禁用审核",
    color: "#FF9500",
    task_name: "addValueDisableReview",
  },
};

const Index = () => {
  const [activeKey, setActiveKey] = useState<string>("a");
  const [list, setList] = useState<any>([]);

  const items: TabsProps["items"] = [
    {
      key: "a",
      label: "增值管理",
      children: <EntryTabs listData={list} />,
    },
  ];

  const tabChange = (key: string) => {
    setActiveKey(key);
  };

  const getDetectionCounts = async () => {
    const res: any = await request.post("/lib/geneHome/getGeneCounts", {
      page: 1,
      page_size: 10,
      data_params: {
        vl_genecount: {
          gene_platform: {
            value: "鉴定",
            is_null: -1,
            is_precision: 1,
          },
        },
      },
    });
    const { data, status, msg } = res;
    if (status.value === 200) {
      const dataset = [
        {
          task_name: "addValueData",
        },
        {
          task_name: "addValueApply",
        },
        {
          task_name: "addValueReview",
        },
        {
          task_name: "addValueChangeApply",
        },
        {
          task_name: "addValueChangeReview",
        },
        {
          task_name: "addValueDisableApply",
        },
        {
          task_name: "addValueDisableReview",
        },
      ];

      const entryTabs = dataset.map((item) => ({
        ...item,
        ...TAB_DATAMAP[item.task_name],
      }));
      setList(entryTabs);
    } else {
      message.error(msg);
    }
  };

  useEffect(() => {
    getDetectionCounts();
  }, [activeKey]);

  return (
    <div className={"enterTabs"}>
      <Tabs
        destroyOnHidden={true}
        activeKey={activeKey}
        items={items}
        onChange={tabChange}
      />
    </div>
  );
};

export default Index;
