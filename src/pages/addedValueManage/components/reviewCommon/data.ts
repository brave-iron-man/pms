// 增值启用审核-待提交
export const reviewColumns = [
  {
    title: "申请单号",
    dataIndex: "flow_no",
    fixed: "left",
    width: 150,
    props: {
      tableName: "p_increment",
      singleSearch: true,
    },
  },
  {
    title: "合同编号",
    dataIndex: "contract_code",
    width: 150,
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
  },
  {
    title: "合同生效日期",
    dataIndex: "effective_date",
    width: 180,
    props: {
      tableName: "m_contract",
      showTime: true,
    },
  },
  {
    title: "增值状态",
    dataIndex: "increment_status",
    width: 180,
    props: {
      tableName: "m_contract",
      checkboxOptions: [
        {
          label: "未启用",
          value: -1,
        },
        {
          label: "已启用",
          value: 0,
        },
        {
          label: "禁用",
          value: 1,
        },
      ],
    },
    render: (data: ObjType) => data?.label,
  },
  {
    title: "客户单位",
    dataIndex: "customerName",
    alias: "name_cn",
    width: 300,
    props: {
      tableName: "m_customer",
      singleSearch: true,
    },
  },
  {
    title: "课题组",
    dataIndex: "groupName",
    alias: "name_cn",
    width: 200,
    props: {
      tableName: "m_group",
      singleSearch: true,
    },
  },
  {
    title: "课题组负责人",
    dataIndex: "group_director",
    width: 200,
    props: {
      tableName: "m_group",
      singleSearch: true,
    },
  },
  {
    title: "客户姓名",
    dataIndex: "contactName",
    alias: "name_cn",
    width: 120,
    props: {
      tableName: "m_contact",
      singleSearch: true,
    },
  },
  {
    title: "乙方联系人",
    dataIndex: "sale_man",
    width: 180,
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
  },
  {
    title: "增值活动类型",
    dataIndex: "increment_type",
    width: 180,
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
  },
  {
    title: "所属销售",
    dataIndex: "saleMan",
    alias: "sale_man",
    width: 120,
    props: {
      tableName: "p_increment",
      singleSearch: true,
    },
  },
  {
    title: "所属部门",
    dataIndex: "insert_dept",
    width: 150,
    props: {
      tableName: "p_increment",
      singleSearch: true,
    },
  },
  {
    title: "申请增值启用比例",
    dataIndex: "increment_ratio",
    width: 200,
    render: (text: number) => text || text === 0 ? `${text + '%'}` : text,
    props: {
      tableName: "p_increment",
      singleSearch: true,
      searchValueType: "number",
    },
  },
  {
    title: "申请增值启用金额",
    dataIndex: "increment_amount",
    width: 200,
    props: {
      tableName: "p_increment",
      singleSearch: true,
      searchValueType: "number",
    },
  },
  {
    title: "申请原因",
    dataIndex: "reason",
    width: 180,
    props: {
      tableName: "p_increment",
      singleSearch: true,
    },
  },
  {
    title: "操作人员",
    dataIndex: "operate_user_name",
    width: 120,
    props: {
      tableName: "pl_operaterecord",
      singleSearch: true,
    },
  },
  {
    title: "备注",
    dataIndex: "operate_remark",
    width: 180,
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
      showTime: true,
    },
  },
];

// 增值启用审核-已提交
export const reviewColumnsed = [
  {
    title: "申请单号",
    dataIndex: "flow_no",
    fixed: "left",
    width: 150,
    props: {
      tableName: "p_increment",
      singleSearch: true,
    },
  },
  {
    title: "合同编号",
    dataIndex: "contract_code",
    width: 150,
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
  },
  {
    title: "合同生效日期",
    dataIndex: "effective_date",
    width: 180,
    props: {
      tableName: "m_contract",
      showTime: true,
    },
  },
  {
    title: '审核状态',
    dataIndex: 'status',
    width: 150,
    props: {
      tableName: "p_increment",
      checkboxOptions: [
        {
          label: "待提交",
          value: -1,
        },
        {
          label: "待审核",
          value: 0,
        },
        {
          label: "已审核",
          value: 1,
        },
      ],
    },
    render: (data: ObjType) => data?.label,
  },
  {
    title: "增值状态",
    dataIndex: "increment_status",
    width: 180,
    props: {
      tableName: "m_contract",
      checkboxOptions: [
        {
          label: "未启用",
          value: -1,
        },
        {
          label: "已启用",
          value: 0,
        },
        {
          label: "禁用",
          value: 1,
        },
      ],
    },
    render: (data: ObjType) => data?.label,
  },
  {
    title: "客户单位",
    dataIndex: "customerName",
    alias: "name_cn",
    width: 300,
    props: {
      tableName: "m_customer",
      singleSearch: true,
    },
  },
  {
    title: "课题组",
    dataIndex: "groupName",
    alias: "name_cn",
    width: 200,
    props: {
      tableName: "m_group",
      singleSearch: true,
    },
  },
  {
    title: "课题组负责人",
    dataIndex: "group_director",
    width: 200,
    props: {
      tableName: "m_group",
      singleSearch: true,
    },
  },
  {
    title: "客户姓名",
    dataIndex: "contactName",
    alias: "name_cn",
    width: 120,
    props: {
      tableName: "m_contact",
      singleSearch: true,
    },
  },
  {
    title: "乙方联系人",
    dataIndex: "sale_man",
    width: 180,
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
  },
  {
    title: "增值活动类型",
    dataIndex: "increment_type",
    width: 180,
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
  },
  {
    title: "所属销售",
    dataIndex: "saleMan",
    alias: "sale_man",
    width: 120,
    props: {
      tableName: "p_increment",
      singleSearch: true,
    },
  },
  {
    title: "所属部门",
    dataIndex: "insert_dept",
    width: 150,
    props: {
      tableName: "p_increment",
      singleSearch: true,
    },
  },
  {
    title: "申请增值启用比例",
    dataIndex: "increment_ratio",
    width: 200,
    render: (text: number) => text || text === 0 ? `${text + '%'}` : text,
    props: {
      tableName: "p_increment",
      singleSearch: true,
      searchValueType: "number",
    },
  },
  {
    title: "申请增值启用金额",
    dataIndex: "increment_amount",
    width: 200,
    props: {
      tableName: "p_increment",
      singleSearch: true,
      searchValueType: "number",
    },
  },
  {
    title: "申请原因",
    dataIndex: "reason",
    width: 180,
    props: {
      tableName: "p_increment",
      singleSearch: true,
    },
  },
  {
    title: "操作人员",
    dataIndex: "operate_user_name",
    width: 120,
    props: {
      tableName: "pl_operaterecord",
      singleSearch: true,
    },
  },
  {
    title: "备注",
    dataIndex: "operate_remark",
    width: 180,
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
      showTime: true,
    },
  },
];


// 增值变更审核-待提交
export const changeReviewColumns = [
  {
    title: "申请单号",
    dataIndex: "flow_no",
    fixed: "left",
    width: 150,
    props: {
      tableName: "p_increment",
      singleSearch: true,
    },
  },
  {
    title: "合同编号",
    dataIndex: "contract_code",
    width: 150,
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
  },
  {
    title: "合同生效日期",
    dataIndex: "effective_date",
    width: 180,
    props: {
      tableName: "m_contract",
      showTime: true,
    },
  },
  {
    title: "增值状态",
    dataIndex: "increment_status",
    width: 180,
    props: {
      tableName: "m_contract",
      checkboxOptions: [
        {
          label: "未启用",
          value: -1,
        },
        {
          label: "已启用",
          value: 0,
        },
        {
          label: "禁用",
          value: 1,
        },
      ],
    },
    render: (data: ObjType) => data?.label,
  },
  {
    title: "客户单位",
    dataIndex: "customerName",
    alias: "name_cn",
    width: 300,
    props: {
      tableName: "m_customer",
      singleSearch: true,
    },
  },
  {
    title: "课题组",
    dataIndex: "groupName",
    alias: "name_cn",
    width: 200,
    props: {
      tableName: "m_group",
      singleSearch: true,
    },
  },
  {
    title: "课题组负责人",
    dataIndex: "group_director",
    width: 200,
    props: {
      tableName: "m_group",
      singleSearch: true,
    },
  },
  {
    title: "客户姓名",
    dataIndex: "contactName",
    alias: "name_cn",
    width: 120,
    props: {
      tableName: "m_contact",
      singleSearch: true,
    },
  },
  {
    title: "乙方联系人",
    dataIndex: "sale_man",
    width: 180,
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
  },
  {
    title: "增值活动类型",
    dataIndex: "increment_type",
    width: 180,
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
  },
  {
    title: "所属销售",
    dataIndex: "saleMan",
    alias: "sale_man",
    width: 120,
    props: {
      tableName: "p_increment",
      singleSearch: true,
    },
  },
  {
    title: "所属部门",
    dataIndex: "insert_dept",
    width: 150,
    props: {
      tableName: "p_increment",
      singleSearch: true,
    },
  },
  {
    title: "原增值比例",
    dataIndex: "old_increment_ratio",
    width: 180,
    render: (text: number) => text || text === 0 ? `${text + '%'}` : text,
    props: {
      tableName: "p_increment",
      singleSearch: true,
      searchValueType: "number",
    },
  },
  {
    title: "原增值金额",
    dataIndex: "old_increment_amount",
    width: 180,
    props: {
      tableName: "p_increment",
      singleSearch: true,
      searchValueType: "number",
    },
  },
  {
    title: "申请变更增值比例",
    dataIndex: "increment_ratio",
    width: 180,
    render: (text: number) => text || text === 0 ? `${text + '%'}` : text,
    props: {
      tableName: "p_increment",
      singleSearch: true,
      searchValueType: "number",
    },
  },
  {
    title: "申请变更增值金额",
    dataIndex: "increment_amount",
    width: 180,
    props: {
      tableName: "p_increment",
      singleSearch: true,
      searchValueType: "number",
    },
  },
  {
    title: "申请原因",
    dataIndex: "reason",
    width: 180,
    props: {
      tableName: "p_increment",
      singleSearch: true,
    },
  },
  {
    title: "操作人员",
    dataIndex: "operate_user_name",
    width: 120,
    props: {
      tableName: "pl_operaterecord",
      singleSearch: true,
    },
  },
  {
    title: "备注",
    dataIndex: "operate_remark",
    width: 180,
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
      showTime: true,
    },
  },
];

// 增值变更审核-已提交
export const changeReviewColumnsed = [
  {
    title: "申请单号",
    dataIndex: "flow_no",
    fixed: "left",
    width: 150,
    props: {
      tableName: "p_increment",
      singleSearch: true,
    },
  },
  {
    title: "合同编号",
    dataIndex: "contract_code",
    width: 150,
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
  },
  {
    title: "合同生效日期",
    dataIndex: "effective_date",
    width: 180,
    props: {
      tableName: "m_contract",
      showTime: true,
    },
  },
  {
    title: '审核状态',
    dataIndex: 'status',
    width: 150,
    props: {
      tableName: "p_increment",
      checkboxOptions: [
        {
          label: "待提交",
          value: -1,
        },
        {
          label: "待审核",
          value: 0,
        },
        {
          label: "已审核",
          value: 1,
        },
      ],
    },
    render: (data: ObjType) => data?.label,
  },
  {
    title: "增值状态",
    dataIndex: "increment_status",
    width: 180,
    props: {
      tableName: "m_contract",
      checkboxOptions: [
        {
          label: "未启用",
          value: -1,
        },
        {
          label: "已启用",
          value: 0,
        },
        {
          label: "禁用",
          value: 1,
        },
      ],
    },
    render: (data: ObjType) => data?.label,
  },
  {
    title: "客户单位",
    dataIndex: "customerName",
    alias: "name_cn",
    width: 300,
    props: {
      tableName: "m_customer",
      singleSearch: true,
    },
  },
  {
    title: "课题组",
    dataIndex: "groupName",
    alias: "name_cn",
    width: 200,
    props: {
      tableName: "m_group",
      singleSearch: true,
    },
  },
  {
    title: "课题组负责人",
    dataIndex: "group_director",
    width: 200,
    props: {
      tableName: "m_group",
      singleSearch: true,
    },
  },
  {
    title: "客户姓名",
    dataIndex: "contactName",
    alias: "name_cn",
    width: 120,
    props: {
      tableName: "m_contact",
      singleSearch: true,
    },
  },
  {
    title: "乙方联系人",
    dataIndex: "sale_man",
    width: 180,
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
  },
  {
    title: "增值活动类型",
    dataIndex: "increment_type",
    width: 180,
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
  },
  {
    title: "所属销售",
    dataIndex: "saleMan",
    alias: "sale_man",
    width: 120,
    props: {
      tableName: "p_increment",
      singleSearch: true,
    },
  },
  {
    title: "所属部门",
    dataIndex: "insert_dept",
    width: 150,
    props: {
      tableName: "p_increment",
      singleSearch: true,
    },
  },
  {
    title: "原增值比例",
    dataIndex: "old_increment_ratio",
    width: 180,
    render: (text: number) => text || text === 0 ? `${text + '%'}` : text,
    props: {
      tableName: "p_increment",
      singleSearch: true,
      searchValueType: "number",
    },
  },
  {
    title: "原增值金额",
    dataIndex: "old_increment_amount",
    width: 180,
    props: {
      tableName: "p_increment",
      singleSearch: true,
      searchValueType: "number",
    },
  },
  {
    title: "申请变更增值比例",
    dataIndex: "increment_ratio",
    width: 180,
    render: (text: number) => text || text === 0 ? `${text + '%'}` : text,
    props: {
      tableName: "p_increment",
      singleSearch: true,
      searchValueType: "number",
    },
  },
  {
    title: "申请变更增值金额",
    dataIndex: "increment_amount",
    width: 180,
    props: {
      tableName: "p_increment",
      singleSearch: true,
      searchValueType: "number",
    },
  },
  {
    title: "申请原因",
    dataIndex: "reason",
    width: 180,
    props: {
      tableName: "p_increment",
      singleSearch: true,
    },
  },
  {
    title: "操作人员",
    dataIndex: "operate_user_name",
    width: 120,
    props: {
      tableName: "pl_operaterecord",
      singleSearch: true,
    },
  },
  {
    title: "备注",
    dataIndex: "operate_remark",
    width: 180,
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
      showTime: true,
    },
  },
];

// 禁用审核-待提交
export const disabledReviewColumns = [
  {
    title: "申请单号",
    dataIndex: "flow_no",
    fixed: "left",
    width: 150,
    props: {
      tableName: "p_increment",
      singleSearch: true,
    },
  },
  {
    title: "合同编号",
    dataIndex: "contract_code",
    width: 150,
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
  },
  {
    title: "合同生效日期",
    dataIndex: "effective_date",
    width: 180,
    props: {
      tableName: "m_contract",
      showTime: true,
    },
  },
  {
    title: "增值状态",
    dataIndex: "increment_status",
    width: 180,
    props: {
      tableName: "m_contract",
      checkboxOptions: [
        {
          label: "未启用",
          value: -1,
        },
        {
          label: "已启用",
          value: 0,
        },
        {
          label: "禁用",
          value: 1,
        },
      ],
    },
    render: (data: ObjType) => data?.label,
  },
  {
    title: "客户单位",
    dataIndex: "customerName",
    alias: "name_cn",
    width: 300,
    props: {
      tableName: "m_customer",
      singleSearch: true,
    },
  },
  {
    title: "课题组",
    dataIndex: "groupName",
    alias: "name_cn",
    width: 200,
    props: {
      tableName: "m_group",
      singleSearch: true,
    },
  },
  {
    title: "课题组负责人",
    dataIndex: "group_director",
    width: 200,
    props: {
      tableName: "m_group",
      singleSearch: true,
    },
  },
  {
    title: "客户姓名",
    dataIndex: "contactName",
    alias: "name_cn",
    width: 120,
    props: {
      tableName: "m_contact",
      singleSearch: true,
    },
  },
  {
    title: "乙方联系人",
    dataIndex: "sale_man",
    width: 180,
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
  },
  {
    title: "增值活动类型",
    dataIndex: "increment_type",
    width: 180,
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
  },
  // {
  //   title: "所属销售",
  //   dataIndex: "saleMan",
  //   alias: "sale_man",
  //   width: 120,
  //   props: {
  //     tableName: "p_increment",
  //     singleSearch: true,
  //   },
  // },
  {
    title: "申请原因",
    dataIndex: "reason",
    width: 180,
    props: {
      tableName: "p_increment",
      singleSearch: true,
    },
  },
  {
    title: "操作人员",
    dataIndex: "operate_user_name",
    width: 120,
    props: {
      tableName: "pl_operaterecord",
      singleSearch: true,
    },
  },
  {
    title: "备注",
    dataIndex: "operate_remark",
    width: 180,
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
      showTime: true,
    },
  },
];

// 禁用审核-已提交
export const disabledReviewColumnsed = [
  {
    title: "申请单号",
    dataIndex: "flow_no",
    fixed: "left",
    width: 150,
    props: {
      tableName: "p_increment",
      singleSearch: true,
    },
  },
  {
    title: "合同编号",
    dataIndex: "contract_code",
    width: 150,
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
  },
  {
    title: "合同生效日期",
    dataIndex: "effective_date",
    width: 180,
    props: {
      tableName: "m_contract",
      showTime: true,
    },
  },
  {
    title: '审核状态',
    dataIndex: 'status',
    width: 150,
    props: {
      tableName: "p_increment",
      checkboxOptions: [
        {
          label: "待提交",
          value: -1,
        },
        {
          label: "待审核",
          value: 0,
        },
        {
          label: "已审核",
          value: 1,
        },
      ],
    },
    render: (data: ObjType) => data?.label,
  },
  {
    title: "增值状态",
    dataIndex: "increment_status",
    width: 180,
    props: {
      tableName: "m_contract",
      checkboxOptions: [
        {
          label: "未启用",
          value: -1,
        },
        {
          label: "已启用",
          value: 0,
        },
        {
          label: "禁用",
          value: 1,
        },
      ],
    },
    render: (data: ObjType) => data?.label,
  },
  {
    title: "客户单位",
    dataIndex: "customerName",
    alias: "name_cn",
    width: 300,
    props: {
      tableName: "m_customer",
      singleSearch: true,
    },
  },
  {
    title: "课题组",
    dataIndex: "groupName",
    alias: "name_cn",
    width: 200,
    props: {
      tableName: "m_group",
      singleSearch: true,
    },
  },
  {
    title: "课题组负责人",
    dataIndex: "group_director",
    width: 200,
    props: {
      tableName: "m_group",
      singleSearch: true,
    },
  },
  {
    title: "客户姓名",
    dataIndex: "contactName",
    alias: "name_cn",
    width: 120,
    props: {
      tableName: "m_contact",
      singleSearch: true,
    },
  },
  {
    title: "乙方联系人",
    dataIndex: "sale_man",
    width: 180,
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
  },
  {
    title: "增值活动类型",
    dataIndex: "increment_type",
    width: 180,
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
  },
  {
    title: "申请原因",
    dataIndex: "reason",
    width: 180,
    props: {
      tableName: "p_increment",
      singleSearch: true,
    },
  },
  {
    title: "操作人员",
    dataIndex: "operate_user_name",
    width: 120,
    props: {
      tableName: "pl_operaterecord",
      singleSearch: true,
    },
  },
  {
    title: "备注",
    dataIndex: "operate_remark",
    width: 180,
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
      showTime: true,
    },
  },
];

export const columsMap: ObjType = {
  review: {
    "-1": reviewColumns,
    0: reviewColumnsed,
  },
  changeReview: {
    "-1": changeReviewColumns,
    0: changeReviewColumnsed,
  },
  disabledReview: {
    "-1": disabledReviewColumns,
    0: disabledReviewColumnsed,
  },
};

export const fieldsMap: Record<string, string> = {
  customerName: "name_cn",
  groupName: "name_cn",
  contactName: "name_cn",
  saleMan: "sale_man",
};
