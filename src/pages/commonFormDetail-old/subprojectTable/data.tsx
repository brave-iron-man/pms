import { getNumThousandth, getAmountThousandth } from "@/utils/tools";
import { Popover } from "antd";
export const columns: ObjType[] = [
  {
    title: "序号",
    dataIndex: "sort_num",
    width: 60,
    fixed: "left",
    render: (text: any, record: ObjType, index: number) => index + 1,
  },
  {
    title: "合同编号",
    dataIndex: "contract_code",
    fixed: "left",
  },
  {
    title: "子项目编号",
    dataIndex: "project_code",
  },
  {
    title: "子项目金额",
    dataIndex: "project_price",
    align: "right",
    render: (value: number) => getAmountThousandth({ value }),
  },
  {
    title: "已开题金额",
    dataIndex: "proposed_amount",
    align: "right",
    render: (value: number) => getAmountThousandth({ value }),
  },
  {
    title: "可开题金额",
    dataIndex: "open_proposal_amt",
    align: "right",
    render: (value: number) => getAmountThousandth({ value }),
  },
  {
    title: "信用金额",
    dataIndex: "credit_amount",
    align: "right",
    render: (value: number) => getAmountThousandth({ value }),
  },
  {
    title: "实际开题金额",
    dataIndex: "actual_proposal_amount",
    align: "right",
    render: (value: number) => getAmountThousandth({ value }),
  },
  {
    title: "开题金额",
    dataIndex: "proposal_amount",
    fixed: "right",
    editable: true,
    render: (value: number) => getAmountThousandth({ value }),
  },
  {
    title: "增值金额",
    dataIndex: "increment_amount",
    fixed: "right",
    editable: true,
    render: (value: number) => getAmountThousandth({ value }),
  },
];

export const addColumns: ObjType[] = [
  {
    title: "合同编号",
    dataIndex: "contract_code",
    fixed: "left",
    width: 140,
    props: {
      tableName: "m_project",
      singleSearch: true,
    },
    render: (text: string) => {
      return (
        <Popover content={text}>
          <div>{text}</div>
        </Popover>
      );
    },
  },
  {
    title: "子项目编号",
    dataIndex: "project_code",
    width: 150,
    props: {
      tableName: "m_project",
      singleSearch: true,
    },
    render: (text: string) => {
      return (
        <Popover content={text}>
          <div>{text}</div>
        </Popover>
      );
    },
  },
  {
    title: "子项目名称",
    dataIndex: "project_name",
    alias: "name_cn",
    width: 150,
    props: {
      tableName: "m_project",
      singleSearch: true,
    },
    render: (text: string) => {
      return (
        <Popover content={text}>
          <div>{text}</div>
        </Popover>
      );
    },
  },
  {
    title: "客户名称",
    dataIndex: "contact_name",
    alias: "name_cn",
    width: 150,
    props: {
      tableName: "m_contact",
      singleSearch: true,
    },
    render: (text: string) => {
      return (
        <Popover content={text}>
          <div>{text}</div>
        </Popover>
      );
    },
  },
  {
    title: "客户单位",
    dataIndex: "customer_name",
    alias: "name_cn",
    width: 150,
    props: {
      tableName: "m_customer",
      singleSearch: true,
    },
    render: (text: string) => {
      return (
        <Popover content={text}>
          <div>{text}</div>
        </Popover>
      );
    },
  },
  {
    title: "子项目金额",
    dataIndex: "project_price",
    align: "right",
    props: {
      tableName: "m_project",
      singleSearch: true,
      searchValueType: "number",
    },
    render: (value: number) => {
      return (
        <Popover content={getAmountThousandth({ value })}>
          <div>{getAmountThousandth({ value })}</div>
        </Popover>
      );
    },
  },
];

// 子项目列表按钮
export const getSubprojectBtn = ({ type, proposal_type, isRedo }: ObjType) => {
  if (type === "projectProposal") {
    // 开题任务-项目开题
    return true;
  } else if (type === "proposalAgency") {
    if (proposal_type === 7 || !isRedo) {
      return true;
    }
  } else if (type === "outsourceProjectProposal") {
    // 委外管理-委外项目开题
    return true;
  } else if (type === "terminateOrderSettle") {
    return true;
  }
};

export const editFields = ["proposal_amount", "increment_amount"];

export const fieldsMap: Record<string, string> = {
  customer_name: "name_cn",
  contact_nname: "name_cn",
  project_name: "name_cn",
};
