import { useEffect, useState } from "react";
import { EntryTabsNum } from "@/components/projectEntryTabs";
import { message, TabsProps, Tabs } from "antd";
import { BaseTabs } from "@/uiComponents";
import request, { apiMap } from "@/server";

const TAB_DATAMAP: ObjType = {
  dataRelease: {
    icon: "icon-delivery_review",
    label: "数据释放",
    color: "#4099ff",
    task_name: "dataRelease",
  },
  hardDiskManage: {
    icon: "icon-delivery_review",
    label: "硬盘管理",
    color: "#4099ff",
    task_name: "hardDiskManage",
  },
  copyManage: {
    icon: "icon-delivery_review",
    label: "拷贝管理",
    color: "#4099ff",
    task_name: "copyManage",
  },
  dataQueryRecovery: {
    icon: "icon-delivery_review",
    label: "拷贝管理",
    color: "#4099ff",
    task_name: "dataQueryRecovery",
  },
  projectArchiving: {
    icon: "icon-delivery_review",
    label: "项目归档",
    color: "#4099ff",
    task_name: "projectArchiving",
  },
};

const Index = () => {
  const [activeKey, setActiveKey] = useState<string>("a");
  const [list, setList] = useState<any>([]);

  const items: TabsProps["items"] = [
    {
      key: "a",
      label: "数据管理",
      children: <EntryTabsNum listData={list} />,
    },
  ];
  const tabChange = (key: string) => {
    setActiveKey(key);
  };

  const getDetectionCounts = async () => {
    // const res: any = await request.post('/lib/geneHome/getGeneCounts', {
    //     page: 1,
    //     page_size: 10,
    //     data_params: {
    //         vl_genecount: {
    //             gene_platform: {
    //                 value: '鉴定',
    //                 is_null: -1,
    //                 is_precision: 1,
    //             },
    //         },
    //     },
    // });
    // const { data, status, msg } = res;
    // if (status.value === 200) {
    const dataset = [
      {
        task_name: "dataRelease",
      },
      {
        task_name: "hardDiskManage",
      },
      {
        task_name: "copyManage",
      },
      {
        task_name: "dataQueryRecovery",
      },
      {
        task_name: "projectArchiving",
      },
    ];

    const entryTabs = dataset.map((item) => ({
      ...item,
      num: 10,
      ...TAB_DATAMAP[item.task_name],
    }));
    setList(entryTabs);
    // } else {
    //     message.error(msg);
    // }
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
