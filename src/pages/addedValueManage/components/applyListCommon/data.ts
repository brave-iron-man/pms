// 增值启用申请-待提交
export const applyColumns = [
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
    title: '审核状态',
    dataIndex: 'status',
    width: 150,
    props: {
      tableName: "p_increment",
      checkboxOptions: [
        {
          label: '待提交',
          value: -1,
        },
        {
          label: '审批中',
          value: 0,
        },
        {
          label: '审批通过',
          value: 1,
        },
        {
          label: '审批驳回',
          value: 2,
        },
      ],
    },
    render: (data: ObjType) => data?.label,
  },
  {
    title: "销售姓名",
    dataIndex: "sale_man",
    width: 180,
    props: {
      tableName: "p_increment",
      singleSearch: true,
    },
  },
  {
    title: "销售部门",
    dataIndex: "sale_dept",
    width: 150,
    props: {
      tableName: "p_increment",
      singleSearch: true,
    },
  },
  {
    title: "申请人员",
    dataIndex: "insert_username",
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
      multiSearch: true,
    },
  },
  {
    title: "合同生效日期",
    dataIndex: "effective_date",
    width: 200,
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
        {
          label: "预增值",
          value: 2,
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
    title: "增值活动类型",
    dataIndex: "increment_type",
    width: 180,
    props: {
      tableName: "m_contract",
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
      rangeSearch: true,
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

// 增值启用申请-已提交
export const applyColumnsed = [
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
    title: '审核状态',
    dataIndex: 'status',
    width: 150,
    props: {
      tableName: "p_increment",
      checkboxOptions: [
        {
          label: '待提交',
          value: -1,
        },
        {
          label: '审批中',
          value: 0,
        },
        {
          label: '审批通过',
          value: 1,
        },
        {
          label: '审批驳回',
          value: 2,
        },
      ],
    },
    render: (data: ObjType) => data?.label,
  },
  {
    title: "销售姓名",
    dataIndex: "sale_man",
    width: 180,
    props: {
      tableName: "p_increment",
      singleSearch: true,
    },
  },
  {
    title: "销售部门",
    dataIndex: "sale_dept",
    width: 150,
    props: {
      tableName: "p_increment",
      singleSearch: true,
    },
  },
  {
    title: "申请人员",
    dataIndex: "insert_username",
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
      multiSearch: true,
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
        {
          label: "预增值",
          value: 2,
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
    title: "增值活动类型",
    dataIndex: "increment_type",
    width: 180,
    props: {
      tableName: "m_contract",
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
      rangeSearch: true,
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

// 增值变更申请-待提交
export const changeApplyColumns = [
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
    title: '审核状态',
    dataIndex: 'status',
    width: 150,
    props: {
      tableName: "p_increment",
      checkboxOptions: [
        {
          label: '待提交',
          value: -1,
        },
        {
          label: '审批中',
          value: 0,
        },
        {
          label: '审批通过',
          value: 1,
        },
        {
          label: '审批驳回',
          value: 2,
        },
      ],
    },
    render: (data: ObjType) => data?.label,
  },
  {
    title: "销售姓名",
    dataIndex: "sale_man",
    width: 180,
    props: {
      tableName: "p_increment",
      singleSearch: true,
    },
  },
  {
    title: "销售部门",
    dataIndex: "sale_dept",
    width: 150,
    props: {
      tableName: "p_increment",
      singleSearch: true,
    },
  },
  {
    title: "申请人员",
    dataIndex: "insert_username",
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
      multiSearch: true,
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
        {
          label: "预增值",
          value: 2,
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
    title: "增值活动类型",
    dataIndex: "increment_type",
    width: 180,
    props: {
      tableName: "m_contract",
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
      rangeSearch: true,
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
      rangeSearch: true,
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

// 增值变更申请-已提交
export const changeApplyColumnsed = [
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
    title: '审核状态',
    dataIndex: 'status',
    width: 150,
    props: {
      tableName: "p_increment",
      checkboxOptions: [
        {
          label: '待提交',
          value: -1,
        },
        {
          label: '审批中',
          value: 0,
        },
        {
          label: '审批通过',
          value: 1,
        },
        {
          label: '审批驳回',
          value: 2,
        },
      ],
    },
    render: (data: ObjType) => data?.label,
  },
  {
    title: "销售姓名",
    dataIndex: "sale_man",
    width: 180,
    props: {
      tableName: "p_increment",
      singleSearch: true,
    },
  },
  {
    title: "销售部门",
    dataIndex: "sale_dept",
    width: 150,
    props: {
      tableName: "p_increment",
      singleSearch: true,
    },
  },
  {
    title: "申请人员",
    dataIndex: "insert_username",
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
      multiSearch: true,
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
        {
          label: "预增值",
          value: 2,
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
    title: "增值活动类型",
    dataIndex: "increment_type",
    width: 180,
    props: {
      tableName: "m_contract",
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
      rangeSearch: true,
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
      rangeSearch: true,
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

// 禁用申请-待提交
export const disabledApplyColumns = [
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
    title: '审核状态',
    dataIndex: 'status',
    width: 150,
    props: {
      tableName: "p_increment",
      checkboxOptions: [
        {
          label: '待提交',
          value: -1,
        },
        {
          label: '审批中',
          value: 0,
        },
        {
          label: '审批通过',
          value: 1,
        },
        {
          label: '审批驳回',
          value: 2,
        },
      ],
    },
    render: (data: ObjType) => data?.label,
  },
  // TODO：因没有详情，所有销售只能从合同表获取
  {
    title: "销售姓名",
    dataIndex: "sale_man",
    width: 180,
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
  },
  // TODO：因没有详情所以后端不能通过详情去获取销售部门，如果需要只能单独处理
  // {
  //   title: "销售部门",
  //   dataIndex: "sale_dept",
  //   width: 150,
  //   props: {
  //     tableName: "m_contract",
  //     singleSearch: true,
  //   },
  // },
  {
    title: "申请人员",
    dataIndex: "insert_username",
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
      multiSearch: true,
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
        {
          label: "预增值",
          value: 2,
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

// 禁用申请-已提交
export const disabledApplyColumnsed = [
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
    title: '审核状态',
    dataIndex: 'status',
    width: 150,
    props: {
      tableName: "p_increment",
      checkboxOptions: [
        {
          label: '待提交',
          value: -1,
        },
        {
          label: '审批中',
          value: 0,
        },
        {
          label: '审批通过',
          value: 1,
        },
        {
          label: '审批驳回',
          value: 2,
        },
      ],
    },
    render: (data: ObjType) => data?.label,
  },
  // TODO：因没有详情，所有销售只能从合同表获取
  {
    title: "销售姓名",
    dataIndex: "sale_man",
    width: 180,
    props: {
      tableName: "m_contract",
      singleSearch: true,
    },
  },
  // TODO：因没有详情所以后端不能通过详情去获取销售部门，如果需要只能单独处理
  // {
  //   title: "销售部门",
  //   dataIndex: "sale_dept",
  //   width: 150,
  //   props: {
  //     tableName: "m_contract",
  //     singleSearch: true,
  //   },
  // },
  {
    title: "申请人员",
    dataIndex: "insert_username",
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
      multiSearch: true,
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
        {
          label: "预增值",
          value: 2,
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
  apply: {
    "-1": applyColumns,
    0: applyColumnsed,
  },
  changeApply: {
    "-1": changeApplyColumns,
    0: changeApplyColumnsed,
  },
  disabledApply: {
    "-1": disabledApplyColumns,
    0: disabledApplyColumnsed,
  },
};
export const fieldsMap: Record<string, string> = {
  customerName: "name_cn",
  groupName: "name_cn",
  contactName: "name_cn",
};
