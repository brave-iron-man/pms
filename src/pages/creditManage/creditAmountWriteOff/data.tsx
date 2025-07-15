import { tabsStore } from "@/stores";

const { addTabKeys } = tabsStore;

export const columns = (tab: string): any => {
  const waitWriteOffColumn = [
    {
      title: "申请单号",
      dataIndex: "flow_no",
      width: 120,
      props: {
        tableName: "p_credittask",
        singleSearch: true,
      },
      render: (text: string) => {
        return (
          <a
            onClick={(e) => {
              e.preventDefault();
              addTabKeys("billApplicationDetail");
            }}
          >
            {text}
          </a>
        );
      },
    },
    {
      title: "所属销售",
      dataIndex: "apply_user",
      width: 150,
      props: {
        tableName: "p_credittask",
        showTime: true,
      },
    },
    {
      title: "所属部门",
      width: 150,
    },
    {
      title: "所属大区",
      width: 120,
    },
    {
      title: "所属区域",
      width: 120,
    },
    {
      title: "信用金额类型",
      dataIndex: "credit_type",
      props: {
        tableName: "p_credittask",
        singleSearch: true,
      },
      width: 150,
    },
    {
      title: "逾期状态",
      dataIndex: "is_overdue",
      props: {
        tableName: "p_creditverif",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "已逾期/天",
      dataIndex: "overdue_days",
      width: 150,
      props: {
        tableName: "p_creditverif",
        singleSearch: true,
      },
    },
    {
      title: "信用期/天",
      dataIndex: "credit_days",
      props: {
        tableName: "p_creditverif",
        singleSearch: true,
      },
      width: 150,
    },
    {
      title: "申请日期",
      dataIndex: "operate_time",
      props: {
        tableName: "pl_operaterecord",
        singleSearch: true,
      },
      width: 140,
    },
    {
      title: "预计核销日期",
      dataIndex: "verif_date",
      props: {
        tableName: "p_credittask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "申请信用金额",
      dataIndex: "apply_credit_amount",
      props: {
        tableName: "p_credittask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "已用信用金额",
      dataIndex: "used_credit_amount",
      props: {
        tableName: "p_credittask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "已释放信用金额",
      dataIndex: "released_credit_amount",
      props: {
        tableName: "p_credittask",
        singleSearch: true,
      },
      width: 150,
    },
    {
      title: "可使用信用金额",
      dataIndex: "rest_credit_amount",
      props: {
        tableName: "p_credittask",
        singleSearch: true,
      },
      width: 140,
    },
    {
      title: "已核销信用金额",
      dataIndex: "verified_credit_amount",
      props: {
        tableName: "p_creditverif",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "未核销信用金额",
      dataIndex: "unverified_credit_amount",
      props: {
        tableName: "p_creditverif",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "入库单号",
      dataIndex: "storage_code",
      props: {
        tableName: "p_creditcontract",
        singleSearch: true,
      },
      width: 140,
    },
    {
      title: "开题单号",
      dataIndex: "task_code",
      props: {
        tableName: "p_creditcontract",
        singleSearch: true,
      },
      width: 140,
    },
    {
      title: "合同编号",
      dataIndex: "contract_code",
      props: {
        tableName: "p_creditcontract",
        singleSearch: true,
      },
      width: 150,
    },
    {
      title: "客户单位",
      dataIndex: "part_a_company",
      props: {
        tableName: "p_creditcontract",
        singleSearch: true,
      },
      width: 150,
    },
    {
      title: "课题组",
      dataIndex: "group_name",
      props: {
        tableName: "p_creditcontract",
        singleSearch: true,
      },
      width: 150,
    },
    {
      title: "客户姓名",
      dataIndex: "contact_name",
      props: {
        tableName: "p_creditcontract",
        singleSearch: true,
      },
      width: 150,
    },
  ];

  const writeOffColumn = [
    {
      title: "申请单号",
      dataIndex: "flow_no",
      width: 150,
      props: {
        tableName: "p_credittask",
        singleSearch: true,
      },
    },
    {
      title: "销售姓名",
      dataIndex: "apply_user",
      width: 120,
      props: {
        tableName: "p_credittask",
        singleSearch: true,
      },
    },
    {
      title: "所属区域",
      width: 130,
    },
    {
      title: "信用金额类型",
      dataIndex: "credit_type",
      width: 120,
      props: {
        tableName: "p_credittask",
        singleSearch: true,
      },
    },
    {
      title: "核销日期",
      dataIndex: "reconcile_start",
      width: 150,
      props: {
        tableName: "p_statement",
        showTime: true,
      },
    },
    {
      title: "申请日期",
      dataIndex: "reconcile_end",
      width: 150,
      props: {
        tableName: "p_statement",
        showTime: true,
      },
    },
    {
      title: "到期日期",
      dataIndex: "contact_name",
      width: 150,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "已使用信用金额",
      dataIndex: "contact_mobile",
      width: 150,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "已核销信用金额",
      dataIndex: "contact_email",
      width: 150,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "未核销信用金额",
      dataIndex: "sale_name",
      width: 150,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "入库单号",
      dataIndex: "total_contract_money",
      width: 150,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "开题单号",
      dataIndex: "total_invoice_money",
      width: 150,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "合同编号",
      dataIndex: "total_receive_money",
      width: 150,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "客户单位",
      dataIndex: "total_opening_money",
      width: 150,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "课题组",
      dataIndex: "receive_total_invoice_money",
      width: 170,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
    {
      title: "客户姓名",
      dataIndex: "receive_total_opening_money",
      width: 170,
      props: {
        tableName: "p_statement",
        singleSearch: true,
      },
    },
  ];

  const COLUMN_MAP: Record<string, any> = {
    "1": waitWriteOffColumn,
    "2": writeOffColumn,
  };

  if (COLUMN_MAP[tab]) {
    return COLUMN_MAP[tab];
  }

  return waitWriteOffColumn;
};
