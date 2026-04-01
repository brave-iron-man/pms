import { useEffect, useState } from "react";
import { EntryTabsNum } from "@/components/projectEntryTabs";
import { message, TabsProps, Tabs } from "antd";
import { BaseTabs } from "@/uiComponents";
import request, { apiMap } from "@/server";
import { getPermission } from "@/utils/tools";

const TAB_DATAMAP: ObjType = {
  deliveryReview: {
    icon: "icon-delivery_review",
    label: "交付审核",
    color: "#4099ff",
    task_name: "deliveryReview",
    code: "pms_operation_delivery_audit",
  },
};

const Index = () => {
  const [activeKey, setActiveKey] = useState<string>("a");
  const [list, setList] = useState<any>([]);

  const items: TabsProps["items"] = [
    {
      key: "a",
      label: "交付管理",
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
        task_name: "deliveryReview",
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
