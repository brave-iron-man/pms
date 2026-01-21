const projectStatus: Record<string, string> = {
  0: "入库中",
  1: "预实验中",
  2: "待启动",
  3: "建库中",
  4: "上机中",
  5: "实验数据质控中",
  6: "待提交分组表",
  7: "分析中",
  8: "分析审核中",
  9: "已结题",
  10: "待结算",
  11: "待交付",
  12: "待交付原始数据",
  13: "已交付",
  14: "已归档",
};
export const marginBottom = { marginBottom: 24 };
export const contractColumns: ObjType[] = [
  {
    title: "序号",
    dataIndex: "sort_num",
    with: 80,
    align: "center",
    fixed: "left",
    render: (text: any, record: any, index: number) => index + 1,
  },
  {
    title: "合同编号",
    dataIndex: "contract_code",
    fixed: "left",
    width: 150,
    align: "center",
    props: {
      singleSearch: true,
    },
  },
  {
    title: "合同生效日期",
    dataIndex: "effective_date",
    width: 200,
    align: "center",
    props: {
      showTime: true,
    },
  },
  {
    title: "客户单位",
    dataIndex: "customer_name",
    width: 300,
    align: "center",
    props: {
      singleSearch: true,
    },
  },
  {
    title: "课题组",
    dataIndex: "group_name",
    width: 200,
    align: "center",
    props: {
      singleSearch: true,
    },
  },
  {
    title: "课题组负责人",
    dataIndex: "group_director",
    width: 200,
    align: "center",
    props: {
      singleSearch: true,
    },
  },
  {
    title: "客户姓名",
    dataIndex: "contact_name",
    width: 150,
    align: "center",
    props: {
      singleSearch: true,
    },
  },
  {
    title: "增值活动类型",
    dataIndex: "increment_type",
    width: 200,
    align: "center",
    props: {
      singleSearch: true,
      searchValueType: "number",
    },
  },
  {
    title: "增值比例",
    dataIndex: "increment_ratio",
    width: 150,
    align: "center",
    render: (text: any) => (text || text === 0 ? `${text}%` : text),
    props: {
      singleSearch: true,
      searchValueType: "number",
    },
  },
  {
    title: "增值金额",
    dataIndex: "increment_amount",
    width: 150,
    align: "center",
    props: {
      singleSearch: true,
      searchValueType: "number",
    },
  },
  {
    title: "合同金额",
    dataIndex: "total_amount",
    width: 105,
    align: "center",
    props: {
      singleSearch: true,
      searchValueType: "number",
    },
  },
  {
    title: "已开票金额",
    dataIndex: "invoiced_amount",
    width: 150,
    align: "center",
    props: {
      singleSearch: true,
    },
  },
  {
    title: "已收款金额",
    dataIndex: "collected_amount",
    width: 150,
    align: "center",
    props: {
      singleSearch: true,
    },
  },
  {
    title: "转出金额",
    dataIndex: "transfer_out_amount",
    width: 150,
    align: "center",
    props: {
      singleSearch: true,
      searchValueType: "number",
    },
  },
  {
    title: "转入金额",
    dataIndex: "transfer_in_amount",
    width: 150,
    align: "center",
    props: {
      singleSearch: true,
      searchValueType: "number",
    },
  },
  {
    title: "总收款金额",
    dataIndex: "total_collected_amount",
    width: 150,
    align: "center",
    props: {
      singleSearch: true,
      searchValueType: "number",
    },
  },
  {
    title: "已开题金额",
    dataIndex: "proposed_amount",
    width: 150,
    align: "center",
    props: {
      singleSearch: true,
      searchValueType: "number",
    },
  },
  {
    title: "已结题金额",
    dataIndex: "completed_amount",
    width: 150,
    align: "center",
    props: {
      singleSearch: true,
      searchValueType: "number",
    },
  },
];

export const writeOffColumns: ObjType[] = [
  {
    title: "序号",
    dataIndex: "sort_num",
    with: 80,
    fixed: "left",
    align: "center",
    render: (text: any, record: any, index: number) => index + 1,
  },
  {
    title: "发票申请人",
    dataIndex: "apply_username",
    fixed: "left",
    width: 150,
    align: "center",
    props: {
      singleSearch: true,
    },
  },
  {
    title: "发票所有人",
    dataIndex: "own_username",
    width: 150,
    align: "center",
    props: {
      singleSearch: true,
    },
  },
  {
    title: "发票申请单号",
    dataIndex: "apply_no",
    width: 180,
    align: "center",
    props: {
      singleSearch: true,
    },
  },
  {
    title: "发票号",
    dataIndex: "invoice_no",
    width: 200,
    align: "center",
    props: {
      singleSearch: true,
    },
  },
  {
    title: "发票状态",
    dataIndex: "invoice_status",
    width: 150,
    align: "center",
    props: {
      singleSearch: true,
    },
  },
  {
    title: "开票日期",
    dataIndex: "invoice_date",
    width: 150,
    align: "center",
    props: {
      singleSearch: true,
    },
  },
  {
    title: "发票类型",
    dataIndex: "type",
    width: 150,
    align: "center",
    props: {
      singleSearch: true,
    },
  },
  {
    title: "税率",
    dataIndex: "tax_rate",
    width: 150,
    align: "center",
    props: {
      singleSearch: true,
      searchValueType: "number",
    },
  },
  {
    title: "不含税金额",
    dataIndex: "tax_exclusive_amount",
    width: 150,
    align: "center",
    props: {
      singleSearch: true,
      searchValueType: "number",
    },
  },
  {
    title: "税额",
    dataIndex: "tax_amount",
    width: 150,
    align: "center",
    props: {
      singleSearch: true,
      searchValueType: "number",
    },
  },
  {
    title: "价税合计",
    dataIndex: "total_amount",
    width: 150,
    align: "center",
    props: {
      singleSearch: true,
      searchValueType: "number",
    },
  },
  {
    title: "核销日期",
    dataIndex: "verification_date",
    width: 150,
    align: "center",
    props: {
      showTime: true,
    },
  },
  {
    title: "已核销金额",
    dataIndex: "verification_amount",
    width: 150,
    align: "center",
    props: {
      singleSearch: true,
      searchValueType: "number",
    },
  },
  {
    title: "未核销金额",
    dataIndex: "rec_amount",
    width: 150,
    align: "center",
    props: {
      singleSearch: true,
      searchValueType: "number",
    },
  },
];

export const proposalColumns: ObjType[] = [
  {
    title: "序号",
    dataIndex: "sort_num",
    with: 80,
    fixed: "left",
    align: "center",
    render: (text: any, record: any, index: number) => index + 1,
  },
  {
    title: "开题单号",
    dataIndex: "task_code",
    fixed: "left",
    width: 150,
    align: "center",
    props: {
      singleSearch: true,
    },
  },
  {
    title: "项目状态",
    dataIndex: "project_status",
    width: 150,
    align: "center",
    render: (text: number) => projectStatus[text]!,
    props: {
      singleSearch: true,
    },
  },
  {
    title: "子项目编号",
    dataIndex: "sub_project_code",
    width: 180,
    align: "center",
    props: {
      singleSearch: true,
    },
  },
  {
    title: "任务单类型",
    dataIndex: "task_type",
    width: 150,
    align: "center",
    props: {
      singleSearch: true,
    },
  },
  {
    title: "开题样本数量",
    dataIndex: "sample_num",
    width: 180,
    // align: 'center',
    // props: {
    //   singleSearch: true,
    //   // searchValueType: "number",
    // },
  },
  {
    title: "入库单号",
    dataIndex: "storage_codes",
    width: 5,
    align: "center",
    props: {
      multiSearch: true,
    },
  },
  {
    title: "收样日期",
    dataIndex: "receive_time",
    width: 150,
    align: "center",
    render: (text: string) => text?.slice(0, -8),
    props: {
      showTime: true,
    },
  },
  {
    title: "开题日期",
    dataIndex: "proposal_time",
    width: 180,
    align: "center",
    render: (text: string) => text?.slice(0, -8),
    props: {
      showTime: true,
    },
  },
  {
    title: "结题日期",
    dataIndex: "completion_time",
    width: 180,
    align: "center",
    render: (text: string) => text?.slice(0, -8),
    props: {
      showTime: true,
    },
  },
  {
    title: "开题金额",
    dataIndex: "proposal_amount",
    width: 150,
    align: "center",
    props: {
      singleSearch: true,
      searchValueType: "number",
    },
  },
  {
    title: "结题金额",
    dataIndex: "proposal_amount",
    width: 150,
    align: "center",
    props: {
      singleSearch: true,
      searchValueType: "number",
    },
  },
  {
    title: "已核销金额",
    dataIndex: "verify_amt",
    width: 150,
    align: "center",
    props: {
      singleSearch: true,
      searchValueType: "number",
    },
  },
  {
    title: "未核销金额",
    dataIndex: "rec_amt",
    width: 150,
    align: "center",
    props: {
      singleSearch: true,
      searchValueType: "number",
    },
  },
  {
    // TODO：待定
    title: "提成比例",
    dataIndex: "commission_rate",
    width: 150,
    align: "center",
    props: {
      singleSearch: true,
      searchValueType: "number",
    },
  },
];
