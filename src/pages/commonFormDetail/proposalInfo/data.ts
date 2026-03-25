import { numRe, negativeDecimalNumRe } from "@/utils/regular";
import { getNumThousandth, getAmountThousandth } from "@/utils/tools";
// 周期
export const cycleChange = (title: string) => {
  return [
    {
      required: true,
      validator: (rule: any, value: string) => {
        const v = typeof value === "undefined" ? "" : value.toString();
        if (!v) {
          return Promise.reject(`请输入${title}`);
        } else if (!numRe.test(value)) {
          return Promise.reject(`${title}只能输入整数，请重新输入`);
        }
        return Promise.resolve();
      },
    },
  ];
};

// 金额校验
export const amountValidator = (value: number, msg: string) => {
  const v =
    typeof value === "undefined" ? "" : value.toString().replace(/,/g, "");
  if (!v) {
    return Promise.reject(`请输入${msg}`);
  } else if (!negativeDecimalNumRe.test(v)) {
    return Promise.reject(`请输入正确的${msg}`);
  }
  return Promise.resolve();
};

// 金额范围
export const getNumberProps = ({
  min,
  placeholder,
  disabled = true,
}: ObjType) => {
  return {
    min,
    step: 0.01,
    disabled,
    placeholder,
    style: { width: "100%" },
    formatter: (value: number | string) => getAmountThousandth({ value }),
    parser: (value: string) => Number(value.replace(/,/g, "")),
  };
};

export const getRuleProps = ({ msg, min, disabled = true }: ObjType) => {
  return {
    rules: [
      {
        required: true,
        validator: (rule: any, value: number) => amountValidator(value, msg),
      },
    ],
    props: {
      min,
      step: 0.01,
      disabled,
      style: { width: "100%" },
      placeholder: disabled ? msg : `请输入${msg}`,
      formatter: (value: number | string) => getAmountThousandth({ value }),
      parser: (value: string) => Number(value.replace(/,/g, "")),
    },
  };
};

// 项目开题-高通量、仅测序
export const highThroughputData: ObjType[] = [
  {
    label: "开题单号",
    name: "task_code",
    component: "search",
    props: {
      readOnly: true,
      enterButton: "选择",
      placeholder: "系统自动生成",
    },
  },
  {
    label: "开题时间",
    name: "proposal_time",
    component: "time",
    rules: [
      {
        required: true,
        message: "请选择开题时间",
      },
    ],
    props: {
      showNow: true,
      showTime: true,
      allowClear: false,
      style: { width: "100%" },
      format: "YYYY-MM-DD HH:mm:ss",
      placeholder: "请选择开题时间",
    },
  },
  {
    label: "测序截止时间",
    name: "proposal_finish_time",
    component: "input",
    props: {
      disabled: true,
      placeholder: "测序截止时间",
    },
  },
  {
    label: "测序周期",
    name: "proposal_cycle",
    component: "input",
    rules: cycleChange("测序周期"),
    props: {
      addonAfter: "天",
      placeholder: "请输入测序周期",
    },
  },
  {
    label: "任务单类型",
    name: "task_type",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单类型",
      },
    ],
    props: {
      showSearch: true,
      placeholder: "请选择任务单类型",
    },
  },
  {
    label: "任务单级别",
    name: "task_level",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单级别",
      },
    ],
    props: {
      placeholder: "请选择任务单级别",
    },
  },
  {
    label: "技术支持",
    name: "support_man_id",
    component: "userAllListByDeptNo",
    valuePropName: "value",
    rules: [
      {
        required: true,
        message: "请选择技术支持",
      },
    ],
    props: {
      deptNos: [5, 8, 10, 21, 22, 23],
      placeholder: "请选择技术支持",
    },
  },
  {
    label: "节点流向",
    name: "node_flow",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择节点流向",
      },
    ],
    props: {
      showSearch: true,
      placeholder: "请选择节点流向",
    },
  },
  {
    label: "是否包lane",
    name: "is_lane",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择是否包lane",
      },
    ],
    props: {
      placeholder: "请选择是否包lane",
      options: [
        {
          label: "否",
          value: -1,
        },
        {
          label: "是",
          value: 1,
        },
      ],
    },
  },
  {
    label: "开题金额",
    name: "proposal_amount",
    component: "number",
    ...getRuleProps({
      msg: "开题金额",
      disabled: false,
    }),
  },
  {
    label: "增值金额",
    name: "increment_amount",
    component: "number",
    ...getRuleProps({
      min: 0,
      msg: "增值金额",
      disabled: false,
    }),
  },
  {
    label: "信用金额 ",
    name: "credit_amount",
    component: "number",
    props: getNumberProps({ placeholder: "信用金额" }),
  },
  {
    label: "开题总金额",
    name: "total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "开题总金额" }),
  },
  {
    label: "实际开题金额",
    name: "actual_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题金额" }),
  },
  {
    label: "实际开题总金额",
    name: "actual_total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题总金额" }),
  },
  {
    label: "入库单号",
    name: "storage_codes",
    valuePropName: "storage_codes",
    component: "storageCodes",
    span: 24,
    props: {
      disabled: true,
      placeholder: "入库单号",
    },
  },
  {
    label: "允许数据量浮动范围",
    name: "data_range",
    component: "select",
    props: {
      placeholder: "请选择数据量浮动范围",
      options: [
        {
          label: "浮动5%",
          value: 0.05,
        },
        {
          label: "浮动10%",
          value: 0.1,
        },
        {
          label: "不允许浮动",
          value: 0,
        },
      ],
    },
  },
  {
    label: "开题备注",
    name: "remark",
    component: "textarea",
    span: 24,
    props: {
      placeholder: "请输入开题备注",
    },
  },
];

// 项目开题-蛋白代谢、基因工程
export const proteinMetabolismData: ObjType[] = [
  {
    label: "开题单号",
    name: "task_code",
    component: "search",
    props: {
      readOnly: true,
      enterButton: "选择",
      placeholder: "系统自动生成",
    },
  },
  {
    label: "开题时间",
    name: "proposal_time",
    component: "time",
    rules: [
      {
        required: true,
        message: "请选择开题时间",
      },
    ],
    props: {
      showNow: true,
      showTime: true,
      allowClear: false,
      style: { width: "100%" },
      format: "YYYY-MM-DD HH:mm:ss",
      placeholder: "请选择开题时间",
    },
  },
  {
    label: "测序截止时间",
    name: "proposal_finish_time",
    component: "input",
    props: {
      disabled: true,
      placeholder: "测序截止时间",
    },
  },
  {
    label: "测序周期",
    name: "proposal_cycle",
    component: "input",
    rules: cycleChange("测序周期"),
    props: {
      addonAfter: "天",
      placeholder: "请输入测序周期",
    },
  },
  {
    label: "任务单类型",
    name: "task_type",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单类型",
      },
    ],
    props: {
      showSearch: true,
      placeholder: "请选择任务单类型",
    },
  },
  {
    label: "任务单级别",
    name: "task_level",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单级别",
      },
    ],
    props: {
      placeholder: "请选择任务单级别",
    },
  },
  {
    label: "技术支持",
    name: "support_man_id",
    component: "userAllListByDeptNo",
    valuePropName: "value",
    rules: [
      {
        required: true,
        message: "请选择技术支持",
      },
    ],
    props: {
      deptNos: [5, 8, 10, 21, 22, 23],
      placeholder: "请选择技术支持",
    },
  },
  {
    label: "节点流向",
    name: "node_flow",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择节点流向",
      },
    ],
    props: {
      showSearch: true,
      placeholder: "请选择节点流向",
    },
  },
  {
    label: "开题金额",
    name: "proposal_amount",
    component: "number",
    ...getRuleProps({
      msg: "开题金额",
      disabled: false,
    }),
  },
  {
    label: "增值金额",
    name: "increment_amount",
    component: "number",
    ...getRuleProps({
      min: 0,
      msg: "增值金额",
      disabled: false,
    }),
  },
  {
    label: "信用金额 ",
    name: "credit_amount",
    component: "number",
    props: getNumberProps({ placeholder: "入信用金额" }),
  },
  {
    label: "开题总金额",
    name: "total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "开题总金额" }),
  },
  {
    label: "实际开题金额",
    name: "actual_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题金额" }),
  },
  {
    label: "实际开题总金额",
    name: "actual_total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题总金额" }),
  },
  {
    label: "入库单号",
    name: "storage_codes",
    valuePropName: "storage_codes",
    component: "storageCodes",
    span: 24,
    props: {
      disabled: true,
      placeholder: "入库单号",
    },
  },
  {
    label: "允许数据量浮动范围",
    name: "data_range",
    component: "select",
    props: {
      placeholder: "请选择数据量浮动范围",
      options: [
        {
          label: "浮动5%",
          value: 0.05,
        },
        {
          label: "浮动10%",
          value: 0.1,
        },
        {
          label: "不允许浮动",
          value: 0,
        },
      ],
    },
  },
  {
    label: "开题备注",
    name: "remark",
    component: "textarea",
    span: 24,

    props: {
      placeholder: "请输入开题备注",
    },
  },
];

// 项目开题-仅分析
export const onlyAnalyzeData: ObjType[] = [
  {
    label: "开题单号",
    name: "task_code",
    component: "search",
    props: {
      readOnly: true,
      enterButton: "添加",
      placeholder: "系统自动生成",
    },
  },
  {
    label: "开题时间",
    name: "proposal_time",
    component: "time",
    props: {
      disabled: true,
      showNow: true,
      showTime: true,
      allowClear: false,
      style: { width: "100%" },
      format: "YYYY-MM-DD HH:mm:ss",
      placeholder: "开题时间",
    },
  },
  {
    label: "任务单类型",
    name: "task_type",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单类型",
      },
    ],
    props: {
      showSearch: true,
      placeholder: "请选择任务单类型",
    },
  },
  {
    label: "任务单级别",
    name: "task_level",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单级别",
      },
    ],
    props: {
      placeholder: "请选择任务单级别",
    },
  },
  {
    label: "技术支持",
    name: "support_man_id",
    component: "userAllListByDeptNo",
    valuePropName: "value",
    rules: [
      {
        required: true,
        message: "请选择技术支持",
      },
    ],
    props: {
      deptNos: [5, 8, 10, 21, 22, 23],
      placeholder: "请选择技术支持",
    },
  },
  {
    label: "节点流向",
    name: "node_flow",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择节点流向",
      },
    ],
    props: {
      showSearch: true,
      placeholder: "请选择节点流向",
    },
  },
  {
    label: "开题金额",
    name: "proposal_amount",
    component: "number",
    ...getRuleProps({
      msg: "开题金额",
      disabled: false,
    }),
  },
  {
    label: "增值金额",
    name: "increment_amount",
    component: "number",
    ...getRuleProps({
      min: 0,
      msg: "增值金额",
      disabled: false,
    }),
  },
  {
    label: "信用金额 ",
    name: "credit_amount",
    component: "number",
    props: getNumberProps({ placeholder: "信用金额" }),
  },
  {
    label: "开题总金额",
    name: "total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "开题总金额" }),
  },
  {
    label: "实际开题金额",
    name: "actual_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题金额" }),
  },
  {
    label: "实际开题总金额",
    name: "actual_total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题总金额" }),
  },
  {
    label: "入库单号",
    name: "storage_codes",
    valuePropName: "storage_codes",
    component: "storageCodes",
    span: 24,
    props: {
      disabled: true,
      placeholder: "入库单号",
    },
  },
  {
    label: "开题备注",
    name: "remark",
    component: "textarea",
    span: 24,
    props: {
      placeholder: "请输入开题备注",
    },
  },
];

// 项目开题-仅收费
// 开题待办-重结算
export const onlyChargedData: ObjType[] = [
  {
    label: "开题单号",
    name: "task_code",
    component: "search",
    props: {
      readOnly: true,
      enterButton: "添加",
      placeholder: "系统自动生成",
    },
  },
  {
    label: "开题时间",
    name: "proposal_time",
    component: "time",
    rules: [
      {
        required: true,
        message: "请选择开题时间",
      },
    ],
    props: {
      showNow: true,
      showTime: true,
      allowClear: false,
      style: { width: "100%" },
      format: "YYYY-MM-DD HH:mm:ss",
      placeholder: "请选择开题时间",
    },
  },
  {
    label: "截止时间",
    name: "proposal_finish_time",
    component: "input",
    props: {
      disabled: true,
      placeholder: "截止时间",
    },
  },
  {
    label: "项目周期",
    name: "proposal_cycle",
    component: "input",
    props: {
      disabled: true,
      addonAfter: "天",
      placeholder: "项目周期",
    },
  },
  {
    label: "任务单类型",
    name: "task_type",
    component: "select",
    props: {
      disabled: true,
      placeholder: "任务单类型",
    },
  },
  {
    label: "任务单级别",
    name: "task_level",
    component: "select",
    props: {
      disabled: true,
      placeholder: "任务单级别",
    },
  },
  {
    label: "仅收费类型",
    name: "charge_type",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择收费类型",
      },
    ],
    props: {
      showSearch: true,
      placeholder: "请选择仅收费类型",
    },
  },
  {
    label: "开题金额",
    name: "proposal_amount",
    component: "number",
    ...getRuleProps({
      msg: "开题金额",
      disabled: false,
    }),
  },
  {
    label: "增值金额",
    name: "increment_amount",
    component: "number",
    ...getRuleProps({
      min: 0,
      msg: "增值金额",
      disabled: false,
    }),
  },
  {
    label: "信用金额 ",
    name: "credit_amount",
    component: "number",
    props: getNumberProps({ placeholder: "信用金额" }),
  },
  {
    label: "开题总金额",
    name: "total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "开题总金额" }),
  },
  {
    label: "实际开题金额",
    name: "actual_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题金额" }),
  },
  {
    label: "实际开题总金额",
    name: "actual_total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题总金额" }),
  },
  {
    label: "关联单号",
    name: "relation_number",
    component: "input",
    props: {
      placeholder: "请输入关联单号",
    },
  },
  {
    label: "开题备注",
    name: "remark",
    component: "textarea",
    span: 24,
    props: {
      placeholder: "请输入开题备注",
    },
  },
];

// 开题待办-重生产-高通量
export const proposalAgencyHighThroughputData: ObjType[] = [
  {
    label: "开题单号",
    name: "task_code",
    component: "search",
    props: {
      disabled: true,
      placeholder: "系统自动生成",
    },
  },
  {
    label: "开题时间",
    name: "proposal_time",
    component: "time",
    rules: [
      {
        required: true,
        message: "请选择开题时间",
      },
    ],
    props: {
      showNow: true,
      showTime: true,
      allowClear: false,
      style: { width: "100%" },
      format: "YYYY-MM-DD HH:mm:ss",
      placeholder: "请选择开题时间",
    },
  },
  {
    label: "测序截止时间",
    name: "proposal_finish_time",
    component: "input",
    props: {
      disabled: true,
      placeholder: "测序截止时间",
    },
  },
  {
    label: "测序周期",
    name: "proposal_cycle",
    component: "input",
    rules: cycleChange("测序周期"),
    props: {
      addonAfter: "天",
      placeholder: "请输入测序周期",
    },
  },
  {
    label: "任务单类型",
    name: "task_type",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单类型",
      },
    ],
    props: {
      disabled: true,
      showSearch: true,
      placeholder: "任务单类型",
    },
  },
  {
    label: "任务单级别",
    name: "task_level",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单级别",
      },
    ],
    props: {
      disabled: true,
      placeholder: "任务单级别",
    },
  },
  {
    label: "技术支持",
    name: "support_man_id",
    component: "userAllListByDeptNo",
    valuePropName: "value",
    rules: [
      {
        required: true,
        message: "请选择技术支持",
      },
    ],
    props: {
      deptNos: [5, 8, 10, 21, 22, 23],
      placeholder: "请选择技术支持",
    },
  },
  {
    label: "节点流向",
    name: "node_flow",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择节点流向",
      },
    ],
    props: {
      disabled: true,
      showSearch: true,
      placeholder: "节点流向",
    },
  },
  {
    label: "是否包lane",
    name: "is_lane",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择是否包lane",
      },
    ],
    props: {
      placeholder: "请选择是否包lane",
      options: [
        {
          label: "否",
          value: -1,
        },
        {
          label: "是",
          value: 1,
        },
      ],
    },
  },
  {
    label: "开题金额",
    name: "proposal_amount",
    component: "number",
    ...getRuleProps({
      msg: "开题金额",
    }),
  },
  {
    label: "增值金额",
    name: "increment_amount",
    component: "number",
    ...getRuleProps({
      msg: "增值金额",
    }),
  },
  {
    label: "信用金额 ",
    name: "credit_amount",
    component: "number",
    props: getNumberProps({ placeholder: "信用金额" }),
  },
  {
    label: "开题总金额",
    name: "total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "开题总金额" }),
  },
  {
    label: "实际开题金额",
    name: "actual_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题金额" }),
  },
  {
    label: "实际开题总金额",
    name: "actual_total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题总金额" }),
  },
  {
    label: "入库单号",
    name: "storage_codes",
    valuePropName: "storage_codes",
    component: "storageCodes",
    span: 24,
    props: {
      disabled: true,
      placeholder: "入库单号",
    },
  },
  {
    label: "允许数据量浮动范围",
    name: "data_range",
    component: "select",
    props: {
      placeholder: "请选择数据量浮动范围",
      options: [
        {
          label: "浮动5%",
          value: 0.05,
        },
        {
          label: "浮动10%",
          value: 0.1,
        },
        {
          label: "不允许浮动",
          value: 0,
        },
      ],
    },
  },
  {
    label: "开题备注",
    name: "remark",
    component: "textarea",
    span: 24,
    props: {
      placeholder: "请输入开题备注",
    },
  },
];

// 开题待办-重生产-蛋白代谢、基因工程
export const proposalAgencyProteinMetabolismData: ObjType[] = [
  {
    label: "开题单号",
    name: "task_code",
    component: "search",
    props: {
      disabled: true,
      placeholder: "系统自动生成",
    },
  },
  {
    label: "开题时间",
    name: "proposal_time",
    component: "time",
    rules: [
      {
        required: true,
        message: "请选择开题时间",
      },
    ],
    props: {
      showNow: true,
      showTime: true,
      allowClear: false,
      style: { width: "100%" },
      format: "YYYY-MM-DD HH:mm:ss",
      placeholder: "请选择开题时间",
    },
  },
  {
    label: "测序截止时间",
    name: "proposal_finish_time",
    component: "input",
    props: {
      disabled: true,
      placeholder: "测序截止时间",
    },
  },
  {
    label: "测序周期",
    name: "proposal_cycle",
    component: "input",
    rules: cycleChange("测序周期"),
    props: {
      addonAfter: "天",
      placeholder: "请输入测序周期",
    },
  },
  {
    label: "任务单类型",
    name: "task_type",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单类型",
      },
    ],
    props: {
      disabled: true,
      showSearch: true,
      placeholder: "任务单类型",
    },
  },
  {
    label: "任务单级别",
    name: "task_level",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单级别",
      },
    ],
    props: {
      disabled: true,
      placeholder: "任务单级别",
    },
  },
  {
    label: "技术支持",
    name: "support_man_id",
    component: "userAllListByDeptNo",
    valuePropName: "value",
    rules: [
      {
        required: true,
        message: "请选择技术支持",
      },
    ],
    props: {
      deptNos: [5, 8, 10, 21, 22, 23],
      placeholder: "请选择技术支持",
    },
  },
  {
    label: "节点流向",
    name: "node_flow",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择节点流向",
      },
    ],
    props: {
      disabled: true,
      showSearch: true,
      placeholder: "节点流向",
    },
  },
  {
    label: "开题金额",
    name: "proposal_amount",
    component: "number",
    ...getRuleProps({
      msg: "开题金额",
    }),
  },
  {
    label: "增值金额",
    name: "increment_amount",
    component: "number",
    ...getRuleProps({
      msg: "增值金额",
    }),
  },
  {
    label: "信用金额 ",
    name: "credit_amount",
    component: "number",
    props: getNumberProps({ placeholder: "信用金额" }),
  },
  {
    label: "开题总金额",
    name: "total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "开题总金额" }),
  },
  {
    label: "实际开题金额",
    name: "actual_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题金额" }),
  },
  {
    label: "实际开题总金额",
    name: "actual_total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题总金额" }),
  },
  {
    label: "入库单号",
    name: "storage_codes",
    valuePropName: "storage_codes",
    component: "storageCodes",
    span: 24,
    props: {
      disabled: true,
      placeholder: "入库单号",
    },
  },
  {
    label: "开题备注",
    name: "remark",
    component: "textarea",
    span: 24,
    props: {
      placeholder: "请输入开题备注",
    },
  },
];

// 委外项目开题-全委外、委外测序、委外仅分析
export const outsourceProjectProposalData: ObjType[] = [
  {
    label: "开题单号",
    name: "task_code",
    component: "search",
    props: {
      readOnly: true,
      enterButton: "选择",
      placeholder: "系统自动生成",
    },
  },
  {
    label: "委外单号",
    name: "outsource_code",
    component: "input",
    props: {
      readOnly: true,
      placeholder: "系统自动生成",
    },
  },
  {
    label: "开题时间",
    name: "proposal_time",
    component: "time",
    rules: [
      {
        required: true,
        message: "请选择开题时间",
      },
    ],
    props: {
      showNow: true,
      showTime: true,
      allowClear: false,
      style: { width: "100%" },
      format: "YYYY-MM-DD HH:mm:ss",
      placeholder: "请选择开题时间",
    },
  },
  {
    label: "截止时间",
    name: "proposal_finish_time",
    component: "input",
    props: {
      disabled: true,
      placeholder: "择截止时间",
    },
  },
  {
    label: "项目周期",
    name: "proposal_cycle",
    component: "input",
    rules: cycleChange("项目周期"),
    props: {
      addonAfter: "天",
      placeholder: "请输入项目周期",
    },
  },
  {
    label: "任务单类型",
    name: "task_type",
    component: "select",
    props: {
      disabled: true,
      showSearch: true,
      placeholder: "任务单类型",
    },
  },
  {
    label: "任务单级别",
    name: "task_level",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单级别",
      },
    ],
    props: {
      placeholder: "请选择任务单级别",
    },
  },
  {
    label: "技术支持",
    name: "support_man_id",
    component: "userAllListByDeptNo",
    valuePropName: "value",
    rules: [
      {
        required: true,
        message: "请选择技术支持",
      },
    ],
    props: {
      deptNos: [5, 8, 10, 21, 22, 23],
      placeholder: "请选择技术支持",
    },
  },
  {
    label: "开题金额",
    name: "proposal_amount",
    component: "number",
    ...getRuleProps({
      msg: "开题金额",
      disabled: false,
    }),
  },
  {
    label: "增值金额",
    name: "increment_amount",
    component: "number",
    ...getRuleProps({
      min: 0,
      msg: "增值金额",
      disabled: false,
    }),
  },
  {
    label: "信用金额 ",
    name: "credit_amount",
    component: "number",
    props: getNumberProps({ placeholder: "信用金额" }),
  },
  {
    label: "开题总金额",
    name: "total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "开题总金额" }),
  },
  {
    label: "实际开题金额",
    name: "actual_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题金额" }),
  },
  {
    label: "实际开题总金额",
    name: "actual_total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题总金额" }),
  },
  {
    label: "入库单号",
    name: "storage_codes",
    valuePropName: "storage_codes",
    component: "storageCodes",
    span: 24,
    props: {
      disabled: true,
      placeholder: "入库单号",
    },
  },
  {
    label: "开题备注",
    name: "remark",
    component: "textarea",
    span: 24,
    props: {
      placeholder: "请输入开题备注",
    },
  },
];

// 委外数据返回和委外数据审核-全委外、委外测序、委外仅分析
export const outsourceDataReturn: ObjType[] = [
  {
    label: "开题单号",
    name: "task_code",
    component: "search",
    props: {
      disabled: true,
      placeholder: "系统自动生成",
    },
  },
  {
    label: "委外单号",
    name: "outsource_code",
    component: "input",
    props: {
      disabled: true,
      placeholder: "系统自动生成",
    },
  },
  {
    label: "开题时间",
    name: "proposal_time",
    component: "time",
    rules: [
      {
        required: true,
        message: "请选择开题时间",
      },
    ],
    props: {
      disabled: true,
      showNow: true,
      showTime: true,
      allowClear: false,
      style: { width: "100%" },
      format: "YYYY-MM-DD HH:mm:ss",
      placeholder: "开题时间",
    },
  },
  {
    label: "截止时间",
    name: "proposal_finish_time",
    component: "input",
    props: {
      disabled: true,
      placeholder: "择截止时间",
    },
  },
  {
    label: "项目周期",
    name: "proposal_cycle",
    component: "input",
    rules: cycleChange("项目周期"),
    props: {
      disabled: true,
      addonAfter: "天",
      placeholder: "项目周期",
    },
  },
  {
    label: "任务单类型",
    name: "task_type",
    component: "select",
    props: {
      disabled: true,
      showSearch: true,
      placeholder: "任务单类型",
    },
  },
  {
    label: "任务单级别",
    name: "task_level",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单级别",
      },
    ],
    props: {
      disabled: true,
      placeholder: "任务单级别",
    },
  },
  {
    label: "技术支持",
    name: "support_man_id",
    component: "userAllListByDeptNo",
    valuePropName: "value",
    rules: [
      {
        required: true,
        message: "请选择技术支持",
      },
    ],
    props: {
      disabled: true,
      deptNos: [5, 8, 10, 21, 22, 23],
      placeholder: "请选择技术支持",
    },
  },
  {
    label: "开题金额",
    name: "proposal_amount",
    component: "number",
    ...getRuleProps({
      msg: "开题金额",
    }),
  },
  {
    label: "增值金额",
    name: "increment_amount",
    component: "number",
    ...getRuleProps({
      msg: "增值金额",
    }),
  },
  {
    label: "信用金额 ",
    name: "credit_amount",
    component: "number",
    props: getNumberProps({ placeholder: "信用金额" }),
  },
  {
    label: "开题总金额",
    name: "total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "开题总金额" }),
  },
  {
    label: "实际开题金额",
    name: "actual_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题金额" }),
  },
  {
    label: "实际开题总金额",
    name: "actual_total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题总金额" }),
  },
  {
    label: "入库单号",
    name: "storage_codes",
    valuePropName: "storage_codes",
    component: "storageCodes",
    span: 24,
    props: {
      disabled: true,
      placeholder: "入库单号",
    },
  },
  {
    label: "开题备注",
    name: "remark",
    component: "textarea",
    span: 24,
    props: {
      disabled: true,
      placeholder: "开题备注",
    },
  },
];

// 分析待办-自产-高通量、仅测序
export const analysisSelfHghThroughputData: ObjType[] = [
  {
    label: "开题单号",
    name: "task_code",
    component: "input",
    props: {
      disabled: true,
      placeholder: "系统自动生成",
    },
  },
  {
    label: "开题时间",
    name: "proposal_time",
    component: "time",
    rules: [
      {
        required: true,
        message: "请选择开题时间",
      },
    ],
    props: {
      disabled: true,
      showNow: true,
      showTime: true,
      allowClear: false,
      style: { width: "100%" },
      format: "YYYY-MM-DD HH:mm:ss",
      placeholder: "开题时间",
    },
  },
  {
    label: "测序截止时间",
    name: "proposal_finish_time",
    component: "input",
    props: {
      disabled: true,
      placeholder: "测序截止时间",
    },
  },
  {
    label: "测序周期",
    name: "proposal_cycle",
    component: "input",
    rules: cycleChange("测序周期"),
    props: {
      disabled: true,
      addonAfter: "天",
      placeholder: "测序周期",
    },
  },
  {
    label: "任务单类型",
    name: "task_type",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单类型",
      },
    ],
    props: {
      disabled: true,
      showSearch: true,
      placeholder: "任务单类型",
    },
  },
  {
    label: "任务单级别",
    name: "task_level",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单级别",
      },
    ],
    props: {
      disabled: true,
      placeholder: "任务单级别",
    },
  },
  {
    label: "技术支持",
    name: "support_man_id",
    component: "userAllListByDeptNo",
    valuePropName: "value",
    rules: [
      {
        required: true,
        message: "请选择技术支持",
      },
    ],
    props: {
      disabled: true,
      deptNos: [5, 8, 10, 21, 22, 23],
      placeholder: "请选择技术支持",
    },
  },
  {
    label: "节点流向",
    name: "node_flow",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择节点流向",
      },
    ],
    props: {
      disabled: true,
      showSearch: true,
      placeholder: "节点流向",
    },
  },
  {
    label: "是否包lane",
    name: "is_lane",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择是否包lane",
      },
    ],
    props: {
      disabled: true,
      placeholder: "是否包lane",
      options: [
        {
          label: "否",
          value: -1,
        },
        {
          label: "是",
          value: 1,
        },
      ],
    },
  },
  {
    label: "开题金额",
    name: "proposal_amount",
    component: "number",
    ...getRuleProps({
      msg: "开题金额",
    }),
  },
  {
    label: "增值金额",
    name: "increment_amount",
    component: "number",
    ...getRuleProps({
      msg: "增值金额",
    }),
  },
  {
    label: "信用金额 ",
    name: "credit_amount",
    component: "number",
    props: getNumberProps({ placeholder: "信用金额" }),
  },
  {
    label: "开题总金额",
    name: "total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "开题总金额" }),
  },
  {
    label: "实际开题金额",
    name: "actual_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题金额" }),
  },
  {
    label: "实际开题总金额",
    name: "actual_total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题总金额" }),
  },
  {
    label: "入库单号",
    name: "storage_codes",
    valuePropName: "storage_codes",
    component: "storageCodes",
    span: 24,
    props: {
      disabled: true,
      placeholder: "入库单号",
    },
  },
  {
    label: "开题备注",
    name: "remark",
    component: "textarea",
    span: 24,
    props: {
      disabled: true,
      placeholder: "开题备注",
    },
  },
];

// 分析待办-自产-蛋白代谢、基因工程
export const analysisSelfProteinMetabolismData: ObjType[] = [
  {
    label: "开题单号",
    name: "task_code",
    component: "input",
    props: {
      disabled: true,
      placeholder: "系统自动生成",
    },
  },
  {
    label: "开题时间",
    name: "proposal_time",
    component: "time",
    rules: [
      {
        required: true,
        message: "请选择开题时间",
      },
    ],
    props: {
      disabled: true,
      showNow: true,
      showTime: true,
      allowClear: false,
      style: { width: "100%" },
      format: "YYYY-MM-DD HH:mm:ss",
      placeholder: "开题时间",
    },
  },
  {
    label: "测序截止时间",
    name: "proposal_finish_time",
    component: "input",
    props: {
      disabled: true,
      placeholder: "测序截止时间",
    },
  },
  {
    label: "测序周期",
    name: "proposal_cycle",
    component: "input",
    rules: cycleChange("测序周期"),
    props: {
      disabled: true,
      addonAfter: "天",
      placeholder: "测序周期",
    },
  },
  {
    label: "任务单类型",
    name: "task_type",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单类型",
      },
    ],
    props: {
      disabled: true,
      showSearch: true,
      placeholder: "任务单类型",
    },
  },
  {
    label: "任务单级别",
    name: "task_level",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单级别",
      },
    ],
    props: {
      disabled: true,
      placeholder: "任务单级别",
    },
  },
  {
    label: "技术支持",
    name: "support_man_id",
    component: "userAllListByDeptNo",
    valuePropName: "value",
    rules: [
      {
        required: true,
        message: "请选择技术支持",
      },
    ],
    props: {
      disabled: true,
      deptNos: [5, 8, 10, 21, 22, 23],
      placeholder: "请选择技术支持",
    },
  },
  {
    label: "节点流向",
    name: "node_flow",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择节点流向",
      },
    ],
    props: {
      disabled: true,
      showSearch: true,
      placeholder: "节点流向",
    },
  },
  {
    label: "开题金额",
    name: "proposal_amount",
    component: "number",
    ...getRuleProps({
      msg: "开题金额",
    }),
  },
  {
    label: "增值金额",
    name: "increment_amount",
    component: "number",
    ...getRuleProps({
      msg: "增值金额",
    }),
  },
  {
    label: "信用金额 ",
    name: "credit_amount",
    component: "number",
    props: getNumberProps({ placeholder: "信用金额" }),
  },
  {
    label: "开题总金额",
    name: "total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "开题总金额" }),
  },
  {
    label: "实际开题金额",
    name: "actual_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题金额" }),
  },
  {
    label: "实际开题总金额",
    name: "actual_total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题总金额" }),
  },
  {
    label: "入库单号",
    name: "storage_codes",
    valuePropName: "storage_codes",
    component: "storageCodes",
    span: 24,
    props: {
      disabled: true,
      placeholder: "入库单号",
    },
  },
  {
    label: "开题备注",
    name: "remark",
    component: "textarea",
    span: 24,
    props: {
      disabled: true,
      placeholder: "开题备注",
    },
  },
];

// 分析待办-自产-仅分析
export const analysisSelfOnlyAnalyzeData: ObjType[] = [
  {
    label: "开题单号",
    name: "task_code",
    component: "input",
    props: {
      disabled: true,
      placeholder: "系统自动生成",
    },
  },
  {
    label: "开题时间",
    name: "proposal_time",
    component: "time",
    props: {
      disabled: true,
      style: { width: "100%" },
      placeholder: "开题时间",
    },
  },
  {
    label: "任务单类型",
    name: "task_type",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单类型",
      },
    ],
    props: {
      disabled: true,
      showSearch: true,
      placeholder: "任务单类型",
    },
  },
  {
    label: "任务单级别",
    name: "task_level",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单级别",
      },
    ],
    props: {
      disabled: true,
      placeholder: "任务单级别",
    },
  },
  {
    label: "技术支持",
    name: "support_man_id",
    component: "userAllListByDeptNo",
    valuePropName: "value",
    rules: [
      {
        required: true,
        message: "请选择技术支持",
      },
    ],
    props: {
      disabled: true,
      deptNos: [5, 8, 10, 21, 22, 23],
      placeholder: "请选择技术支持",
    },
  },
  {
    label: "节点流向",
    name: "node_flow",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择节点流向",
      },
    ],
    props: {
      disabled: true,
      showSearch: true,
      placeholder: "节点流向",
    },
  },
  {
    label: "开题金额",
    name: "proposal_amount",
    component: "number",
    ...getRuleProps({
      msg: "开题金额",
    }),
  },
  {
    label: "增值金额",
    name: "increment_amount",
    component: "number",
    ...getRuleProps({
      msg: "增值金额",
    }),
  },
  {
    label: "信用金额 ",
    name: "credit_amount",
    component: "number",
    props: getNumberProps({ placeholder: "信用金额" }),
  },
  {
    label: "开题总金额",
    name: "total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "开题总金额" }),
  },
  {
    label: "实际开题金额",
    name: "actual_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题金额" }),
  },
  {
    label: "实际开题总金额",
    name: "actual_total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题总金额" }),
  },
  {
    label: "入库单号",
    name: "storage_codes",
    valuePropName: "storage_codes",
    component: "storageCodes",
    span: 24,
    props: {
      disabled: true,
      placeholder: "入库单号",
    },
  },
  {
    label: "开题备注",
    name: "remark",
    component: "textarea",
    span: 24,
    props: {
      disabled: true,
      placeholder: "开题备注",
    },
  },
];

// 分析待办-复制-高通量、仅测序
export const analysisCopyHighThroughputData: ObjType[] = [
  {
    label: "开题单号",
    name: "task_code",
    component: "search",
    props: {
      readOnly: true,
      enterButton: "选择",
      placeholder: "系统自动生成",
    },
  },
  {
    label: "开题时间",
    name: "proposal_time",
    component: "time",
    rules: [
      {
        required: true,
        message: "请选择开题时间",
      },
    ],
    props: {
      showNow: true,
      showTime: true,
      allowClear: false,
      style: { width: "100%" },
      format: "YYYY-MM-DD HH:mm:ss",
      placeholder: "请选择开题时间",
    },
  },
  {
    label: "测序截止时间",
    name: "proposal_finish_time",
    component: "input",
    props: {
      disabled: true,
      placeholder: "测序截止时间",
    },
  },
  {
    label: "测序周期",
    name: "proposal_cycle",
    component: "input",
    rules: cycleChange("测序周期"),
    props: {
      addonAfter: "天",
      placeholder: "请输入测序周期",
    },
  },
  {
    label: "任务单类型",
    name: "task_type",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单类型",
      },
    ],
    props: {
      showSearch: true,
      placeholder: "请选择任务单类型",
    },
  },
  {
    label: "任务单级别",
    name: "task_level",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单级别",
      },
    ],
    props: {
      placeholder: "请选择任务单级别",
    },
  },
  {
    label: "技术支持",
    name: "support_man_id",
    component: "userAllListByDeptNo",
    valuePropName: "value",
    rules: [
      {
        required: true,
        message: "请选择技术支持",
      },
    ],
    props: {
      deptNos: [5, 8, 10, 21, 22, 23],
      placeholder: "请选择技术支持",
    },
  },
  {
    label: "节点流向",
    name: "node_flow",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择节点流向",
      },
    ],
    props: {
      showSearch: true,
      placeholder: "请选择节点流向",
    },
  },
  {
    label: "是否包lane",
    name: "is_lane",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择是否包lane",
      },
    ],
    props: {
      placeholder: "请选择是否包lane",
      options: [
        {
          label: "否",
          value: -1,
        },
        {
          label: "是",
          value: 1,
        },
      ],
    },
  },
  {
    label: "开题金额",
    name: "proposal_amount",
    component: "number",
    ...getRuleProps({
      msg: "开题金额",
    }),
  },
  {
    label: "增值金额",
    name: "increment_amount",
    component: "number",
    ...getRuleProps({
      msg: "增值金额",
    }),
  },
  {
    label: "信用金额 ",
    name: "credit_amount",
    component: "number",
    props: getNumberProps({ placeholder: "信用金额" }),
  },
  {
    label: "开题总金额",
    name: "total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "开题总金额" }),
  },
  {
    label: "实际开题金额",
    name: "actual_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题金额" }),
  },
  {
    label: "实际开题总金额",
    name: "actual_total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题总金额" }),
  },
  {
    label: "入库单号",
    name: "storage_codes",
    valuePropName: "storage_codes",
    component: "storageCodes",
    span: 24,
    props: {
      disabled: true,
      placeholder: "入库单号",
    },
  },
  {
    label: "开题备注",
    name: "remark",
    component: "textarea",
    span: 24,
    props: {
      placeholder: "请输入开题备注",
    },
  },
];

// 分析待办-复制-蛋白代谢、基因工程
export const analysisCopyProteinMetabolismData: ObjType[] = [
  {
    label: "开题单号",
    name: "task_code",
    component: "search",
    props: {
      readOnly: true,
      enterButton: "选择",
      placeholder: "系统自动生成",
    },
  },
  {
    label: "开题时间",
    name: "proposal_time",
    component: "time",
    rules: [
      {
        required: true,
        message: "请选择开题时间",
      },
    ],
    props: {
      showNow: true,
      showTime: true,
      allowClear: false,
      style: { width: "100%" },
      format: "YYYY-MM-DD HH:mm:ss",
      placeholder: "请选择开题时间",
    },
  },
  {
    label: "测序截止时间",
    name: "proposal_finish_time",
    component: "input",
    props: {
      disabled: true,
      placeholder: "测序截止时间",
    },
  },
  {
    label: "测序周期",
    name: "proposal_cycle",
    component: "input",
    rules: cycleChange("测序周期"),
    props: {
      addonAfter: "天",
      placeholder: "请输入测序周期",
    },
  },
  {
    label: "任务单类型",
    name: "task_type",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单类型",
      },
    ],
    props: {
      showSearch: true,
      placeholder: "请选择任务单类型",
    },
  },
  {
    label: "任务单级别",
    name: "task_level",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单级别",
      },
    ],
    props: {
      placeholder: "请选择任务单级别",
    },
  },
  {
    label: "技术支持",
    name: "support_man_id",
    component: "userAllListByDeptNo",
    valuePropName: "value",
    rules: [
      {
        required: true,
        message: "请选择技术支持",
      },
    ],
    props: {
      deptNos: [5, 8, 10, 21, 22, 23],
      placeholder: "请选择技术支持",
    },
  },
  {
    label: "节点流向",
    name: "node_flow",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择节点流向",
      },
    ],
    props: {
      showSearch: true,
      placeholder: "请选择节点流向",
    },
  },
  {
    label: "开题金额",
    name: "proposal_amount",
    component: "number",
    ...getRuleProps({
      msg: "开题金额",
    }),
  },
  {
    label: "增值金额",
    name: "increment_amount",
    component: "number",
    ...getRuleProps({
      msg: "增值金额",
    }),
  },
  {
    label: "信用金额 ",
    name: "credit_amount",
    component: "number",
    props: getNumberProps({ placeholder: "信用金额" }),
  },
  {
    label: "开题总金额",
    name: "total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "开题总金额" }),
  },
  {
    label: "实际开题金额",
    name: "actual_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题金额" }),
  },
  {
    label: "实际开题总金额",
    name: "actual_total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题总金额" }),
  },
  {
    label: "入库单号",
    name: "storage_codes",
    valuePropName: "storage_codes",
    component: "storageCodes",
    span: 24,
    props: {
      disabled: true,
      placeholder: "入库单号",
    },
  },
  {
    label: "开题备注",
    name: "remark",
    component: "textarea",
    span: 24,
    props: {
      placeholder: "请输入开题备注",
    },
  },
];

// 分析待办-复制-仅分析
export const analysisCopyOnlyAnalyzeData: ObjType[] = [
  {
    label: "开题单号",
    name: "task_code",
    component: "search",
    props: {
      readOnly: true,
      enterButton: "选择",
      placeholder: "系统自动生成",
    },
  },
  // 为了保持一致建议改为time组件
  {
    label: "开题时间",
    name: "proposal_time",
    component: "time",
    props: {
      placeholder: "请选择开题时间",
    },
  },
  {
    label: "任务单类型",
    name: "task_type",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单类型",
      },
    ],
    props: {
      showSearch: true,
      placeholder: "请选择任务单类型",
    },
  },
  {
    label: "任务单级别",
    name: "task_level",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单级别",
      },
    ],
    props: {
      placeholder: "请选择任务单级别",
    },
  },
  {
    label: "技术支持",
    name: "support_man_id",
    component: "userAllListByDeptNo",
    valuePropName: "value",
    rules: [
      {
        required: true,
        message: "请选择技术支持",
      },
    ],
    props: {
      deptNos: [5, 8, 10, 21, 22, 23],
      placeholder: "请选择技术支持",
    },
  },
  {
    label: "节点流向",
    name: "node_flow",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择节点流向",
      },
    ],
    props: {
      showSearch: true,
      placeholder: "请选择节点流向",
    },
  },
  {
    label: "开题金额",
    name: "proposal_amount",
    component: "number",
    ...getRuleProps({
      msg: "开题金额",
    }),
  },
  {
    label: "增值金额",
    name: "increment_amount",
    component: "number",
    ...getRuleProps({
      msg: "增值金额",
    }),
  },
  {
    label: "信用金额 ",
    name: "credit_amount",
    component: "number",
    props: getNumberProps({ placeholder: "信用金额" }),
  },
  {
    label: "开题总金额",
    name: "total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "开题总金额" }),
  },
  {
    label: "实际开题金额",
    name: "actual_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题金额" }),
  },
  {
    label: "实际开题总金额",
    name: "actual_total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题总金额" }),
  },
  {
    label: "入库单号",
    name: "storage_codes",
    valuePropName: "storage_codes",
    component: "storageCodes",
    span: 24,
    props: {
      disabled: true,
      placeholder: "入库单号",
    },
  },
  {
    label: "开题备注",
    name: "remark",
    component: "textarea",
    span: 24,
    props: {
      placeholder: "请输入开题备注",
    },
  },
];

// 分析待办-委外测序/全委外、委外仅分析
export const anlysisOutsourceProposalData: ObjType[] = [
  {
    label: "开题单号",
    name: "task_code",
    component: "input",
    props: {
      disabled: true,
      placeholder: "系统自动生成",
    },
  },
  {
    label: "委外单号",
    name: "outsource_code",
    component: "input",
    props: {
      disabled: true,
      placeholder: "系统自动生成",
    },
  },
  {
    label: "开题时间",
    name: "proposal_time",
    component: "time",
    rules: [
      {
        required: true,
        message: "请选择开题时间",
      },
    ],
    props: {
      disabled: true,
      showNow: true,
      showTime: true,
      allowClear: false,
      style: { width: "100%" },
      format: "YYYY-MM-DD HH:mm:ss",
      placeholder: "开题时间",
    },
  },
  {
    label: "截止时间",
    name: "proposal_finish_time",
    component: "input",
    props: {
      disabled: true,
      placeholder: "截止时间",
    },
  },
  {
    label: "项目周期",
    name: "proposal_cycle",
    component: "input",
    rules: cycleChange("项目周期"),
    props: {
      disabled: true,
      addonAfter: "天",
      placeholder: "请输入项目周期",
    },
  },
  {
    label: "任务单类型",
    name: "task_type",
    component: "select",
    props: {
      disabled: true,
      showSearch: true,
      placeholder: "任务单类型",
    },
  },
  {
    label: "任务单级别",
    name: "task_level",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单级别",
      },
    ],
    props: {
      disabled: true,
      placeholder: "任务单级别",
    },
  },
  {
    label: "技术支持",
    name: "support_man_id",
    component: "userAllListByDeptNo",
    valuePropName: "value",
    rules: [
      {
        required: true,
        message: "请选择技术支持",
      },
    ],
    props: {
      disabled: true,
      deptNos: [5, 8, 10, 21, 22, 23],
      placeholder: "请选择技术支持",
    },
  },
  {
    label: "开题金额",
    name: "proposal_amount",
    component: "number",
    ...getRuleProps({
      msg: "开题金额",
    }),
  },
  {
    label: "增值金额",
    name: "increment_amount",
    component: "number",
    ...getRuleProps({
      msg: "增值金额",
    }),
  },
  {
    label: "信用金额 ",
    name: "credit_amount",
    component: "number",
    props: getNumberProps({ placeholder: "信用金额" }),
  },
  {
    label: "开题总金额",
    name: "total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "开题总金额" }),
  },
  {
    label: "实际开题金额",
    name: "actual_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题金额" }),
  },
  {
    label: "实际开题总金额",
    name: "actual_total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题总金额" }),
  },
  {
    label: "入库单号",
    name: "storage_codes",
    valuePropName: "storage_codes",
    component: "storageCodes",
    span: 24,
    props: {
      disabled: true,
      placeholder: "入库单号",
    },
  },
  {
    label: "开题备注",
    name: "remark",
    component: "textarea",
    span: 24,
    props: {
      disabled: true,
      placeholder: "开题备注",
    },
  },
];

// 终止订单结算-自产
export const terminateOrderSettleSelfData: ObjType[] = [
  {
    label: "开题单号",
    name: "task_code",
    component: "search",
    props: {
      readOnly: true,
      enterButton: "选择",
      placeholder: "系统自动生成",
    },
  },
  {
    label: "开题时间",
    name: "proposal_time",
    component: "time",
    rules: [
      {
        required: true,
        message: "请选择开题时间",
      },
    ],
    props: {
      showNow: true,
      showTime: true,
      allowClear: false,
      style: { width: "100%" },
      format: "YYYY-MM-DD HH:mm:ss",
      placeholder: "请选择开题时间",
    },
  },
  {
    label: "截止时间",
    name: "proposal_finish_time",
    component: "input",
    props: {
      disabled: true,
      placeholder: "截止时间",
    },
  },
  {
    label: "项目整体周期",
    name: "proposal_cycle",
    component: "input",
    props: {
      disabled: true,
      addonAfter: "天",
      placeholder: "项目整体周期",
    },
  },
  {
    label: "任务单类型",
    name: "task_type",
    component: "select",
    props: {
      disabled: true,
      placeholder: "任务单类型",
    },
  },
  {
    label: "任务单级别",
    name: "task_level",
    component: "select",
    props: {
      disabled: true,
      placeholder: "任务单级别",
    },
  },
  {
    label: "仅收费类型",
    name: "charge_type",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择收费类型",
      },
    ],
    props: {
      showSearch: true,
      placeholder: "请选择仅收费类型",
    },
  },
  {
    label: "开题金额",
    name: "proposal_amount",
    component: "number",
    ...getRuleProps({
      msg: "开题金额",
      disabled: false,
    }),
  },
  {
    label: "增值金额",
    name: "increment_amount",
    component: "number",
    ...getRuleProps({
      min: 0,
      msg: "增值金额",
      disabled: false,
    }),
  },
  {
    label: "信用金额 ",
    name: "credit_amount",
    component: "number",
    props: getNumberProps({ placeholder: "信用金额" }),
  },
  {
    label: "开题总金额",
    name: "total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "开题总金额" }),
  },
  {
    label: "实际开题金额",
    name: "actual_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题金额" }),
  },
  {
    label: "实际开题总金额",
    name: "actual_total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题总金额" }),
  },
  {
    label: "关联单号",
    name: "relation_number",
    component: "input",
    props: {
      placeholder: "请输入关联单号",
    },
  },
  {
    label: "开题备注",
    name: "remark",
    component: "textarea",
    span: 24,
    props: {
      placeholder: "请输入开题备注",
    },
  },
];

// 终止订单结算-委外
export const terminateOrderSettleOutsourceData: ObjType[] = [
  {
    label: "开题单号",
    name: "task_code",
    component: "search",
    props: {
      readOnly: true,
      enterButton: "选择",
      placeholder: "系统自动生成",
    },
  },
  {
    label: "委外单号",
    name: "outsource_code",
    component: "input",
    props: {
      placeholder: "系统自动生成",
    },
  },
  {
    label: "开题时间",
    name: "proposal_time",
    component: "time",
    rules: [
      {
        required: true,
        message: "请选择开题时间",
      },
    ],
    props: {
      showNow: true,
      showTime: true,
      allowClear: false,
      style: { width: "100%" },
      format: "YYYY-MM-DD HH:mm:ss",
      placeholder: "请选择开题时间",
    },
  },
  {
    label: "截止时间",
    name: "proposal_finish_time",
    component: "input",
    props: {
      disabled: true,
      placeholder: "截止时间",
    },
  },
  {
    label: "项目周期",
    name: "proposal_cycle",
    component: "input",
    rules: cycleChange("项目周期"),
    props: {
      disabled: true,
      addonAfter: "天",
      placeholder: "项目周期",
    },
  },
  {
    label: "任务单类型",
    name: "task_type",
    component: "select",
    props: {
      disabled: true,
      showSearch: true,
      placeholder: "任务单类型",
    },
  },
  {
    label: "任务单级别",
    name: "task_level",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单级别",
      },
    ],
    props: {
      disabled: true,
      placeholder: "任务单级别",
    },
  },
  {
    label: "仅收费类型",
    name: "charge_type",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择收费类型",
      },
    ],
    props: {
      showSearch: true,
      placeholder: "请选择仅收费类型",
    },
  },
  {
    label: "开题金额",
    name: "proposal_amount",
    component: "number",
    ...getRuleProps({
      msg: "开题金额",
      disabled: false,
    }),
  },
  {
    label: "增值金额",
    name: "increment_amount",
    component: "number",
    ...getRuleProps({
      min: 0,
      msg: "增值金额",
      disabled: false,
    }),
  },
  {
    label: "信用金额 ",
    name: "credit_amount",
    component: "number",
    props: getNumberProps({ placeholder: "信用金额" }),
  },
  {
    label: "开题总金额",
    name: "total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "开题总金额" }),
  },
  {
    label: "实际开题金额",
    name: "actual_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题金额" }),
  },
  {
    label: "实际开题总金额",
    name: "actual_total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题总金额" }),
  },
  {
    label: "入库单号",
    name: "storage_codes",
    valuePropName: "storage_codes",
    component: "storageCodes",
    span: 24,
    props: {
      disabled: true,
      placeholder: "入库单号",
    },
  },
  {
    label: "开题备注",
    name: "remark",
    component: "textarea",
    span: 24,
    props: {
      placeholder: "请输入开题备注",
    },
  },
];

// 终止开题单结算
// 项目开题（部分开题）：高通量、仅测序
// 开题待办：高通量、仅测序、重生产（高通量）
// 分析待办：自产和自产复制（高通量、仅测序）
export const terminateHighThroughputData: ObjType[] = [
  {
    label: "开题单号",
    name: "task_code",
    component: "input",
    props: {
      disabled: true,
      placeholder: "系统自动生成",
    },
  },
  {
    label: "开题时间",
    name: "proposal_time",
    component: "time",
    rules: [
      {
        required: true,
        message: "请选择开题时间",
      },
    ],
    props: {
      disabled: true,
      showNow: true,
      showTime: true,
      allowClear: false,
      style: { width: "100%" },
      format: "YYYY-MM-DD HH:mm:ss",
      placeholder: "开题时间",
    },
  },
  {
    label: "测序截止时间",
    name: "proposal_finish_time",
    component: "input",
    props: {
      disabled: true,
      placeholder: "测序截止时间",
    },
  },
  {
    label: "测序周期",
    name: "proposal_cycle",
    component: "input",
    rules: cycleChange("测序周期"),
    props: {
      disabled: true,
      addonAfter: "天",
      placeholder: "测序周期",
    },
  },
  {
    label: "任务单类型",
    name: "task_type",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单类型",
      },
    ],
    props: {
      disabled: true,
      showSearch: true,
      placeholder: "任务单类型",
    },
  },
  {
    label: "任务单级别",
    name: "task_level",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单级别",
      },
    ],
    props: {
      disabled: true,
      placeholder: "任务单级别",
    },
  },
  {
    label: "技术支持",
    name: "support_man_id",
    component: "userAllListByDeptNo",
    valuePropName: "value",
    rules: [
      {
        required: true,
        message: "请选择技术支持",
      },
    ],
    props: {
      disabled: true,
      deptNos: [5, 8, 10, 21, 22, 23],
      placeholder: "请选择技术支持",
    },
  },
  {
    label: "节点流向",
    name: "node_flow",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择节点流向",
      },
    ],
    props: {
      disabled: true,
      showSearch: true,
      placeholder: "节点流向",
    },
  },
  {
    label: "是否包lane",
    name: "is_lane",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择是否包lane",
      },
    ],
    props: {
      disabled: true,
      placeholder: "请选择是否包lane",
      options: [
        {
          label: "否",
          value: -1,
        },
        {
          label: "是",
          value: 1,
        },
      ],
    },
  },
  {
    label: "开题金额",
    name: "proposal_amount",
    component: "number",
    ...getRuleProps({
      msg: "开题金额",
      disabled: false,
    }),
  },
  {
    label: "增值金额",
    name: "increment_amount",
    component: "number",
    ...getRuleProps({
      min: 0,
      msg: "增值金额",
      disabled: false,
    }),
  },
  {
    label: "信用金额 ",
    name: "credit_amount",
    component: "number",
    props: getNumberProps({ placeholder: "信用金额" }),
  },
  {
    label: "开题总金额",
    name: "total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "开题总金额" }),
  },
  {
    label: "实际开题金额",
    name: "actual_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题金额" }),
  },
  {
    label: "实际开题总金额",
    name: "actual_total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题总金额" }),
  },
  {
    label: "入库单号",
    name: "storage_codes",
    valuePropName: "storage_codes",
    component: "storageCodes",
    span: 24,
    props: {
      disabled: true,
      placeholder: "入库单号",
    },
  },
  {
    label: "开题备注",
    name: "remark",
    component: "textarea",
    span: 24,
    props: {
      disabled: true,
      placeholder: "开题备注",
    },
  },
];

// 终止开题单结算
// 项目开题（部分开题）：蛋白代谢、基因工程
// 开题待办：蛋白代谢、基因工程、重生产（蛋白代谢、基因工程）
// 分析待办：自产和自产复制（蛋白代谢、基因工程）
export const terminateProteinMetabolismData: ObjType[] = [
  {
    label: "开题单号",
    name: "task_code",
    component: "input",
    props: {
      disabled: true,
      placeholder: "系统自动生成",
    },
  },
  {
    label: "开题时间",
    name: "proposal_time",
    component: "time",
    rules: [
      {
        required: true,
        message: "请选择开题时间",
      },
    ],
    props: {
      disabled: true,
      showNow: true,
      showTime: true,
      allowClear: false,
      style: { width: "100%" },
      format: "YYYY-MM-DD HH:mm:ss",
      placeholder: "开题时间",
    },
  },
  {
    label: "测序截止时间",
    name: "proposal_finish_time",
    component: "input",
    props: {
      disabled: true,
      placeholder: "测序截止时间",
    },
  },
  {
    label: "测序周期",
    name: "proposal_cycle",
    component: "input",
    rules: cycleChange("测序周期"),
    props: {
      disabled: true,
      addonAfter: "天",
      placeholder: "测序周期",
    },
  },
  {
    label: "任务单类型",
    name: "task_type",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单类型",
      },
    ],
    props: {
      disabled: true,
      showSearch: true,
      placeholder: "任务单类型",
    },
  },
  {
    label: "任务单级别",
    name: "task_level",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单级别",
      },
    ],
    props: {
      disabled: true,
      placeholder: "任务单级别",
    },
  },
  {
    label: "技术支持",
    name: "support_man_id",
    component: "userAllListByDeptNo",
    valuePropName: "value",
    rules: [
      {
        required: true,
        message: "请选择技术支持",
      },
    ],
    props: {
      disabled: true,
      deptNos: [5, 8, 10, 21, 22, 23],
      placeholder: "请选择技术支持",
    },
  },
  {
    label: "节点流向",
    name: "node_flow",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择节点流向",
      },
    ],
    props: {
      disabled: true,
      showSearch: true,
      placeholder: "节点流向",
    },
  },
  {
    label: "开题金额",
    name: "proposal_amount",
    component: "number",
    ...getRuleProps({
      msg: "开题金额",
      disabled: false,
    }),
  },
  {
    label: "增值金额",
    name: "increment_amount",
    component: "number",
    ...getRuleProps({
      min: 0,
      msg: "增值金额",
      disabled: false,
    }),
  },
  {
    label: "信用金额 ",
    name: "credit_amount",
    component: "number",
    props: getNumberProps({ placeholder: "信用金额" }),
  },
  {
    label: "开题总金额",
    name: "total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "开题总金额" }),
  },
  {
    label: "实际开题金额",
    name: "actual_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题金额" }),
  },
  {
    label: "实际开题总金额",
    name: "actual_total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题总金额" }),
  },
  {
    label: "入库单号",
    name: "storage_codes",
    valuePropName: "storage_codes",
    component: "storageCodes",
    span: 24,
    props: {
      disabled: true,
      placeholder: "入库单号",
    },
  },
  {
    label: "开题备注",
    name: "remark",
    component: "textarea",
    span: 24,
    props: {
      disabled: true,
      placeholder: "开题备注",
    },
  },
];

// 终止开题单结算
// 项目开题（部分开题）：仅分析
// 开题待办：仅分析
// 分析待办：自产和自产复制（仅分析）
export const terminateOnlyAnalyzeData: ObjType[] = [
  {
    label: "开题单号",
    name: "task_code",
    component: "input",
    props: {
      disabled: true,
      placeholder: "系统自动生成",
    },
  },
  // 未来保持一致建议改为time组件
  {
    label: "开题时间",
    name: "proposal_time",
    component: "time",
    props: {
      disabled: true,
      placeholder: "开题时间",
    },
  },
  {
    label: "任务单类型",
    name: "task_type",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单类型",
      },
    ],
    props: {
      disabled: true,
      showSearch: true,
      placeholder: "任务单类型",
    },
  },
  {
    label: "任务单级别",
    name: "task_level",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单级别",
      },
    ],
    props: {
      disabled: true,
      placeholder: "任务单级别",
    },
  },
  {
    label: "技术支持",
    name: "support_man_id",
    component: "userAllListByDeptNo",
    valuePropName: "value",
    rules: [
      {
        required: true,
        message: "请选择技术支持",
      },
    ],
    props: {
      disabled: true,
      deptNos: [5, 8, 10, 21, 22, 23],
      placeholder: "请选择技术支持",
    },
  },
  {
    label: "节点流向",
    name: "node_flow",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择节点流向",
      },
    ],
    props: {
      disabled: true,
      showSearch: true,
      placeholder: "节点流向",
    },
  },
  {
    label: "开题金额",
    name: "proposal_amount",
    component: "number",
    ...getRuleProps({
      msg: "开题金额",
      disabled: false,
    }),
  },
  {
    label: "增值金额",
    name: "increment_amount",
    component: "number",
    ...getRuleProps({
      min: 0,
      msg: "增值金额",
      disabled: false,
    }),
  },
  {
    label: "信用金额 ",
    name: "credit_amount",
    component: "number",
    props: getNumberProps({ placeholder: "信用金额" }),
  },
  {
    label: "开题总金额",
    name: "total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "开题总金额" }),
  },
  {
    label: "实际开题金额",
    name: "actual_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题金额" }),
  },
  {
    label: "实际开题总金额",
    name: "actual_total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题总金额" }),
  },
  {
    label: "入库单号",
    name: "storage_codes",
    valuePropName: "storage_codes",
    component: "storageCodes",
    span: 24,
    props: {
      disabled: true,
      placeholder: "入库单号",
    },
  },
  {
    label: "开题备注",
    name: "remark",
    component: "textarea",
    span: 24,
    props: {
      disabled: true,
      placeholder: "开题备注",
    },
  },
];

// 终止开题单结算
// 开题待办：重结算
export const terminateOnlyChargedData: ObjType[] = [
  {
    label: "开题单号",
    name: "task_code",
    component: "input",
    props: {
      disabled: true,
      placeholder: "系统自动生成",
    },
  },
  {
    label: "开题时间",
    name: "proposal_time",
    component: "time",
    rules: [
      {
        required: true,
        message: "请选择开题时间",
      },
    ],
    props: {
      disabled: true,
      showNow: true,
      showTime: true,
      allowClear: false,
      style: { width: "100%" },
      format: "YYYY-MM-DD HH:mm:ss",
      placeholder: "请选择开题时间",
    },
  },
  {
    label: "截止时间",
    name: "proposal_finish_time",
    component: "input",
    props: {
      disabled: true,
      placeholder: "截止时间",
    },
  },
  {
    label: "项目周期",
    name: "proposal_cycle",
    component: "input",
    props: {
      disabled: true,
      addonAfter: "天",
      placeholder: "项目周期",
    },
  },
  {
    label: "任务单类型",
    name: "task_type",
    component: "select",
    props: {
      disabled: true,
      placeholder: "任务单类型",
    },
  },
  {
    label: "任务单级别",
    name: "task_level",
    component: "select",
    props: {
      disabled: true,
      placeholder: "任务单级别",
    },
  },
  {
    label: "仅收费类型",
    name: "charge_type",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择仅收费类型",
      },
    ],
    props: {
      disabled: true,
      showSearch: true,
      placeholder: "仅收费类型",
    },
  },
  {
    label: "开题金额",
    name: "proposal_amount",
    component: "number",
    ...getRuleProps({
      msg: "开题金额",
      disabled: false,
    }),
  },
  {
    label: "增值金额",
    name: "increment_amount",
    component: "number",
    ...getRuleProps({
      min: 0,
      msg: "增值金额",
      disabled: false,
    }),
  },
  {
    label: "信用金额 ",
    name: "credit_amount",
    component: "number",
    props: getNumberProps({ placeholder: "信用金额" }),
  },
  {
    label: "开题总金额",
    name: "total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "开题总金额" }),
  },
  {
    label: "实际开题金额",
    name: "actual_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题金额" }),
  },
  {
    label: "实际开题总金额",
    name: "actual_total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题总金额" }),
  },
  {
    label: "关联单号",
    name: "relation_number",
    component: "input",
    props: {
      disabled: true,
      placeholder: "关联单号",
    },
  },
  {
    label: "开题备注",
    name: "remark",
    component: "textarea",
    span: 24,
    props: {
      disabled: true,
      placeholder: "开题备注",
    },
  },
];

// 终止开题单结算
// 委外项目开题（部分开题）和委外数据返回：委外测序/全委外、委外仅分析
export const terminateOutsourceProposalData: ObjType[] = [
  {
    label: "开题单号",
    name: "task_code",
    component: "input",
    props: {
      disabled: true,
      placeholder: "系统自动生成",
    },
  },
  {
    label: "委外单号",
    name: "outsource_code",
    component: "input",
    props: {
      disabled: true,
      placeholder: "系统自动生成",
    },
  },
  {
    label: "开题时间",
    name: "proposal_time",
    component: "time",
    rules: [
      {
        required: true,
        message: "请选择开题时间",
      },
    ],
    props: {
      disabled: true,
      showNow: true,
      showTime: true,
      allowClear: false,
      style: { width: "100%" },
      format: "YYYY-MM-DD HH:mm:ss",
      placeholder: "开题时间",
    },
  },
  {
    label: "截止时间",
    name: "proposal_finish_time",
    component: "input",
    props: {
      disabled: true,
      placeholder: "截止时间",
    },
  },
  {
    label: "项目周期",
    name: "proposal_cycle",
    component: "input",
    rules: cycleChange("项目周期"),
    props: {
      disabled: true,
      addonAfter: "天",
      placeholder: "项目周期",
    },
  },
  {
    label: "任务单类型",
    name: "task_type",
    component: "select",
    props: {
      disabled: true,
      showSearch: true,
      placeholder: "任务单类型",
    },
  },
  {
    label: "任务单级别",
    name: "task_level",
    component: "select",
    rules: [
      {
        required: true,
        message: "请选择任务单级别",
      },
    ],
    props: {
      disabled: true,
      placeholder: "任务单级别",
    },
  },
  {
    label: "技术支持",
    name: "support_man_id",
    component: "userAllListByDeptNo",
    valuePropName: "value",
    rules: [
      {
        required: true,
        message: "请选择技术支持",
      },
    ],
    props: {
      disabled: true,
      deptNos: [5, 8, 10, 21, 22, 23],
      placeholder: "请选择技术支持",
    },
  },
  {
    label: "开题金额",
    name: "proposal_amount",
    component: "number",

    ...getRuleProps({
      msg: "开题金额",
      disabled: false,
    }),
  },
  {
    label: "增值金额",
    name: "increment_amount",
    component: "number",

    ...getRuleProps({
      min: 0,
      msg: "增值金额",
      disabled: false,
    }),
  },
  {
    label: "信用金额 ",
    name: "credit_amount",
    component: "number",
    props: getNumberProps({ placeholder: "信用金额" }),
  },
  {
    label: "开题总金额",
    name: "total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "开题总金额" }),
  },
  {
    label: "实际开题金额",
    name: "actual_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题金额" }),
  },
  {
    label: "实际开题总金额",
    name: "actual_total_proposal_amount",
    component: "number",
    props: getNumberProps({ placeholder: "实际开题总金额" }),
  },
  {
    label: "入库单号",
    name: "storage_codes",
    valuePropName: "storage_codes",
    component: "storageCodes",
    span: 24,
    props: {
      disabled: true,
      placeholder: "入库单号",
    },
  },
  {
    label: "开题备注",
    name: "remark",
    component: "textarea",
    span: 24,
    props: {
      disabled: true,
      placeholder: "开题备注",
    },
  },
];

export const getProposalData = ({
  webOperateType,
  proposalType,
  isRedo,
  outsourceType,
  analyzeTodoType,
  isOutsource,
}: ObjType) => {
  if ((!webOperateType && webOperateType !== 0) || !proposalType) return [];
  if (webOperateType === 0) {
    // 项目开题
    const obj: ObjType = {
      1: proteinMetabolismData,
      6: proteinMetabolismData,
      2: highThroughputData,
      5: highThroughputData,
      4: onlyAnalyzeData,
      7: onlyChargedData,
    };
    return obj[proposalType] || [];
  } else if (webOperateType === 1) {
    // 开题待办
    if (isRedo) {
      const obj: ObjType = {
        1: proposalAgencyProteinMetabolismData,
        6: proposalAgencyProteinMetabolismData,
        2: proposalAgencyHighThroughputData,
        7: onlyChargedData,
      };
      return obj[proposalType] || [];
    } else {
      const obj: ObjType = {
        1: proteinMetabolismData,
        6: proteinMetabolismData,
        2: highThroughputData,
        5: highThroughputData,
        4: onlyAnalyzeData,
        7: onlyChargedData,
      };
      return obj[proposalType] || [];
    }
  } else if (webOperateType === 2) {
    // 委外项目开题、委外数据返回、委外数据审核
    return outsourceType === 1
      ? outsourceProjectProposalData
      : outsourceDataReturn;
  } else if (webOperateType === 3) {
    // 分析待办
    if (analyzeTodoType === 2) {
      const obj: ObjType = {
        2: analysisCopyHighThroughputData,
        5: analysisCopyHighThroughputData,
        1: analysisCopyProteinMetabolismData,
        6: analysisCopyProteinMetabolismData,
        4: analysisCopyOnlyAnalyzeData,
      };
      console.log(obj[proposalType]);
      return obj[proposalType] || [];
    } else if (analyzeTodoType === 3) {
      console.log(anlysisOutsourceProposalData);
      return anlysisOutsourceProposalData;
    } else {
      const obj: ObjType = {
        1: analysisSelfProteinMetabolismData,
        6: analysisSelfProteinMetabolismData,
        2: analysisSelfHghThroughputData,
        5: analysisSelfHghThroughputData,
        4: analysisSelfOnlyAnalyzeData,
      };
      console.log(obj[proposalType]);
      return obj[proposalType] || [];
    }
  } else if (webOperateType === 4) {
    // 终止订单
    return isOutsource
      ? terminateOrderSettleOutsourceData
      : terminateOrderSettleSelfData;
  } else if (webOperateType === 5) {
    // 终止开题单
    if ([11, 12, 13].includes(proposalType)) {
      return terminateOutsourceProposalData;
    } else {
      const obj: ObjType = {
        1: terminateProteinMetabolismData,
        6: terminateProteinMetabolismData,
        2: terminateHighThroughputData,
        5: terminateHighThroughputData,
        4: terminateOnlyAnalyzeData,
        7: terminateOnlyChargedData,
      };
      return obj[proposalType] || [];
    }
  }
  return [];
};

// 获取重生产类型
export const getReProductType = (proposalType: number) => {
  if (proposalType === 2) {
    return [
      {
        label: "重提重测",
        value: 1,
      },
      {
        label: "重扩重测",
        value: 2,
      },
      {
        label: "重建库重测",
        value: 3,
      },
      {
        label: "只补测",
        value: 4,
      },
    ];
  } else if (proposalType === 1) {
    return [
      {
        label: "重质谱上机搜库",
        value: 5,
      },
      {
        label: "重新搜库",
        value: 6,
      },
      {
        label: "重上机",
        value: 7,
      },
    ];
  }
  return [
    {
      label: "重提重测",
      value: 1,
    },
    {
      label: "重扩重测",
      value: 2,
    },
    {
      label: "重建库重测",
      value: 3,
    },
    {
      label: "只补测",
      value: 4,
    },
    {
      label: "重定量",
      value: 8,
    },
    {
      label: "重提",
      value: 9,
    },
  ];
};

// 任务单内类型
export const getTaskType = ({
  webOperateType,
  proposalType,
  analyzeTodoType,
  isOutsource,
}: ObjType) => {
  const outsourceProposalTypes = [11, 12, 13];
  if (
    webOperateType === 0 ||
    webOperateType === 1 ||
    (webOperateType === 3 && analyzeTodoType !== 3) ||
    (webOperateType === 4 && !isOutsource) ||
    (webOperateType === 5 && !outsourceProposalTypes.includes(proposalType))
  ) {
    return "proposal_task_type";
  } else {
    return "proposal_outsource_task_type";
  }
};
