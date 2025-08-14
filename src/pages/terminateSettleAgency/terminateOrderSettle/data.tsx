import { tabsStore, writeOffManageStore } from "@/stores";

const { addTabKeys } = tabsStore;
const { setReverseWriteOffApplyDetail } = writeOffManageStore;

export const columns: ObjType[] = [
  {
    title: "入库单号",
    dataIndex: "storage_codes",
    width: 120,
    props: {
      tableName: "o_proposaltask",
      singleSearch: true,
    },
  },
  {
    title: "终止节点",
    dataIndex: "contract_num",
    width: 120,
    props: {
      tableName: "o_proposaltask",
      singleSearch: true,
    },
  },
  {
    title: "提交终止时间",
    dataIndex: "sub_project_code",
    props: {
      tableName: "o_proposaltask",
      singleSearch: true,
    },
    width: 170,
  },
  {
    title: "终止备注",
    dataIndex: "name_cn",
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
    width: 170,
  },
  {
    title: "合同编号",
    dataIndex: "customer_name",
    width: 150,
    props: {
      tableName: "o_proposaltask",
      singleSearch: true,
    },
  },
  {
    title: "子项目编号",
    dataIndex: "sale_man",
    props: {
      tableName: "o_proposaltask",
      singleSearch: true,
    },
    width: 170,
  },
  {
    title: "客户姓名",
    dataIndex: "sample_num",
    props: {
      tableName: "o_proposaltask",
      singleSearch: true,
    },
    width: 160,
  },
  {
    title: "销售姓名",
    dataIndex: "is_topspeed",
    props: {
      tableName: "o_proposaltask",
      singleSearch: true,
    },
    width: 150,
  },
  {
    title: "销售区域",
    dataIndex: "project_status",
    props: {
      tableName: "o_proposaltask",
      singleSearch: true,
    },
    width: 150,
  },
  {
    title: "终止样本数量",
    dataIndex: "product_name", // name_cn
    props: {
      tableName: "m_project",
      singleSearch: true,
    },
    width: 170,
  },
  {
    title: "产品名称",
    dataIndex: "productline_name",
    props: {
      tableName: "m_productline",
      singleSearch: true,
    },
    width: 130,
  },
  {
    title: "产品线",
    dataIndex: "node_flow",
    props: {
      tableName: "o_proposaltask",
      singleSearch: true,
    },
    width: 160,
  },
  {
    title: "操作人员",
    dataIndex: "operate_user_name",
    props: {
      tableName: "pl_operaterecord",
      singleSearch: true,
    },
    width: 150,
  },
  {
    title: "备注",
    dataIndex: "remark",
    props: {
      tableName: "pl_operaterecord",
      singleSearch: true,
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
