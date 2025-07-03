import React, { useCallback, useEffect, useState } from "react";
import { BaseButton, BaseTabs } from "@/uiComponents";
import request, { apiMap } from "@/server";
import Table from "@/components/table";
import { useLoading } from "@/hooks";

const Index = () => {
  const [activeKey, setActiveKey] = useState<string>("1");
  const [loading, withLoading] = useLoading();
  const [dataSource, setDataSource] = useState<any>([]);
  const [listData, setListData] = useState<TableListType>();

  return (
    <div className="global-container">
      {/* <BaseTabs
        activeKey={activeKey}
        onChange={tabChange}
        items={tabItems}
      /> */}
      合同审核
    </div>
  );
};

export default Index;
