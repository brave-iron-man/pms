import { useEffect, useState } from "react";
import ProjectEntryTabs from "@/components/projectEntryTabs";
import { message, Tabs, TabsProps } from "antd";
import request, { apiMap } from "@/server";
import style from "./index.module.scss";

const TAB_DATAMAP: any = {
  鉴定: [
    {
      icon: "icon-jianding_enter",
      label: "订单转入",
      color: "#2BBA25",
      task_name: "orderTransfer",
    },
    {
      icon: "icon-job_list",
      label: "扩增派单",
      color: "#FF762E",
      task_name: "ampTaskDispatch",
    },
    {
      icon: "icon-result_list",
      label: "扩增任务",
      color: "#C578F6",
      task_name: "appraiseTask",
    },
    {
      icon: "icon-result",
      label: "结果录入",
      color: "#00BEF8",
      task_name: "appraiseEnter",
    },
    {
      icon: "icon-report_audit",
      label: "报告审核/发送",
      color: "#FF9500",
      task_name: "appraiseReport",
    },
    {
      icon: "icon-exception_list",
      label: "异常处理",
      color: "#FF481E",
      task_name: "appraiseAbend",
    },
  ],
  定量: [
    {
      icon: "icon-job_list",
      label: "提取检测派单",
      color: "#FF762E",
      task_name: "extractDetectionDispatch",
    },
    {
      icon: "icon-result_list",
      label: "提取检测任务",
      color: "#C578F6",
      task_name: "quantifyExtractTask",
    },
    {
      icon: "icon-result",
      label: "提取检测结果录入",
      color: "#00BEF8",
      task_name: "quantifyExtractEnter",
    },
    {
      icon: "icon-report_audit",
      label: "提取检测报告审核/发送",
      color: "#FF9500",
      task_name: "quantifyExtractReport",
    },
    {
      icon: "icon-ration_order",
      label: "定量派单",
      color: "#4099FF",
      task_name: "quantifyDispatch",
    },
    {
      icon: "icon-q_task",
      label: "定量任务",
      color: "#FF762E",
      task_name: "quantifyTask",
    },
    {
      icon: "icon-result_entry",
      label: "定量结果录入",
      color: "#2BBA25",
      task_name: "quantifyEnter",
    },
    {
      icon: "icon-job_list",
      label: "定量报告审核",
      color: "#FF762E",
      task_name: "quantifyReport",
    },
    {
      icon: "icon-exception_list2",
      label: "异常处理",
      color: "#FF481E",
      task_name: "quantifyAbend",
    },
  ],
  引物合成: [
    {
      icon: "icon-Primer_initiation",
      label: "引物合成发起(技术)",
      color: "#0C98FF",
      task_name: "primerSynthesis",
    },
    {
      icon: "icon-Primer_initiation",
      label: "引物合成发起(实验室)",
      color: "#0C98FF",
      task_name: "primerSynthesisLib",
    },
    {
      icon: "icon-Primers_are_stored",
      label: "引物入库",
      color: "#00BEF8",
      task_name: "primerStorage",
    },
    {
      icon: "icon-Primers_are_stored",
      label: "引物库",
      color: "#00BEF8",
      task_name: "primerLib",
    },
  ],
};

type PlatformType = "M" | "D" | "R";

const PLATFORM_MAP: Record<string, string> = {
  M: "鉴定",
  R: "定量",
  D: "引物合成",
};

const Index = () => {
  const [activeKey, setActiveKey] = useState<string>("M");
  const [list, setList] = useState<any>([]);

  const items: TabsProps["items"] = [
    {
      key: "M",
      label: "鉴定",
      children: <ProjectEntryTabs listData={list} />,
    },
    {
      key: "R",
      label: "定量",
      children: "定量",
    },
    {
      key: "D",
      label: "引物合成",
      children: "引物合成",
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
            value: PLATFORM_MAP[activeKey],
            is_null: -1,
            is_precision: 1,
          },
        },
      },
    });
    const { data, status, msg } = res;
    if (status.value === 200) {
      if (activeKey === "D") {
        const data = TAB_DATAMAP[PLATFORM_MAP[activeKey]].map((item: any) => {
          return {
            ...item,
            num: 50,
          };
        });
        setList(data);
        return;
      }
      const list: any[] = data.result.map((item: any, index: number) => {
        return {
          ...item.vl_genecount,
          ...TAB_DATAMAP[PLATFORM_MAP[activeKey]][index],
        };
      });
      setList(list);
    } else {
      message.error(msg);
    }
  };

  useEffect(() => {
    getDetectionCounts();
  }, [activeKey]);

  return (
    <div>
      <div className={style.tabs}>
        <Tabs
          destroyInactiveTabPane={true}
          activeKey={activeKey}
          items={items}
          onChange={tabChange}
        />
      </div>
    </div>
  );
};

export default Index;
