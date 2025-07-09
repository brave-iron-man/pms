import { tabsStore } from "@/stores";

const { addTabKeys } = tabsStore;

export const columns = (tab: string): any => {
  const reviewColumn = [
    {
      title: "对账单编号",
      dataIndex: "statement_code",
      width: 150,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "生成日期",
      dataIndex: "build_date",
      width: 130,
      props: {
        tableName: "p_statement",
        showTime: true,
      },
    },
    {
      title: "对账维度",
      dataIndex: "dimension",
      width: 120,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "对账起始日期",
      dataIndex: "reconcile_start",
      width: 150,
      props: {
        tableName: "p_statement",
        showTime: true,
      },
    },
    {
      title: "对账截止日期",
      dataIndex: "reconcile_end",
      width: 150,
      props: {
        tableName: "p_statement",
        showTime: true,
      },
    },
    {
      title: "客户姓名",
      dataIndex: "contact_name",
      width: 150,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "客户电话",
      dataIndex: "contact_mobile",
      width: 150,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "客户邮箱",
      dataIndex: "contact_email",
      width: 150,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "销售姓名",
      dataIndex: "sale_name",
      width: 150,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "合同总金额",
      dataIndex: "total_contract_money",
      width: 150,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "开票总金额",
      dataIndex: "total_invoice_money",
      width: 150,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "收款总金额",
      dataIndex: "total_receive_money",
      width: 150,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "开题总金额",
      dataIndex: "total_opening_money",
      width: 150,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "开票应收总金额",
      dataIndex: "receive_total_invoice_money",
      width: 170,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "开题应收总金额",
      dataIndex: "receive_total_opening_money",
      width: 170,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "结题应收总金额",
      dataIndex: "receive_total_closing_money",
      width: 170,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "操作人员",
      dataIndex: "operate_user_name",
      width: 150,
      props: {
        tableName: "pl_operaterecord",
        singleSearch: true,
      },
    },
    {
      title: "备注",
      dataIndex: "operate_remark",
      width: 120,
      props: {
        tableName: "pl_operaterecord",
        singleSearch: true,
      },
    },
  ];

  const reviewedColumn = [
    {
      title: "对账单编号",
      dataIndex: "statement_code",
      width: 150,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "流程状态",
      dataIndex: "process_state",
      width: 120,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "生成日期",
      dataIndex: "build_date",
      width: 130,
      props: {
        tableName: "p_statement",
        showTime: true,
      },
    },
    {
      title: "对账维度",
      dataIndex: "dimension",
      width: 120,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "对账起始日期",
      dataIndex: "reconcile_start",
      width: 150,
      props: {
        tableName: "p_statement",
        showTime: true,
      },
    },
    {
      title: "对账截止日期",
      dataIndex: "reconcile_end",
      width: 150,
      props: {
        tableName: "p_statement",
        showTime: true,
      },
    },
    {
      title: "客户姓名",
      dataIndex: "contact_name",
      width: 150,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "客户电话",
      dataIndex: "contact_mobile",
      width: 150,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "客户邮箱",
      dataIndex: "contact_email",
      width: 150,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "销售姓名",
      dataIndex: "sale_name",
      width: 150,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "合同总金额",
      dataIndex: "total_contract_money",
      width: 150,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "开票总金额",
      dataIndex: "total_invoice_money",
      width: 150,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "收款总金额",
      dataIndex: "total_receive_money",
      width: 150,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "开题总金额",
      dataIndex: "total_opening_money",
      width: 150,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "开票应收总金额",
      dataIndex: "receive_total_invoice_money",
      width: 170,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "开题应收总金额",
      dataIndex: "receive_total_opening_money",
      width: 170,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "结题应收总金额",
      dataIndex: "receive_total_closing_money",
      width: 170,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "操作人员",
      dataIndex: "operate_user_name",
      width: 150,
      props: {
        tableName: "pl_operaterecord",
        singleSearch: true,
      },
    },
    {
      title: "备注",
      dataIndex: "operate_remark",
      width: 120,
      props: {
        tableName: "pl_operaterecord",
        singleSearch: true,
      },
    },
  ];

  const sendColumn = [
    {
      title: "对账单编号",
      dataIndex: "statement_code",
      width: 150,
      props: {
        tableName: "p_statereportrecord",
        singleSearch: true,
      },
    },
    {
      title: "审核状态",
      dataIndex: "process_state",
      width: 120,
      props: {
        tableName: "p_statereportrecord",
        singleSearch: true,
      },
    },
    {
      title: "生成日期",
      dataIndex: "build_date",
      width: 130,
      props: {
        tableName: "p_statereportrecord",
        showTime: true,
      },
    },
    {
      title: "对账维度",
      dataIndex: "dimension",
      width: 120,
      props: {
        tableName: "p_statereportrecord",
        singleSearch: true,
      },
    },
    {
      title: "对账起始日期",
      dataIndex: "reconcile_start",
      width: 150,
      props: {
        tableName: "p_statereportrecord",
        showTime: true,
      },
    },
    {
      title: "对账截止日期",
      dataIndex: "reconcile_end",
      width: 150,
      props: {
        tableName: "p_statereportrecord",
        showTime: true,
      },
    },
    {
      title: "客户姓名",
      dataIndex: "contact_name",
      width: 150,
      props: {
        tableName: "p_statereportrecord",
        singleSearch: true,
      },
    },
    {
      title: "客户电话",
      dataIndex: "contact_mobile",
      width: 150,
      props: {
        tableName: "p_statereportrecord",
        singleSearch: true,
      },
    },
    {
      title: "客户邮箱",
      dataIndex: "contact_email",
      width: 150,
      props: {
        tableName: "p_statereportrecord",
        singleSearch: true,
      },
    },
    {
      title: "销售姓名",
      dataIndex: "sale_name",
      width: 150,
      props: {
        tableName: "p_statereportrecord",
        singleSearch: true,
      },
    },
    {
      title: "合同总金额",
      dataIndex: "total_contract_money",
      width: 150,
      props: {
        tableName: "p_statereportrecord",
        singleSearch: true,
      },
    },
    {
      title: "开票总金额",
      dataIndex: "total_invoice_money",
      width: 150,
      props: {
        tableName: "p_statereportrecord",
        singleSearch: true,
      },
    },
    {
      title: "收款总金额",
      dataIndex: "total_receive_money",
      width: 150,
      props: {
        tableName: "p_statereportrecord",
        singleSearch: true,
      },
    },
    {
      title: "开题总金额",
      dataIndex: "total_opening_money",
      width: 150,
      props: {
        tableName: "p_statereportrecord",
        singleSearch: true,
      },
    },
    {
      title: "开票应收总金额",
      dataIndex: "receive_total_invoice_money",
      width: 170,
      props: {
        tableName: "p_statereportrecord",
        singleSearch: true,
      },
    },
    {
      title: "开题应收总金额",
      dataIndex: "receive_total_opening_money",
      width: 170,
      props: {
        tableName: "p_statereportrecord",
        singleSearch: true,
      },
    },
    {
      title: "结题应收总金额",
      dataIndex: "receive_total_closing_money",
      width: 170,
      props: {
        tableName: "p_statereportrecord",
        singleSearch: true,
      },
    },
    {
      title: "操作人员",
      dataIndex: "insert_username",
      width: 150,
      props: {
        tableName: "p_statereportrecord",
        singleSearch: true,
      },
    },
    {
      title: "备注",
      dataIndex: "operate_remark",
      width: 120,
      props: {
        tableName: "p_statereportrecord",
        singleSearch: true,
      },
    },
    {
      title: "操作时间",
      dataIndex: "insert_time",
      width: 120,
      props: {
        tableName: "p_statereportrecord",
        singleSearch: true,
      },
    },
  ];
  const COLUMN_MAP: Record<string, any> = {
    "1": reviewColumn,
    "2": reviewedColumn,
    "3": sendColumn,
  };

  if (COLUMN_MAP[tab]) {
    return COLUMN_MAP[tab];
  }

  return reviewColumn;
};
