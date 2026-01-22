// 子文库Index列表
export const columns = [
  {
    title: "编号(不可编辑)",
    dataIndex: "id",
    width: 120,
    props: {
      tableName: "libIndex",
      singleSearch: false
    }
  },
  {
    title: "总文库名称",
    dataIndex: "lib_name",
    width: 120,
    props: {
      tableName: "libIndex",
      singleSearch: true
    }
  },
  {
    title: "子文库名称",
    dataIndex: "sub_lib_name",
    width: 120,
    props: {
      tableName: "libIndex",
      singleSearch: true
    }
  },
  {
    title: "Index序列(i7)",
    dataIndex: "index_i7",
    width: 120,
    props: {
      tableName: "libIndex",
      singleSearch: true
    }
  },
  {
    title: "Index序列(i5)",
    dataIndex: "index_i5",
    width: 120,
    props: {
      tableName: "libIndex",
      singleSearch: true
    }
  }
];
