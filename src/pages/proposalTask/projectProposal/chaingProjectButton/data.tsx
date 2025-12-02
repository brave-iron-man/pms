export const columns = [
  {
    title: "合同编号",
    dataIndex: "contract_code",
    width: 160,
    props: {
      tableName: "m_project",
      singleSearch: true,
    },
  },
  {
    title: "子项目编号",
    dataIndex: "project_code",
    width: 160,
    props: {
      tableName: "m_project",
      singleSearch: true,
    },
  },
  {
    title: "子项目名称",
    dataIndex: "name_cn",
    width: 350,
    props: {
      tableName: "m_project",
      singleSearch: true,
    },
  },
  {
    title: "客户名称",
    dataIndex: "contract_name", // name_cn
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
    width: 200,
  },
  {
    title: "客户单位",
    dataIndex: "customer_name", // name_cn
    props: {
      tableName: "m_customer",
      singleSearch: true,
    },
    width: 170,
  },
  {
    title: "子项目金额",
    dataIndex: "project_price",
    width: 150,
    props: {
      tableName: "m_project",
      singleSearch: true,
    },
  },
];
