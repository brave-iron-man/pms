import { tabsStore, writeOffManageStore } from "@/stores";

const { addTabKeys } = tabsStore;
const { setReverseWriteOffReviewDetail } = writeOffManageStore;

export const columns = (tab: string) => {
  const waitReviewColumn = [
    {
      title: "入库单号",
      dataIndex: "storage_code",
      width: 120,
      props: {
        tableName: "o_ordertask",
        singleSearch: true,
      },
      render: (text: string, record: ObjType) => {
        return (
          <a
            onClick={(e) => {
              e.preventDefault();
              setReverseWriteOffReviewDetail({
                ids: [record.id],
              });
              setTimeout(() => {
                addTabKeys("reverseWriteOffReviewDetail");
              });
            }}
          >
            {text}
          </a>
        );
      },
    },
    {
      title: "合同编号",
      dataIndex: "contract_code",
      width: 150,
      props: {
        tableName: "o_ordertask",
        showTime: true,
      },
    },
    {
      title: "子项目编号",
      dataIndex: "project_code",
      props: {
        tableName: "o_ordertask",
        singleSearch: true,
      },
      width: 150,
    },
    {
      title: "客户姓名",
      dataIndex: "customer_name",
      props: {
        tableName: "l_sampleorder",
        singleSearch: true,
      },
      width: 170,
    },
    {
      title: "销售姓名",
      dataIndex: "sale_name",
      width: 160,
      props: {
        tableName: "l_sampleorder",
        singleSearch: true,
      },
    },
    {
      title: "销售区域",
      // dataIndex: "",
      // props: {
      //   tableName: "p_cancelverification",
      //   singleSearch: true,
      // },
      width: 120,
    },
    {
      title: "入库样本数量",
      dataIndex: "total_num",
      props: {
        tableName: "l_sampleorder",
        singleSearch: true,
      },
      width: 150,
    },
    {
      title: "产品名称",
      dataIndex: "name_cn",
      props: {
        tableName: "m_product",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "产品线",
      dataIndex: "productline_name", // name_cn
      props: {
        tableName: "m_productline",
        showTime: true,
      },
      width: 170,
    },
    {
      title: "外包单位",
      dataIndex: "outsource_unit", // name_cn
      props: {
        tableName: "m_outsource",
        showTime: true,
      },
      width: 120,
    },
    {
      title: "操作人员",
      dataIndex: "operate_user_name",
      props: {
        tableName: "pl_operaterecord",
        showTime: true,
      },
      width: 150,
    },
    {
      title: "备注",
      dataIndex: "remark",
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
      width: 120,
    },
  ];

  const reviewedColumn = [
    {
      title: "入库单号",
      dataIndex: "storage_code",
      width: 120,
      props: {
        tableName: "o_ordertask",
        singleSearch: true,
      },
      render: (text: string, record: ObjType) => {
        return (
          <a
            onClick={(e) => {
              e.preventDefault();
              setReverseWriteOffReviewDetail({
                ids: [record.id],
              });
              setTimeout(() => {
                addTabKeys("reverseWriteOffReviewDetail");
              });
            }}
          >
            {text}
          </a>
        );
      },
    },
    {
      title: "是否发送邮件",
      dataIndex: "is_send",
      width: 150,
      props: {
        tableName: "o_ordertask",
        showTime: true,
      },
      render: (num: string) => {
        const NUM_MAP: ObjType = {
          "1": "是",
          "-1": "否",
        };
        return NUM_MAP[num];
      },
    },
    {
      title: "质检结果",
      dataIndex: "detection_level",
      width: 150,
      props: {
        tableName: "o_ordertask",
        showTime: true,
      },
    },
    {
      title: "质检完成时间",
      dataIndex: "detection_time",
      props: {
        tableName: "o_ordertask",
        singleSearch: true,
      },
      width: 150,
    },
    {
      title: "合同编号",
      dataIndex: "contract_code",
      width: 120,
      props: {
        tableName: "o_ordertask",
        showTime: true,
      },
    },
    {
      title: "子项目编号",
      dataIndex: "project_code",
      props: {
        tableName: "o_ordertask",
        singleSearch: true,
      },
      width: 150,
    },
    {
      title: "客户姓名",
      dataIndex: "customer_name",
      props: {
        tableName: "l_sampleorder",
        singleSearch: true,
      },
      width: 170,
    },
    {
      title: "销售姓名",
      dataIndex: "sale_name",
      width: 160,
      props: {
        tableName: "l_sampleorder",
        singleSearch: true,
      },
    },
    {
      title: "销售区域",
      // dataIndex: "",
      // props: {
      //   tableName: "p_cancelverification",
      //   singleSearch: true,
      // },
      width: 120,
    },
    {
      title: "入库样本数量",
      dataIndex: "total_num",
      props: {
        tableName: "l_sampleorder",
        singleSearch: true,
      },
      width: 150,
    },
    {
      title: "产品名称",
      dataIndex: "name_cn",
      props: {
        tableName: "m_product",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "寄送日期",
      // dataIndex: "name_cn",
      // props: {
      //   tableName: "m_product",
      //   singleSearch: true,
      // },
      width: 120,
    },
    {
      title: "物流单号",
      // dataIndex: "name_cn",
      // props: {
      //   tableName: "m_product",
      //   singleSearch: true,
      // },
      width: 120,
    },
    {
      title: "外包单位",
      // dataIndex: "name_cn",
      // props: {
      //   tableName: "m_product",
      //   singleSearch: true,
      // },
      width: 120,
    },
    {
      title: "外包联系人",
      // dataIndex: "name_cn",
      // props: {
      //   tableName: "m_product",
      //   singleSearch: true,
      // },
      width: 120,
    },
    {
      title: "操作人员",
      dataIndex: "operate_user_name",
      props: {
        tableName: "pl_operaterecord",
        showTime: true,
      },
      width: 150,
    },
    {
      title: "备注",
      dataIndex: "remark",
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
      width: 120,
    },
  ];

  const COLUMN_MAP: ObjType = {
    "1": waitReviewColumn,
    "2": reviewedColumn,
  };

  return COLUMN_MAP[tab] || waitReviewColumn;
};
