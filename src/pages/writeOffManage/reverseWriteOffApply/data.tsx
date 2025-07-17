import { tabsStore } from "@/stores";

const { addTabKeys } = tabsStore;

export const columns = (tab: string): any => {
  const waitSubmitColumn = [
    {
      title: "申请单号",
      dataIndex: "flow_no",
      width: 120,
      props: {
        tableName: "p_credittask",
        singleSearch: true,
      },
    },
    {
      title: "所属销售",
      dataIndex: "credit_type",
      width: 150,
      props: {
        tableName: "p_credittask",
        showTime: true,
      },
    },
    {
      title: "所属部门",
      dataIndex: "apply_user",
      props: {
        tableName: "p_credittask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "所属大区",
      dataIndex: "contract_code",
      props: {
        tableName: "m_contract",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "所属区域",
      dataIndex: "name_cn",
      props: {
        tableName: "m_contract",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "反核销合同编号",
      dataIndex: "group_name",
      props: {
        tableName: "m_group",
        singleSearch: true,
      },
      width: 150,
    },
    {
      title: "反核销客户单位",
      dataIndex: "customer_name",
      props: {
        tableName: "m_customer",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "反核销课题组",
      dataIndex: "apply_credit_amount",
      width: 150,
      props: {
        tableName: "p_credittask",
        singleSearch: true,
      },
    },
    {
      title: "反核销客户姓名",
      dataIndex: "storage_code",
      props: {
        tableName: "l_sampleorder",
        singleSearch: true,
      },
      width: 150,
    },
    {
      title: "反核销发票号",
      dataIndex: "task_code",
      props: {
        tableName: "o_proposaltask",
        singleSearch: true,
      },
      width: 140,
    },
    {
      title: "反核销金额",
      dataIndex: "apply_reason",
      props: {
        tableName: "p_credittask",
        singleSearch: true,
      },
      width: 150,
    },
    {
      title: "是否再次核销",
      dataIndex: "operate_user_name",
      props: {
        tableName: "pl_operaterecord",
        singleSearch: true,
      },
      width: 150,
    },
    {
      title: "再核销合同编号",
      dataIndex: "operate_remark",
      props: {
        tableName: "pl_operaterecord",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "再核销客户单位",
      dataIndex: "operate_time",
      props: {
        tableName: "pl_operaterecord",
        showTime: true,
      },
      width: 150,
    },
    {
      title: "再核销客题组",
      dataIndex: "operate_time",
      props: {
        tableName: "pl_operaterecord",
        showTime: true,
      },
      width: 150,
    },
    {
      title: "再核销客户姓名",
      dataIndex: "operate_time",
      props: {
        tableName: "pl_operaterecord",
        showTime: true,
      },
      width: 150,
    },
    {
      title: "再核销发票号",
      dataIndex: "operate_time",
      props: {
        tableName: "pl_operaterecord",
        showTime: true,
      },
      width: 150,
    },
    {
      title: "再核销金额",
      dataIndex: "operate_time",
      props: {
        tableName: "pl_operaterecord",
        showTime: true,
      },
      width: 150,
    },
    {
      title: "申请原因",
      dataIndex: "operate_time",
      props: {
        tableName: "pl_operaterecord",
        showTime: true,
      },
      width: 150,
    },
    {
      title: "操作人员",
      dataIndex: "operate_time",
      props: {
        tableName: "pl_operaterecord",
        showTime: true,
      },
      width: 150,
    },
    {
      title: "备注",
      dataIndex: "operate_time",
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

  const submitColumn = [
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
      title: "审核状态",
      dataIndex: "approval_state",
      width: 120,
      props: {
        tableName: "p_credittask",
        singleSearch: true,
      },
    },
    {
      title: "信用额度类型",
      dataIndex: "credit_type",
      width: 150,
      props: {
        tableName: "p_credittask",
        showTime: true,
      },
    },
    {
      title: "申请人员",
      dataIndex: "apply_user",
      width: 120,
      props: {
        tableName: "p_creditcontract",
        singleSearch: true,
      },
    },
    {
      title: "合同编号",
      dataIndex: "contract_code",
      width: 150,
      props: {
        tableName: "p_creditcontract",
        showTime: true,
      },
    },
    {
      title: "客户单位",
      dataIndex: "part_a_company",
      width: 150,
      props: {
        tableName: "p_creditcontract",
        showTime: true,
      },
    },
    {
      title: "课题组",
      dataIndex: "group_name",
      width: 150,
      props: {
        tableName: "p_creditcontract",
        singleSearch: true,
      },
    },
    {
      title: "客户姓名",
      dataIndex: "contact_name",
      width: 150,
      props: {
        tableName: "p_creditcontract",
        singleSearch: true,
      },
    },
    {
      title: "申请信用金额",
      dataIndex: "apply_credit_amount",
      width: 150,
      props: {
        tableName: "p_credittask",
        singleSearch: true,
      },
    },
    {
      title: "入库单号",
      dataIndex: "storage_code",
      width: 150,
      props: {
        tableName: "p_creditcontract",
        singleSearch: true,
      },
    },
    {
      title: "开题单号",
      dataIndex: "task_code",
      width: 150,
      props: {
        tableName: "p_creditcontract",
        singleSearch: true,
      },
    },
    {
      title: "申请原因",
      dataIndex: "apply_reason",
      width: 150,
      props: {
        tableName: "p_credittask",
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
    {
      title: "操作时间",
      dataIndex: "operate_time",
      width: 150,
      props: {
        tableName: "pl_operaterecord",
        singleSearch: true,
      },
    },
  ];

  const COLUMN_MAP: Record<string, any> = {
    "1": waitSubmitColumn,
    "2": submitColumn,
  };

  if (COLUMN_MAP[tab]) {
    return COLUMN_MAP[tab];
  }

  return waitSubmitColumn;
};
