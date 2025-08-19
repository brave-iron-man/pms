import { tabsStore } from "@/stores";

export const columns = [
  {
    title: "结算单号",
    dataIndex: "task_code",
    width: 120,
    props: {
      tableName: "o_proposaltask",
      singleSearch: true,
    },
  },
  {
    title: "结算单状态",
    dataIndex: "out_code",
    width: 150,
    props: {
      tableName: "o_proposaltask",
      showTime: true,
    },
  },
  {
    title: "开题单号",
    dataIndex: "storage_codes",
    props: {
      tableName: "o_proposaltask",
      singleSearch: true,
    },
    width: 170,
  },
  {
    title: "结算单样本数量",
    dataIndex: "contract_num",
    props: {
      tableName: "o_proposaltask",
      singleSearch: true,
    },
    width: 170,
  },
  {
    title: "结算金额",
    dataIndex: "sub_project_code",
    width: 160,
    props: {
      tableName: "o_proposaltask",
      singleSearch: true,
    },
  },
  {
    title: "入库单号",
    dataIndex: "customer_name",
    props: {
      tableName: "o_proposaltask",
      singleSearch: true,
    },
    width: 120,
  },
  {
    title: "合同编号",
    dataIndex: "sale_man",
    props: {
      tableName: "o_proposaltask",
      singleSearch: true,
    },
    width: 150,
  },
  {
    title: "总收款金额",
    dataIndex: "sample_num",
    props: {
      tableName: "o_proposaltask",
      singleSearch: true,
    },
    width: 120,
  },
  {
    title: "已开票金额",
    dataIndex: "name_cn",
    props: {
      tableName: "m_project",
      singleSearch: true,
    },
    width: 120,
  },
  {
    title: "子项目编号",
    dataIndex: "task_level",
    props: {
      tableName: "o_proposaltask",
      showTime: true,
    },
    width: 150,
  },
  {
    title: "客户姓名",
    dataIndex: "outsource_unit",
    props: {
      tableName: "m_outsource",
      showTime: true,
    },
    width: 120,
  },
  {
    title: "销售姓名",
    dataIndex: "proposal_time",
    props: {
      tableName: "o_proposaltask",
      showTime: true,
    },
    width: 120,
  },
  {
    title: "销售区域",
    width: 150,
  },
  {
    title: "产品名称",
    dataIndex: "proposal_time",
    props: {
      tableName: "o_proposaltask",
      showTime: true,
    },
    width: 120,
  },
  {
    title: "产品线",
    dataIndex: "proposal_time",
    props: {
      tableName: "o_proposaltask",
      showTime: true,
    },
    width: 120,
  },
  {
    title: "操作人员",
    dataIndex: "proposal_time",
    props: {
      tableName: "o_proposaltask",
      showTime: true,
    },
    width: 120,
  },
  {
    title: "备注",
    dataIndex: "operate_remark",
    props: {
      tableName: "pl_operaterecord",
      showTime: true,
    },
    width: 120,
  },
  {
    title: "操作时间",
    dataIndex: "operate_time",
    props: {
      tableName: "pl_operaterecord",
      showTime: true,
    },
    width: 150,
  },
];
