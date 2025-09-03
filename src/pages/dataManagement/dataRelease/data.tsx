import { tabsStore } from "@/stores";

export const columns = (tab: "1" | "2") => {
  const waitReleaseColumn = [
    {
      title: "数据状态",
      dataIndex: "task_code",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "交付内容",
      dataIndex: "status",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 150,
    },
    {
      title: "分析结果交付方式",
      dataIndex: "change_type",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 180,
    },
    {
      title: "原始数据交付方式",
      dataIndex: "settlement_code",
      props: {
        tableName: "p_settlement",
        singleSearch: true,
      },
      width: 180,
    },
    {
      title: "是否上云",
      dataIndex: "business_name",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "交付结果路径",
      dataIndex: "insert_username",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 150,
    },
    {
      title: "合同编号",
      dataIndex: "remark",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "客户姓名",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "销售姓名",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "销售区域",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "开题单号",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "结算单号",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "入库单号",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "数据大小",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "产品线",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "结题金额",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "结题应收",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "分析结果释放信用金额",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 210,
    },
    {
      title: "原始数据释放信用金额",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 210,
    },
    {
      title: "结题时间",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "结算时间",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "操作",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "操作人",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "操作时间",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
  ];

  const releasedColumn = [
    {
      title: "交付内容",
      dataIndex: "task_code",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "分析结果交付方式",
      dataIndex: "status",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 180,
    },
    {
      title: "原始数据交付方式",
      dataIndex: "change_type",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 180,
    },
    {
      title: "是否上云",
      dataIndex: "settlement_code",
      props: {
        tableName: "p_settlement",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "交付结果路径",
      dataIndex: "business_name",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 150,
    },
    {
      title: "合同编号",
      dataIndex: "remark",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "交付结果路径",
      dataIndex: "insert_username",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 160,
    },
    {
      title: "客户姓名",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "销售名字",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "销售区域",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "开题单号",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "完结时间",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "入库单号",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "数据大小",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "产品线",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "结题金额",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "结题应收",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "分析结果释放信用金额",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 210,
    },
    {
      title: "原始数据释放信用金额",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 210,
    },
    {
      title: "结题时间",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "结算时间",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "释放方式",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "操作人",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "操作时间",
      dataIndex: "insert_time",
      props: {
        tableName: "p_settlementchangetask",
        singleSearch: true,
      },
      width: 120,
    },
  ];

  const COLUMN_MAP: ObjType = {
    "1": waitReleaseColumn,
    "2": releasedColumn,
  };

  return COLUMN_MAP[tab] || waitReleaseColumn;
};
