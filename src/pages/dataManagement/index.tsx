import { useEffect, useState } from "react";
import { EntryTabsNum } from "@/components/projectEntryTabs";
import { message, TabsProps, Tabs } from "antd";
import { BaseTabs } from "@/uiComponents";
import request, { apiMap } from "@/server";
import { getPermission } from "@/utils/tools";

const TAB_DATAMAP: ObjType = {
  dataRelease: {
    icon: "icon-datenfreigabe",
    label: "数据释放",
    color: "#FF6666",
    task_name: "dataRelease",
    code: "pms_operation_data_release",
  },
  hardDiskManage: {
    icon: "icon-hd_management",
    label: "硬盘管理",
    color: "#4099FF",
    task_name: "hardDiskManage",
    code: "pms_operation_data_disk",
  },
  copyManage: {
    icon: "icon-copy_management",
    label: "拷贝管理",
    color: "#2BBA25",
    task_name: "copyManage",
    code: "pms_operation_data_copy",
  },
  dataQueryRecovery: {
    icon: "icon-data_recovery",
    label: "数据查询和恢复",
    color: "#4099FF",
    task_name: "dataQueryRecovery",
    code: "pms_operation_data_queryRec",
  },
  projectArchiving: {
    icon: "icon-delivery_review1",
    label: "项目归档",
    color: "#FFAA0B",
    task_name: "projectArchiving",
    code: "pms_operation_data_projectFiling",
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

    const entryTabs = dataset
      .map((item) => {
        if (getPermission(TAB_DATAMAP[item.task_name].code)) {
          return {
            ...item,
            num: 10,
            ...TAB_DATAMAP[item.task_name],
          };
        }
      })
      .filter(Boolean);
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
