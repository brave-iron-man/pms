import React, { useCallback, useState } from "react";
import { BaseTabs } from "@/uiComponents";
import CreditAmountList from "./creditAmountLists";

const Index: React.FC = () => {
  const [activeKey, setActiveKey] = useState<string>("1");

  const tabChange = useCallback((key: string) => {
    setActiveKey(key);
  }, []);

  const tabItems = [
    {
      key: "1",
      label: "开题信用金额",
      children: <CreditAmountList />,
    },
    {
      key: "2",
      label: "分析结果释放信用金额",
      children: <CreditAmountList />,
    },
    {
      key: "3",
      label: "原始数据释放信用金额",
      children: <CreditAmountList />,
    },
  ];

  return (
    <div className="global-container">
      <BaseTabs
        activeKey={activeKey}
        onChange={tabChange}
        items={tabItems}
      />
    </div>
  );
};

export default Index;
