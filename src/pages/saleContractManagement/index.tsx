import { useEffect, useState } from "react";
import { EntryTabs } from "@/components/projectEntryTabs";
import { message, TabsProps, Tabs } from "antd";
import { BaseTabs } from "@/uiComponents";
import request, { apiMap } from "@/server";
import { getPermission } from "@/utils/tools";

const TAB_DATAMAP: ObjType = {
  saleContractData: {
    icon: "icon-contract_data",
    label: "合同数据",
    color: "#2BBA25",
    task_name: "saleContractData",
    code: "pms_sale_contract_data"
  },
  saleContractReturn: {
    icon: "icon-contract_return",
    label: "合同返还",
    color: "#FF762E",
    task_name: "saleContractReturn",
    code: "pms_sale_contract_return"
  }
};

const Index = () => {
  const [list, setList] = useState<any>([]);
  const items: TabsProps["items"] = [
    {
      key: "a",
      label: "合同管理",
      children: <EntryTabs listData={list} />
    }
  ];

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
    const entryTabs: ObjType[] = [];
    const dataset = [
      {
        task_name: "saleContractData",
        code: "pms_sale_contract_data"
      },
      {
        task_name: "saleContractReturn",
        code: "pms_sale_contract_return"
      }
    ];

    dataset.forEach(item => {
      if (getPermission(item.code))
        entryTabs.push({
          ...item,
          ...TAB_DATAMAP[item.task_name]
        });
    });
    setList(entryTabs);
    // } else {
    //     message.error(msg);
    // }
  };

  useEffect(() => {
    getDetectionCounts();
  }, []);

  return (
    <div className={"enterTabs"}>
      <Tabs destroyOnHidden={true} items={items} />
    </div>
  );
};

export default Index;
