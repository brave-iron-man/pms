import ViewModal from "./viewModal";
import { getColumnSearchProps } from "@/utils/table";

export const columns: any = [
  {
    title: "单据编码",
    dataIndex: "storage_code",
    width: 120,
    fixed: "left",
  },
  {
    title: "流程名称",
    dataIndex: "flow_name",
    width: 150,
  },
  {
    title: "主题",
    dataIndex: "exception_type",
    width: 150,
  },
  {
    title: "开题状态",
    dataIndex: "proposal_status",
    width: 120,
    render: (data: number) => {
      const DATA_MAP: ObjType = {
        0: "草稿",
        "-1": "已开题",
        "-2": "已结题",
        "-3": "待开题",
      };
      return DATA_MAP[data];
    },
  },
  {
    title: "处理意见",
    dataIndex: "deal_opinion",
    width: 120,
  },
  {
    title: "接收时间",
    dataIndex: "insert_time",
    width: 160,
  },
  {
    title: "代办状态",
    dataIndex: "is_deal",
    width: 120,
    render: (data: number) => {
      return data === -1 ? "待处理" : "处理完成";
    },
  },
  {
    title: "操作",
    width: 120,
    fixed: "right",
    render: (record: ObjType) => {
      return (
        <>
          <ViewModal />
          <a>处理</a>
        </>
      );
    },
  },
];
