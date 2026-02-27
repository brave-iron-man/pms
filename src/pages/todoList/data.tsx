import ViewModal from "./viewModal";

export const columns = [
  {
    title: "异常类型",
    dataIndex: "storage_code",
    width: 120,
    fixed: "left",
    props: {
      tableName: "l_sampleorder",
      singleSearch: true,
    },
  },
  {
    title: "合同编号",
    dataIndex: "refer_receive_username",
    width: 150,
    props: {
      tableName: "p_credittask",
      multiSearch: true,
    },
  },
  {
    title: "子项目编号",
    dataIndex: "is_receive",
    props: {
      tableName: "o_ordertask",
      checkboxOptions: [
        {
          label: "是",
          value: 1,
        },
        {
          label: "否",
          value: -1,
        },
      ],
    },
    width: 150,
    render: (num: number) => {
      const NAME_MAP: ObjType = {
        "-1": "否",
        "1": "是",
      };
      return (
        <a style={num === -1 ? { color: "red" } : { color: "#4099ff" }}>
          {NAME_MAP[num]}
        </a>
      );
    },
  },
  {
    title: "入库单号",
    dataIndex: "receive_type",
    props: {
      tableName: "o_ordertask",
      singleSearch: true,
    },
    width: 120,
  },
  {
    title: "开题单号",
    dataIndex: "receive_username",
    width: 120,
    props: {
      tableName: "o_ordertask",
      singleSearch: true,
    },
  },
  {
    title: "合同名称",
    dataIndex: "proposal_status",
    props: {
      tableName: "o_ordertask",
      singleSearch: true,
    },
    width: 160,
    render: (data: ObjType) => data?.label,
  },
  {
    title: "客户名称",
    dataIndex: "contract_code",
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
    width: 120,
  },
  {
    title: "销售姓名",
    dataIndex: "name_cn",
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
    width: 320,
  },
  {
    title: "开题样本数量",
    dataIndex: "project_code",
    props: {
      tableName: "m_project",
      singleSearch: true,
    },
    width: 160,
  },
  {
    title: "任务单级别",
    dataIndex: "customer_name",
    props: {
      tableName: "l_sampleorder",
      singleSearch: true,
    },
    width: 170,
  },
  {
    title: "项目状态",
    dataIndex: "sale_name",
    props: {
      tableName: "l_sampleorder",
      singleSearch: true,
    },
    width: 170,
  },
  {
    title: "产品名称",
    dataIndex: "sale_area",
    props: {
      tableName: "l_sampleorder",
      singleSearch: true,
    },
    width: 160,
  },
  {
    title: "合同签署方式",
    dataIndex: "total_num",
    props: {
      tableName: "l_sampleorder",
      singleSearch: true,
    },
    width: 150,
  },
  {
    title: "返还状态",
    dataIndex: "sample_num",
    props: {
      tableName: "o_ordertask",
      singleSearch: true,
    },
    width: 150,
  },
  {
    title: "合同金额",
    dataIndex: "result",
    props: {
      tableName: "o_ordertask",
      singleSearch: true,
    },
    width: 150,
  },
  {
    title: "回款金额",
    dataIndex: "insert_time",
    props: {
      tableName: "o_ordertask",
      showTime: true,
    },
    width: 160,
  },
  {
    title: "子项目金额",
    dataIndex: "is_topspeed",
    props: {
      tableName: "l_sampleorder",
      singleSearch: true,
    },
    width: 150,
    render: (num: number) => {
      const NAME_MAP: ObjType = {
        "-1": "否",
        "1": "是",
      };
      return NAME_MAP[num];
    },
  },
  {
    title: "开题金额",
    dataIndex: "product_name", // name_cn
    props: {
      tableName: "m_product",
      singleSearch: true,
    },
    width: 300,
  },
  {
    title: "开题信用金额",
    dataIndex: "productline_name", // name_cn
    props: {
      tableName: "m_productline",
      singleSearch: true,
    },
    width: 150,
  },
  {
    title: "操作",
    width: 120,
    fixed: "right",
    render: (data: ObjType) => {
      return (
        <>
          <ViewModal />
          <a>处理</a>
        </>
      );
    },
  },
];
