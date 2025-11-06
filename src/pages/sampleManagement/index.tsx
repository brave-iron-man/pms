import { useEffect, useState } from "react";
import { EntryTabsNum } from "@/components/projectEntryTabs";
import { message, TabsProps, Tabs } from "antd";

const TAB_DATAMAP: ObjType = {
  orderStore: {
    icon: "icon-sample_management",
    label: "订单库列表",
    color: "#4099FF",
    task_name: "orderStore"
  }
};

const Index = () => {
  const [activeKey, setActiveKey] = useState<string>("a");
  const [list, setList] = useState<any>([]);

  const items: TabsProps["items"] = [
    {
      key: "a",
      label: "样品管理",
      children: <EntryTabsNum listData={list} />
    }
  ];
  const tabChange = (key: string) => {
    setActiveKey(key);
  };

  const getDetectionCounts = async () => {
    const dataset = [
      {
        task_name: "orderStore"
      }
    ];

    const entryTabs = dataset.map(item => ({
      ...item,
      num: 10,
      ...TAB_DATAMAP[item.task_name]
    }));

    setList(entryTabs);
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
