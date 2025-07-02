import { tabsStore } from "@/stores";

const { addTabKeys } = tabsStore;

export const column: any = [
  {
    title: "合同编号",
    dataIndex: "contract_code",
    width: 120,
    props: {
      tableName: "m_contract",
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
    title: "合同生效日期",
    dataIndex: "effective_date",
    width: 150,
    props: {
      tableName: "m_contract",
      showTime: true,
    },
  },
  {
    title: "合同服务内容",
    dataIndex: "service_content",
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
    width: 150,
  },
  {
    title: "客户单位",
    dataIndex: "name_cn",
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
    width: 120,
  },
  {
    title: "课题组",
    dataIndex: "primers_name",
    width: 120,
  },
  {
    title: "课题组负责人",
    dataIndex: "group_director",
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
    width: 150,
  },
  {
    title: "客户姓名",
    dataIndex: "fragment_length",
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
    width: 120,
  },
  {
    title: "乙方单位名称",
    dataIndex: "part_b_company",
    width: 150,
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
  },
  {
    title: "合同签约人",
    dataIndex: "sign_username",
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
    width: 150,
  },
  {
    title: "乙方联系人",
    dataIndex: "sale_man",
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
    width: 140,
  },
  {
    title: "所属大区",
    dataIndex: "purification_method",
    width: 120,
  },
  {
    title: "所属区域",
    dataIndex: "od_tube",
    width: 120,
  },
  {
    title: "合同金额",
    dataIndex: "total_amount",
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
    width: 120,
  },
  {
    title: "已开票金额",
    dataIndex: "invoiced_amount",
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
    width: 150,
  },
  {
    title: "已收款金额",
    dataIndex: "collected_amount",
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
    width: 140,
  },
  {
    title: "转出金额",
    dataIndex: "transfer_out_amount",
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
    width: 120,
  },
  {
    title: "转入金额",
    dataIndex: "transfer_in_amount",
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
    width: 120,
  },
  {
    title: "总收款金额",
    dataIndex: "total_collected_amount",
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
    width: 140,
  },
  {
    title: "增值总金额",
    dataIndex: "increment_amount",
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
    width: 140,
  },
  {
    title: "已用增值金额",
    dataIndex: "incremented_amount",
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
    width: 150,
  },
  {
    title: "可用增值金额",
    dataIndex: "open_increment_amount",
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
    width: 150,
  },
  {
    title: "已开题金额",
    dataIndex: "proposed_amount",
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
    width: 150,
  },
  {
    title: "已结题金额",
    dataIndex: "completed_amount",
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
    width: 150,
  },
  {
    title: "开票应收金额",
    dataIndex: "invoice_rec_amount",
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
    width: 150,
  },
  {
    title: "开题应收金额",
    dataIndex: "proposal_rec_amount",
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
    width: 150,
  },
  {
    title: "结题应收金额",
    dataIndex: "completed_rec_amount",
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
    width: 150,
  },
  {
    title: "预收款金额",
    dataIndex: "pre_rec_amount",
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
    width: 150,
  },
  {
    title: "备注",
    dataIndex: "crm_remark",
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
    width: 120,
  },
];
