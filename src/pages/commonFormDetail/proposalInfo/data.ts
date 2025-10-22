import { numRe, negativeDecimalNumRe, decimalNumRe } from '@/utils/regular';
import { getNumThousandth, getAmountThousandth } from "@/utils/tools";
const cycleChange = (title: string) => {
    return [
        {
            required: true,
            validator: (rule: any, value: string) => {
                if (!value) {
                    return Promise.reject(`请输入${title}`);
                } else if (!numRe.test(value)) {
                    return Promise.reject(`${title}只能输入整数，请重新输入`);
                }
                return Promise.resolve();
            }
        }
    ]
};

const amountValidator = (value: number, msg: string) => {
    if (!value && value !== 0) {
        return Promise.reject(`请输入${msg}`);
    } else if (!negativeDecimalNumRe.test(value.toString())) {
        return Promise.reject(`请输入正确的${msg}`);
    }
    return Promise.resolve();
};

const getNumberProps = (placeholder: string, disabled = true) => {
    return {
        // min: 0,
        step: 0.01,
        disabled,
        placeholder,
        style: { width: '100%' },
        formatter: (value: string | number) => getAmountThousandth({ value }),
        parser: (value: string) => Number(value.replace(/,/g, ''))
    }
}


const nodeFlow = [
    {
        label: '靶向',
        value: 1,
    },
    {
        label: '非靶向',
        value: 2,
    },
    {
        label: '蛋白',
        value: 3,
    },
    {
        label: '仅上机',
        value: 4,
    },
    {
        label: '仅收费',
        value: 5,
    },
    {
        label: '委外',
        value: 7,
    },
    {
        label: '基因组建库',
        value: 8,
    },
    {
        label: '基因组分析',
        value: 9,
    },
    {
        label: '基因工程实验室',
        value: 10,
    },
    {
        label: '基因工程分析',
        value: 11,
    },
    {
        label: '转录组建库',
        value: 12,
    },
    {
        label: '转录组分析',
        value: 13,
    },
    {
        label: '三代建库',
        value: 14,
    },
    {
        label: '微生物建库',
        value: 16,
    },
    {
        label: '微生物分析',
        value: 18,
    },
    {
        label: '微生物组分析',
        value: 19,
    },
    {
        label: '单细胞分析',
        value: 20,
    },
];

// 项目开题-高通量
export const highThroughputData: ObjType[] = [
    {
        label: '开题单号',
        name: 'task_code',
        component: 'search',
        isSubmit: true,
        props: {
            readOnly: true,
            enterButton: '选择',
            placeholder: '提交后系统自动生成'
        }
    },
    {
        label: '开题时间',
        name: 'proposal_time',
        component: 'time',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请选择开题时间',
            }
        ],
        props: {
            showNow: true,
            showTime: true,
            allowClear: false,
            style: { width: '100%' },
            format: 'YYYY-MM-DD HH:mm:ss',
            placeholder: '请选择开题时间'
        }
    },
    {
        label: '测序截止时间',
        name: 'proposal_finish_time',
        component: 'input',
        isSubmit: true,
        props: {
            disabled: true,
            placeholder: '请选择测序截止时间'
        }
    },
    {
        label: '测序周期',
        name: 'task_cycle',
        component: 'input',
        rules: cycleChange('测序周期'),
        props: {
            addonAfter: '天',
            placeholder: '请输入测序周期'
        }
    },
    {
        label: '任务单类型',
        name: 'task_type',
        component: 'select',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请选择任务单类型',
            }
        ],
        props: {
            showSearch: true,
            placeholder: '请选择任务单类型',
        }
    },
    {
        label: '任务单级别',
        name: 'task_level',
        component: 'select',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请选择任务单级别',
            }
        ],
        props: {
            placeholder: '请选择任务单级别',
        }
    },
    {
        // TODO：目前没有人员架构接口
        label: ' 技术支持',
        name: 'support_man_id',
        component: 'userAllListByName',
        valuePropName: 'value',
        // component: 'select',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请输入技术支持'
                // message: '请选择技术支持'
            }
        ],
        props: {
            // showSearch: true,
            placeholder: '请输入技术支持',
            // placeholder: '请选择技术支持',
        }
    },
    {
        label: '节点流向',
        name: 'node_flow',
        component: 'select',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请选择节点流向'
            }
        ],
        props: {
            showSearch: true,
            placeholder: '请选择节点流向',
            options: nodeFlow,
        }
    },
    {
        label: '开题金额',
        name: 'proposal_amount',
        component: 'number',
        isSubmit: true,
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '开题金额')
            }
        ],
        props: getNumberProps('请输入开题金额', false)
    },
    {
        label: '增值金额',
        name: 'increment_amount',
        component: 'number',
        isSubmit: true,
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '增值金额')
            }
        ],
        props: {
            min: 0,
            ...getNumberProps('请输入增值金额', false),
        },
    },
    {
        label: '信用金额 ',
        name: 'credit_amount',
        component: 'number',
        props: getNumberProps('请输入信用金额')
    },
    {
        label: '开题总金额',
        name: 'total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入开题总金额')
    },
    {
        label: '实际开题金额',
        name: 'actual_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题金额')
    },
    {
        label: '实际开题总金额',
        name: 'actual_total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题总金额')
    },
    {
        label: '入库单号',
        name: 'storage_codes',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '请输入入库单号'
        }
    },
    {
        label: '开题备注',
        name: 'remark',
        component: 'textarea',
        span: 23,
        isSubmit: true,
        props: {
            placeholder: '请输入开题备注'
        }
    },
];

// 项目开题-仅分析
export const onlyAnalyzeData: ObjType[] = [
    {
        label: '开题单号',
        name: 'task_code',
        component: 'search',
        isSubmit: true,
        props: {
            readOnly: true,
            enterButton: '添加',
            placeholder: '提交后系统自动生成'
        }
    },
    {
        label: '开题时间',
        name: 'proposal_time',
        component: 'time',
        isSubmit: true,
        props: {
            disabled: true,
            showNow: true,
            showTime: true,
            allowClear: false,
            style: { width: '100%' },
            format: 'YYYY-MM-DD HH:mm:ss',
            placeholder: '请选择开题时间'
        }
    },
    {
        label: '任务单类型',
        name: 'task_type',
        component: 'select',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请选择任务单类型',
            }
        ],
        props: {
            showSearch: true,
            placeholder: '请选择任务单类型',
        }
    },
    {
        label: '任务单级别',
        name: 'task_level',
        component: 'select',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请选择任务单级别',
            }
        ],
        props: {
            placeholder: '请选择任务单级别',
        }
    },
    {
        // TODO：目前没有人员架构接口
        label: ' 技术支持',
        name: 'support_man',
        component: 'input',
        // component: 'select',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请输入技术支持'
                // message: '请选择技术支持'
            }
        ],
        props: {
            // showSearch: true,
            placeholder: '请输入技术支持',
            // placeholder: '请选择技术支持',
        }
    },
    {
        label: '节点流向',
        name: 'node_flow',
        component: 'select',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请选择节点流向'
            }
        ],
        props: {
            showSearch: true,
            placeholder: '请选择节点流向',
            options: nodeFlow,
        }
    },
    {
        label: '开题金额',
        name: 'proposal_amount',
        component: 'number',
        isSubmit: true,
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '开题金额')
            }
        ],
        props: getNumberProps('请输入开题金额', false)
    },
    {
        label: '增值金额',
        name: 'increment_amount',
        component: 'number',
        isSubmit: true,
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '增值金额')
            }
        ],
        props: {
            min: 0,
            ...getNumberProps('请输入增值金额', false),
        },
    },
    {
        label: '信用金额 ',
        name: 'credit_amount',
        component: 'number',
        props: getNumberProps('请输入信用金额')
    },
    {
        label: '开题总金额',
        name: 'total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入开题总金额')
    },
    {
        label: '实际开题金额',
        name: 'actual_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题金额')
    },
    {
        label: '实际开题总金额',
        name: 'actual_total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题总金额')
    },
    {
        label: '入库单号',
        name: 'storage_codes',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '请输入入库单号'
        }
    },
    {
        label: '开题备注',
        name: 'remark',
        component: 'textarea',
        span: 23,
        isSubmit: true,
        props: {
            placeholder: '请输入开题备注'
        }
    },
];

// 项目开题-仅收费
export const onlyChargedData: ObjType[] = [
    {
        label: '开题单号',
        name: 'task_code',
        component: 'search',
        isSubmit: true,
        props: {
            readOnly: true,
            enterButton: '添加',
            placeholder: '提交后系统自动生成'
        }
    },
    {
        label: '开题时间',
        name: 'proposal_time',
        component: 'time',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请选择开题时间',
            }
        ],
        props: {
            showNow: true,
            showTime: true,
            allowClear: false,
            style: { width: '100%' },
            format: 'YYYY-MM-DD HH:mm:ss',
            placeholder: '请选择开题时间'
        }
    },
    {
        label: '截止时间',
        name: 'proposal_finish_time',
        component: 'input',
        isSubmit: true,
        props: {
            disabled: true,
            placeholder: '请选择截止时间'
        }
    },
    {
        label: '项目周期',
        name: 'project_cycle',
        component: 'input',
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '请输入项目周期'
        }
    },
    {
        label: '任务单类型',
        name: 'task_type',
        component: 'select',
        isSubmit: true,
        props: {
            disabled: true,
            placeholder: '请输入任务单类型',

        }
    },
    {
        label: '任务单级别',
        name: 'task_level',
        component: 'select',
        isSubmit: true,
        props: {
            disabled: true,
            placeholder: '请输入任务单级别',
        }
    },
    {
        // TODO：目前没有人员架构接口
        label: ' 技术支持',
        name: 'support_man',
        component: 'input',
        // component: 'select',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请输入技术支持'
                // message: '请选择技术支持'
            }
        ],
        props: {
            // showSearch: true,
            placeholder: '请输入技术支持',
            // placeholder: '请选择技术支持',
        }
    },
    {
        label: '仅收费类型',
        name: 'charge_type',
        component: 'select',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请选择收费类型'
            }
        ],
        props: {
            showSearch: true,
            placeholder: '请选择仅收费类型',
        }
    },
    {
        label: '开题金额',
        name: 'proposal_amount',
        component: 'number',
        isSubmit: true,
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '开题金额')
            }
        ],
        props: getNumberProps('请输入开题金额', false)
    },
    {
        label: '增值金额',
        name: 'increment_amount',
        component: 'number',
        isSubmit: true,
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '增值金额')
            }
        ],
        props: {
            min: 0,
            ...getNumberProps('请输入增值金额', false),
        },
    },
    {
        label: '信用金额 ',
        name: 'credit_amount',
        component: 'number',
        props: getNumberProps('请输入信用金额')
    },
    {
        label: '开题总金额',
        name: 'total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入开题总金额')
    },
    {
        label: '实际开题金额',
        name: 'actual_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题金额')
    },
    {
        label: '实际开题总金额',
        name: 'actual_total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题总金额')
    },
    {
        label: '关联单号',
        name: 'relation_number',
        component: 'input',
        props: {
            placeholder: '请输入关联单号'
        }
    },
    {
        label: '开题备注',
        name: 'remark',
        component: 'textarea',
        span: 23,
        isSubmit: true,
        props: {
            placeholder: '请输入开题备注'
        }
    },
];

// 开题待办-重结算
export const resettlementData: ObjType[] = [
    {
        label: '开题单号',
        name: 'task_code',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '提交后系统自动生成'
        }
    },
    {
        label: '开题时间',
        name: 'proposal_time',
        component: 'time',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请选择开题时间',
            }
        ],
        props: {
            showNow: true,
            showTime: true,
            allowClear: false,
            style: { width: '100%' },
            format: 'YYYY-MM-DD HH:mm:ss',
            placeholder: '请选择开题时间'
        }
    },
    {
        label: '截止时间',
        name: 'proposal_finish_time',
        component: 'input',
        isSubmit: true,
        props: {
            disabled: true,
            placeholder: '请选择截止时间'
        }
    },
    {
        label: '项目周期',
        name: 'project_cycle',
        component: 'input',
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '请输入项目周期'
        }
    },
    {
        label: '任务单类型',
        name: 'task_type',
        component: 'select',
        props: {
            disabled: true,
            placeholder: '请输入任务单类型',

        }
    },
    {
        label: '任务单级别',
        name: 'task_level',
        component: 'select',
        props: {
            disabled: true,
            placeholder: '请输入任务单级别',
        }
    },
    {
        label: ' 技术支持',
        name: 'support_man',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '请输入技术支持',
        }
    },
    {
        label: '仅收费类型',
        name: 'charge_type',
        component: 'select',
        rules: [
            {
                required: true,
                message: '请选择收费类型'
            }
        ],
        props: {
            showSearch: true,
            placeholder: '请选择仅收费类型',
        }
    },
    {
        label: '开题金额',
        name: 'proposal_amount',
        component: 'number',
        props: getNumberProps('请输入开题金额', false)
    },
    {
        label: '增值金额',
        name: 'increment_amount',
        component: 'number',
        props: {
            min: 0,
            ...getNumberProps('请输入增值金额', false),
        },
    },
    {
        label: '信用金额 ',
        name: 'credit_amount',
        component: 'number',
        props: getNumberProps('请输入信用金额')
    },
    {
        label: '开题总金额',
        name: 'total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入开题总金额')
    },
    {
        label: '实际开题金额',
        name: 'actual_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题金额')
    },
    {
        label: '实际开题总金额',
        name: 'actual_total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题总金额')
    },
    {
        label: '关联单号',
        name: 'relation_number',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '请输入关联单号'
        }
    },
    {
        label: '开题备注',
        name: 'remark',
        component: 'textarea',
        span: 23,
        isSubmit: true,
        props: {
            placeholder: '请输入开题备注'
        }
    },
];

// 开题待办-重结算-高通量、蛋白代谢、基因工程
export const proposalAgencyHighThroughputData: ObjType[] = [
    {
        label: '开题单号',
        name: 'task_code',
        component: 'search',
        props: {
            disabled: true,
            placeholder: '提交后系统自动生成'
        }
    },
    {
        label: '开题时间',
        name: 'proposal_time',
        component: 'time',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请选择开题时间',
            }
        ],
        props: {
            showNow: true,
            showTime: true,
            allowClear: false,
            style: { width: '100%' },
            format: 'YYYY-MM-DD HH:mm:ss',
            placeholder: '请选择开题时间'
        }
    },
    {
        label: '测序截止时间',
        name: 'proposal_finish_time',
        component: 'input',
        isSubmit: true,
        props: {
            disabled: true,
            placeholder: '请选择测序截止时间'
        }
    },
    {
        label: '测序周期',
        name: 'task_cycle',
        component: 'input',
        rules: cycleChange('测序周期'),
        props: {
            addonAfter: '天',
            placeholder: '请输入测序周期'
        }
    },
    {
        label: '任务单类型',
        name: 'task_type',
        component: 'select',
        rules: [
            {
                required: true,
                message: '请选择任务单类型',
            }
        ],
        props: {
            disabled: true,
            showSearch: true,
            placeholder: '请选择任务单类型',
        }
    },
    {
        label: '任务单级别',
        name: 'task_level',
        component: 'select',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请选择任务单级别',
            }
        ],
        props: {
            disabled: true,
            placeholder: '请选择任务单级别',
        }
    },
    {
        // TODO：目前没有人员架构接口
        label: ' 技术支持',
        name: 'support_man',
        component: 'input',
        // component: 'select',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请输入技术支持'
                // message: '请选择技术支持'
            }
        ],
        props: {
            disabled: true,
            // showSearch: true,
            placeholder: '请输入技术支持',
            // placeholder: '请选择技术支持',
        }
    },
    {
        label: '节点流向',
        name: 'node_flow',
        component: 'select',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请选择节点流向'
            }
        ],
        props: {
            disabled: true,
            showSearch: true,
            placeholder: '请选择节点流向',
            options: nodeFlow,
        }
    },
    {
        label: '开题金额',
        name: 'proposal_amount',
        component: 'number',
        isSubmit: true,
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '开题金额')
            }
        ],
        props: getNumberProps('请输入开题金额')
    },
    {
        label: '增值金额',
        name: 'increment_amount',
        component: 'number',
        isSubmit: true,
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '增值金额')
            }
        ],
        props: getNumberProps('请输入增值金额')
    },
    {
        label: '信用金额 ',
        name: 'credit_amount',
        component: 'number',
        props: getNumberProps('请输入信用金额')
    },
    {
        label: '开题总金额',
        name: 'total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入开题总金额')
    },
    {
        label: '实际开题金额',
        name: 'actual_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题金额')
    },
    {
        label: '实际开题总金额',
        name: 'actual_total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题总金额')
    },
    {
        label: '入库单号',
        name: 'storage_codes',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '请输入入库单号'
        }
    },
    {
        label: '开题备注',
        name: 'remark',
        component: 'textarea',
        span: 23,
        isSubmit: true,
        props: {
            placeholder: '请输入开题备注'
        }
    },
];

// 委外项目开题-委外测序/全委外、委外仅分析
export const outsourceProjectProposalData: ObjType[] = [
    {
        label: '开题单号',
        name: 'task_code',
        component: 'search',
        isSubmit: true,
        props: {
            readOnly: true,
            enterButton: '选择',
            placeholder: '提交后系统自动生成'
        }
    },
    {
        label: '委外单号',
        name: 'outsource_code',
        component: 'input',
        isSubmit: true,
        props: {
            readOnly: true,
            placeholder: '提交后系统自动生成'
        }
    },
    {
        label: '开题时间',
        name: 'proposal_time',
        component: 'time',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请选择开题时间',
            }
        ],
        props: {
            showNow: true,
            showTime: true,
            allowClear: false,
            style: { width: '100%' },
            format: 'YYYY-MM-DD HH:mm:ss',
            placeholder: '请选择开题时间'
        }
    },
    {
        label: '截止时间',
        name: 'proposal_finish_time',
        component: 'input',
        isSubmit: true,
        props: {
            disabled: true,
            placeholder: '请选择截止时间'
        }
    },
    {
        label: '项目周期',
        name: 'task_cycle',
        component: 'input',
        rules: cycleChange('项目周期'),
        props: {
            addonAfter: '天',
            placeholder: '请输入项目周期'
        }
    },
    {
        label: '任务单类型',
        name: 'task_type',
        component: 'select',
        isSubmit: true,
        // rules: [
        //     {
        //         required: true,
        //         message: '请选择任务单类型',
        //     }
        // ],
        props: {
            disabled: true,
            showSearch: true,
            placeholder: '请选择任务单类型',
        }
    },
    {
        label: '任务单级别',
        name: 'task_level',
        component: 'select',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请选择任务单级别',
            }
        ],
        props: {
            placeholder: '请选择任务单级别',
        }
    },
    {
        // TODO：目前没有人员架构接口
        label: ' 技术支持',
        name: 'support_man',
        component: 'input',
        // component: 'select',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请输入技术支持'
                // message: '请选择技术支持'
            }
        ],
        props: {
            // showSearch: true,
            placeholder: '请输入技术支持',
            // placeholder: '请选择技术支持',
        }
    },
    {
        label: '开题金额',
        name: 'proposal_amount',
        component: 'number',
        isSubmit: true,
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '开题金额')
            }
        ],
        props: getNumberProps('请输入开题金额', false)
    },
    {
        label: '增值金额',
        name: 'increment_amount',
        component: 'number',
        isSubmit: true,
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '增值金额')
            }
        ],
        props: {
            min: 0,
            ...getNumberProps('请输入增值金额', false),
        },
    },
    {
        label: '信用金额 ',
        name: 'credit_amount',
        component: 'number',
        props: getNumberProps('请输入信用金额')
    },
    {
        label: '开题总金额',
        name: 'total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入开题总金额')
    },
    {
        label: '实际开题金额',
        name: 'actual_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题金额')
    },
    {
        label: '实际开题总金额',
        name: 'actual_total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题总金额')
    },
    {
        label: '入库单号',
        name: 'storage_codes',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '请输入入库单号'
        }
    },
    {
        label: '开题备注',
        name: 'remark',
        component: 'textarea',
        isSubmit: true,
        span: 23,
        props: {
            placeholder: '请输入开题备注'
        }
    },
];

// 委外数据返回和委外数据审核-委外测序/全委外、委外仅分析
export const outsourceDataReturn: ObjType[] = [
    {
        label: '开题单号',
        name: 'task_code',
        component: 'search',
        props: {
            disabled: true,
            placeholder: '提交后系统自动生成'
        }
    },
    {
        label: '委外单号',
        name: 'outsource_code',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '提交后系统自动生成'
        }
    },
    {
        label: '开题时间',
        name: 'proposal_time',
        component: 'time',
        rules: [
            {
                required: true,
                message: '请选择开题时间',
            }
        ],
        props: {
            disabled: true,
            showNow: true,
            showTime: true,
            allowClear: false,
            style: { width: '100%' },
            format: 'YYYY-MM-DD HH:mm:ss',
            placeholder: '请选择开题时间'
        }
    },
    {
        label: '截止时间',
        name: 'proposal_finish_time',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '请选择截止时间'
        }
    },
    {
        label: '项目周期',
        name: 'task_cycle',
        component: 'input',
        rules: cycleChange('项目周期'),
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '请输入项目周期'
        }
    },
    {
        label: '任务单类型',
        name: 'task_type',
        component: 'select',
        // rules: [
        //     {
        //         required: true,
        //         message: '请选择任务单类型',
        //     }
        // ],
        props: {
            disabled: true,
            showSearch: true,
            placeholder: '请选择任务单类型',
        }
    },
    {
        label: '任务单级别',
        name: 'task_level',
        component: 'select',
        rules: [
            {
                required: true,
                message: '请选择任务单级别',
            }
        ],
        props: {
            disabled: true,
            placeholder: '请选择任务单级别',
        }
    },
    {
        // TODO：目前没有人员架构接口
        label: ' 技术支持',
        name: 'support_man',
        component: 'input',
        // component: 'select',
        rules: [
            {
                required: true,
                message: '请输入技术支持'
                // message: '请选择技术支持'
            }
        ],
        props: {
            // showSearch: true,
            placeholder: '请输入技术支持',
            // placeholder: '请选择技术支持',
        }
    },
    {
        label: '开题金额',
        name: 'proposal_amount',
        component: 'number',
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '开题金额')
            }
        ],
        props: getNumberProps('请输入开题金额')
    },
    {
        label: '增值金额',
        name: 'increment_amount',
        component: 'number',
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '增值金额')
            }
        ],
        props: getNumberProps('请输入增值金额')
    },
    {
        label: '信用金额 ',
        name: 'credit_amount',
        component: 'number',
        props: getNumberProps('请输入信用金额')
    },
    {
        label: '开题总金额',
        name: 'total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入开题总金额')
    },
    {
        label: '实际开题金额',
        name: 'actual_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题金额')
    },
    {
        label: '实际开题总金额',
        name: 'actual_total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题总金额')
    },
    {
        label: '入库单号',
        name: 'storage_codes',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '请输入入库单号'
        }
    },
    {
        label: '开题备注',
        name: 'remark',
        component: 'textarea',
        span: 23,
        props: {
            disabled: true,
            placeholder: '请输入开题备注'
        }
    },
];

// 分析待办-高通量
export const analysisSelfhighThroughputData: ObjType[] = [
    {
        label: '开题单号',
        name: 'task_code',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '提交后系统自动生成'
        }
    },
    {
        label: '开题时间',
        name: 'proposal_time',
        component: 'time',
        rules: [
            {
                required: true,
                message: '请选择开题时间',
            }
        ],
        props: {
            disabled: true,
            showNow: true,
            showTime: true,
            allowClear: false,
            style: { width: '100%' },
            format: 'YYYY-MM-DD HH:mm:ss',
            placeholder: '请选择开题时间'
        }
    },
    {
        label: '测序截止时间',
        name: 'proposal_finish_time',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '请选择测序截止时间'
        }
    },
    {
        label: '测序周期',
        name: 'task_cycle',
        component: 'input',
        rules: cycleChange('测序周期'),
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '请输入测序周期'
        }
    },
    {
        label: '任务单类型',
        name: 'task_type',
        component: 'select',
        rules: [
            {
                required: true,
                message: '请选择任务单类型',
            }
        ],
        props: {
            disabled: true,
            showSearch: true,
            placeholder: '请选择任务单类型',
        }
    },
    {
        label: '任务单级别',
        name: 'task_level',
        component: 'select',
        rules: [
            {
                required: true,
                message: '请选择任务单级别',
            }
        ],
        props: {
            disabled: true,
            placeholder: '请选择任务单级别',
        }
    },
    {
        // TODO：目前没有人员架构接口
        label: ' 技术支持',
        name: 'support_man',
        component: 'input',
        // component: 'select',
        rules: [
            {
                required: true,
                message: '请输入技术支持'
                // message: '请选择技术支持'
            }
        ],
        props: {
            disabled: true,
            // showSearch: true,
            placeholder: '请输入技术支持',
            // placeholder: '请选择技术支持',
        }
    },
    {
        label: '节点流向',
        name: 'node_flow',
        component: 'select',
        rules: [
            {
                required: true,
                message: '请选择节点流向'
            }
        ],
        props: {
            disabled: true,
            showSearch: true,
            placeholder: '请选择节点流向',
            options: nodeFlow,
        }
    },
    {
        label: '开题金额',
        name: 'proposal_amount',
        component: 'number',
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '开题金额')
            }
        ],
        props: getNumberProps('请输入开题金额')
    },
    {
        label: '增值金额',
        name: 'increment_amount',
        component: 'number',
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '增值金额')
            }
        ],
        props: getNumberProps('请输入增值金额')
    },
    {
        label: '信用金额 ',
        name: 'credit_amount',
        component: 'number',
        props: getNumberProps('请输入信用金额')
    },
    {
        label: '开题总金额',
        name: 'total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入开题总金额')
    },
    {
        label: '实际开题金额',
        name: 'actual_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题金额')
    },
    {
        label: '实际开题总金额',
        name: 'actual_total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题总金额')
    },
    {
        label: '入库单号',
        name: 'storage_codes',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '请输入入库单号'
        }
    },
    {
        label: '开题备注',
        name: 'remark',
        component: 'textarea',
        span: 23,
        props: {
            disabled: true,
            placeholder: '请输入开题备注'
        }
    },
];

// 分析待办-仅分析
export const analysisSelfOnlyAnalyzeData: ObjType[] = [
    {
        label: '开题单号',
        name: 'task_code',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '提交后系统自动生成'
        }
    },
    {
        label: '开题时间',
        name: 'proposal_time',
        component: 'time',
        props: {
            disabled: true,
            style: { width: '100%' },
            placeholder: '请选择开题时间'
        }
    },
    {
        label: '任务单类型',
        name: 'task_type',
        component: 'select',
        rules: [
            {
                required: true,
                message: '请选择任务单类型',
            }
        ],
        props: {
            disabled: true,
            showSearch: true,
            placeholder: '请选择任务单类型',
        }
    },
    {
        label: '任务单级别',
        name: 'task_level',
        component: 'select',
        rules: [
            {
                required: true,
                message: '请选择任务单级别',
            }
        ],
        props: {
            disabled: true,
            placeholder: '请选择任务单级别',
        }
    },
    {
        // TODO：目前没有人员架构接口
        label: ' 技术支持',
        name: 'support_man',
        component: 'input',
        // component: 'select',
        rules: [
            {
                required: true,
                message: '请输入技术支持'
                // message: '请选择技术支持'
            }
        ],
        props: {
            disabled: true,
            // showSearch: true,
            placeholder: '请输入技术支持',
            // placeholder: '请选择技术支持',
        }
    },
    {
        label: '节点流向',
        name: 'node_flow',
        component: 'select',
        rules: [
            {
                required: true,
                message: '请选择节点流向'
            }
        ],
        props: {
            disabled: true,
            showSearch: true,
            placeholder: '请选择节点流向',
            options: nodeFlow,
        }
    },
    {
        label: '开题金额',
        name: 'proposal_amount',
        component: 'number',
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '开题金额')
            }
        ],
        props: getNumberProps('请输入开题金额')
    },
    {
        label: '增值金额',
        name: 'increment_amount',
        component: 'number',
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '增值金额')
            }
        ],
        props: getNumberProps('请输入增值金额')
    },
    {
        label: '信用金额 ',
        name: 'credit_amount',
        component: 'number',
        props: getNumberProps('请输入信用金额')
    },
    {
        label: '开题总金额',
        name: 'total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入开题总金额')
    },
    {
        label: '实际开题金额',
        name: 'actual_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题金额')
    },
    {
        label: '实际开题总金额',
        name: 'actual_total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题总金额')
    },
    {
        label: '入库单号',
        name: 'storage_codes',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '请输入入库单号'
        }
    },
    {
        label: '开题备注',
        name: 'remark',
        component: 'textarea',
        span: 23,
        props: {
            disabled: true,
            placeholder: '请输入开题备注'
        }
    },
];

// 分析待办-高通量-复制
export const analysisCopyhighThroughputData: ObjType[] = [
    {
        label: '开题单号',
        name: 'task_code',
        component: 'input',
        isSubmit: true,
        props: {
            readOnly: true,
            enterButton: '选择',
            placeholder: '提交后系统自动生成'
        }
    },
    {
        label: '开题时间',
        name: 'proposal_time',
        component: 'time',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请选择开题时间',
            }
        ],
        props: {
            showNow: true,
            showTime: true,
            allowClear: false,
            style: { width: '100%' },
            format: 'YYYY-MM-DD HH:mm:ss',
            placeholder: '请选择开题时间'
        }
    },
    {
        label: '测序截止时间',
        name: 'proposal_finish_time',
        component: 'input',
        isSubmit: true,
        props: {
            disabled: true,
            placeholder: '请选择测序截止时间'
        }
    },
    {
        label: '测序周期',
        name: 'task_cycle',
        component: 'input',
        rules: cycleChange('测序周期'),
        props: {
            addonAfter: '天',
            placeholder: '请输入测序周期'
        }
    },
    {
        label: '任务单类型',
        name: 'task_type',
        component: 'select',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请选择任务单类型',
            }
        ],
        props: {
            showSearch: true,
            placeholder: '请选择任务单类型',
        }
    },
    {
        label: '任务单级别',
        name: 'task_level',
        component: 'select',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请选择任务单级别',
            }
        ],
        props: {
            placeholder: '请选择任务单级别',
        }
    },
    {
        // TODO：目前没有人员架构接口
        label: ' 技术支持',
        name: 'support_man',
        component: 'input',
        isSubmit: true,
        // component: 'select',
        rules: [
            {
                required: true,
                message: '请输入技术支持'
                // message: '请选择技术支持'
            }
        ],
        props: {
            // showSearch: true,
            placeholder: '请输入技术支持',
            // placeholder: '请选择技术支持',
        }
    },
    {
        label: '节点流向',
        name: 'node_flow',
        component: 'select',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请选择节点流向'
            }
        ],
        props: {
            showSearch: true,
            placeholder: '请选择节点流向',
            options: nodeFlow,
        }
    },
    {
        label: '开题金额',
        name: 'proposal_amount',
        component: 'number',
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '开题金额')
            }
        ],
        props: getNumberProps('请输入开题金额')
    },
    {
        label: '增值金额',
        name: 'increment_amount',
        component: 'number',
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '增值金额')
            }
        ],
        props: getNumberProps('请输入增值金额')
    },
    {
        label: '信用金额 ',
        name: 'credit_amount',
        component: 'number',
        props: getNumberProps('请输入信用金额')
    },
    {
        label: '开题总金额',
        name: 'total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入开题总金额')
    },
    {
        label: '实际开题金额',
        name: 'actual_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题金额')
    },
    {
        label: '实际开题总金额',
        name: 'actual_total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题总金额')
    },
    {
        label: '入库单号',
        name: 'storage_codes',
        component: 'input',
        isSubmit: true,
        props: {
            disabled: true,
            placeholder: '请输入入库单号'
        }
    },
    {
        label: '开题备注',
        name: 'remark',
        component: 'textarea',
        isSubmit: true,
        span: 23,
        props: {
            placeholder: '请输入开题备注'
        }
    },
];

// 分析待办-仅分析-复制
export const analysisCopyOnlyAnalyzeData: ObjType[] = [
    {
        label: '开题单号',
        name: 'task_code',
        component: 'input',
        isSubmit: true,
        props: {
            readOnly: true,
            enterButton: '选择',
            placeholder: '提交后系统自动生成'
        }
    },
    {
        label: '开题时间',
        name: 'proposal_time',
        component: 'input',
        isSubmit: true,
        props: {
            placeholder: '请选择开题时间'
        }
    },
    {
        label: '任务单类型',
        name: 'task_type',
        component: 'select',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请选择任务单类型',
            }
        ],
        props: {
            showSearch: true,
            placeholder: '请选择任务单类型',
        }
    },
    {
        label: '任务单级别',
        name: 'task_level',
        component: 'select',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请选择任务单级别',
            }
        ],
        props: {
            placeholder: '请选择任务单级别',
        }
    },
    {
        // TODO：目前没有人员架构接口
        label: ' 技术支持',
        name: 'support_man',
        component: 'input',
        isSubmit: true,
        // component: 'select',
        rules: [
            {
                required: true,
                message: '请输入技术支持'
                // message: '请选择技术支持'
            }
        ],
        props: {
            // showSearch: true,
            placeholder: '请输入技术支持',
            // placeholder: '请选择技术支持',
        }
    },
    {
        label: '节点流向',
        name: 'node_flow',
        component: 'select',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请选择节点流向'
            }
        ],
        props: {
            showSearch: true,
            placeholder: '请选择节点流向',
            options: nodeFlow,
        }
    },
    {
        label: '开题金额',
        name: 'proposal_amount',
        component: 'number',
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '开题金额')
            }
        ],
        props: getNumberProps('请输入开题金额')
    },
    {
        label: '增值金额',
        name: 'increment_amount',
        component: 'number',
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '增值金额')
            }
        ],
        props: getNumberProps('请输入增值金额')
    },
    {
        label: '信用金额 ',
        name: 'credit_amount',
        component: 'number',
        props: getNumberProps('请输入信用金额')
    },
    {
        label: '开题总金额',
        name: 'total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入开题总金额')
    },
    {
        label: '实际开题金额',
        name: 'actual_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题金额')
    },
    {
        label: '实际开题总金额',
        name: 'actual_total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题总金额')
    },
    {
        label: '入库单号',
        name: 'storage_codes',
        component: 'input',
        isSubmit: true,
        props: {
            disabled: true,
            placeholder: '请输入入库单号'
        }
    },
    {
        label: '开题备注',
        name: 'remark',
        component: 'textarea',
        isSubmit: true,
        span: 23,
        props: {
            placeholder: '请输入开题备注'
        }
    },
];

// 分析待办-委外测序/全委外、委外仅分析
export const anlysisOutsourceProposalData: ObjType[] = [
    {
        label: '开题单号',
        name: 'task_code',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '提交后系统自动生成'
        }
    },
    {
        label: '委外单号',
        name: 'outsource_code',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '提交后系统自动生成'
        }
    },
    {
        label: '开题时间',
        name: 'proposal_time',
        component: 'time',
        rules: [
            {
                required: true,
                message: '请选择开题时间',
            }
        ],
        props: {
            disabled: true,
            showNow: true,
            showTime: true,
            allowClear: false,
            style: { width: '100%' },
            format: 'YYYY-MM-DD HH:mm:ss',
            placeholder: '请选择开题时间'
        }
    },
    {
        label: '截止时间',
        name: 'proposal_finish_time',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '请选择截止时间'
        }
    },
    {
        label: '项目周期',
        name: 'task_cycle',
        component: 'input',
        rules: cycleChange('项目周期'),
        props: {
            addonAfter: '天',
            placeholder: '请输入项目周期'
        }
    },
    {
        label: '任务单类型',
        name: 'task_type',
        component: 'select',
        isSubmit: true,
        // rules: [
        //     {
        //         required: true,
        //         message: '请选择任务单类型',
        //     }
        // ],
        props: {
            disabled: true,
            showSearch: true,
            placeholder: '请选择任务单类型',
        }
    },
    {
        label: '任务单级别',
        name: 'task_level',
        component: 'select',
        rules: [
            {
                required: true,
                message: '请选择任务单级别',
            }
        ],
        props: {
            disabled: true,
            placeholder: '请选择任务单级别',
        }
    },
    {
        // TODO：目前没有人员架构接口
        label: ' 技术支持',
        name: 'support_man',
        component: 'input',
        // component: 'select',
        rules: [
            {
                required: true,
                message: '请输入技术支持'
                // message: '请选择技术支持'
            }
        ],
        props: {
            disabled: true,
            // showSearch: true,
            placeholder: '请输入技术支持',
            // placeholder: '请选择技术支持',
        }
    },
    {
        label: '开题金额',
        name: 'proposal_amount',
        component: 'number',
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '开题金额')
            }
        ],
        props: getNumberProps('请输入开题金额')
    },
    {
        label: '增值金额',
        name: 'increment_amount',
        component: 'number',
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '增值金额')
            }
        ],
        props: getNumberProps('请输入增值金额')
    },
    {
        label: '信用金额 ',
        name: 'credit_amount',
        component: 'number',
        props: getNumberProps('请输入信用金额')
    },
    {
        label: '开题总金额',
        name: 'total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入开题总金额')
    },
    {
        label: '实际开题金额',
        name: 'actual_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题金额')
    },
    {
        label: '实际开题总金额',
        name: 'actual_total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题总金额')
    },
    {
        label: '入库单号',
        name: 'storage_codes',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '请输入入库单号'
        }
    },
    {
        label: '开题备注',
        name: 'remark',
        component: 'textarea',
        span: 23,
        props: {
            disabled: true,
            placeholder: '请输入开题备注'
        }
    },
];

// 终止订单结算-自产
export const terminateOrderSettleSelfData: ObjType[] = [
    {
        label: '开题单号',
        name: 'task_code',
        component: 'search',
        isSubmit: true,
        props: {
            disabled: true,
            placeholder: '提交后系统自动生成'
        }
    },
    {
        label: '开题时间',
        name: 'proposal_time',
        component: 'time',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请选择开题时间',
            }
        ],
        props: {
            showNow: true,
            showTime: true,
            allowClear: false,
            style: { width: '100%' },
            format: 'YYYY-MM-DD HH:mm:ss',
            placeholder: '请选择开题时间'
        }
    },
    {
        label: '截止时间',
        name: 'proposal_finish_time',
        component: 'input',
        isSubmit: true,
        props: {
            disabled: true,
            placeholder: '请选择截止时间'
        }
    },
    {
        label: '项目整体周期',
        name: 'project_cycle',
        component: 'input',
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '请输入项目整体周期'
        }
    },
    {
        label: '任务单类型',
        name: 'task_type',
        component: 'select',
        isSubmit: true,
        props: {
            disabled: true,
            placeholder: '请输入任务单类型',

        }
    },
    {
        label: '任务单级别',
        name: 'task_level',
        component: 'select',
        isSubmit: true,
        props: {
            disabled: true,
            placeholder: '请输入任务单级别',
        }
    },
    {
        label: '仅收费类型',
        name: 'charge_type',
        component: 'select',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请选择收费类型'
            }
        ],
        props: {
            showSearch: true,
            placeholder: '请选择仅收费类型',
        }
    },
    {
        label: '开题金额',
        name: 'proposal_amount',
        component: 'number',
        isSubmit: true,
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '开题金额')
            }
        ],
        props: getNumberProps('请输入开题金额', false)
    },
    {
        label: '增值金额',
        name: 'increment_amount',
        component: 'number',
        isSubmit: true,
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '增值金额')
            }
        ],
        props: {
            min: 0,
            ...getNumberProps('请输入增值金额', false),
        },
    },
    {
        label: '信用金额 ',
        name: 'credit_amount',
        component: 'number',
        props: getNumberProps('请输入信用金额')
    },
    {
        label: '开题总金额',
        name: 'total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入开题总金额')
    },
    {
        label: '实际开题金额',
        name: 'actual_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题金额')
    },
    {
        label: '实际开题总金额',
        name: 'actual_total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题总金额')
    },
    {
        label: '关联单号',
        name: 'relation_number',
        component: 'input',
        props: {
            placeholder: '请输入关联单号'
        }
    },
    {
        label: '开题备注',
        name: 'remark',
        component: 'textarea',
        span: 23,
        isSubmit: true,
        props: {
            placeholder: '请输入开题备注'
        }
    },
];

// 终止订单结算-委外
export const terminateOrderSettleOutsourceData: ObjType[] = [
    {
        label: '开题单号',
        name: 'task_code',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '提交后系统自动生成'
        }
    },
    {
        label: '委外单号',
        name: 'outsource_code',
        component: 'input',
        isSubmit: true,
        props: {
            placeholder: '提交后系统自动生成'
        }
    },
    {
        label: '开题时间',
        name: 'proposal_time',
        component: 'time',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请选择开题时间',
            }
        ],
        props: {
            showNow: true,
            showTime: true,
            allowClear: false,
            style: { width: '100%' },
            format: 'YYYY-MM-DD HH:mm:ss',
            placeholder: '请选择开题时间'
        }
    },
    {
        label: '截止时间',
        name: 'proposal_finish_time',
        component: 'input',
        isSubmit: true,
        props: {
            disabled: true,
            placeholder: '请选择截止时间'
        }
    },
    {
        label: '项目周期',
        name: 'task_cycle',
        component: 'input',
        rules: cycleChange('项目周期'),
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '请输入项目周期'
        }
    },
    {
        label: '任务单类型',
        name: 'task_type',
        component: 'select',
        isSubmit: true,
        // rules: [
        //     {
        //         required: true,
        //         message: '请选择任务单类型',
        //     }
        // ],
        props: {
            disabled: true,
            showSearch: true,
            placeholder: '请选择任务单类型',
        }
    },
    {
        label: '任务单级别',
        name: 'task_level',
        component: 'select',
        rules: [
            {
                required: true,
                message: '请选择任务单级别',
            }
        ],
        props: {
            disabled: true,
            placeholder: '请选择任务单级别',
        }
    },
    {
        label: '仅收费类型',
        name: 'charge_type',
        component: 'select',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请选择收费类型'
            }
        ],
        props: {
            showSearch: true,
            placeholder: '请选择仅收费类型',
        }
    },
    {
        label: '开题金额',
        name: 'proposal_amount',
        component: 'number',
        isSubmit: true,
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '开题金额')
            }
        ],
        props: getNumberProps('请输入开题金额', false)
    },
    {
        label: '增值金额',
        name: 'increment_amount',
        component: 'number',
        isSubmit: true,
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '增值金额')
            }
        ],
        props: {
            min: 0,
            ...getNumberProps('请输入增值金额', false),
        },
    },
    {
        label: '信用金额 ',
        name: 'credit_amount',
        component: 'number',
        props: getNumberProps('请输入信用金额')
    },
    {
        label: '开题总金额',
        name: 'total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入开题总金额')
    },
    {
        label: '实际开题金额',
        name: 'actual_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题金额')
    },
    {
        label: '实际开题总金额',
        name: 'actual_total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题总金额')
    },
    {
        label: '入库单号',
        name: 'storage_codes',
        component: 'input',
        isSubmit: true,
        props: {
            disabled: true,
            placeholder: '请输入入库单号'
        }
    },
    {
        label: '开题备注',
        name: 'remark',
        component: 'textarea',
        isSubmit: true,
        span: 23,
        props: {
            placeholder: '请输入开题备注'
        }
    },
];

// 终止开题单结算-高通量
export const terminateHighThroughputData: ObjType[] = [
    {
        label: '开题单号',
        name: 'task_code',
        component: 'search',
        props: {
            disabled: true,
            placeholder: '提交后系统自动生成'
        }
    },
    {
        label: '开题时间',
        name: 'proposal_time',
        component: 'time',
        rules: [
            {
                required: true,
                message: '请选择开题时间',
            }
        ],
        props: {
            disabled: true,
            showNow: true,
            showTime: true,
            allowClear: false,
            style: { width: '100%' },
            format: 'YYYY-MM-DD HH:mm:ss',
            placeholder: '请选择开题时间'
        }
    },
    {
        label: '测序截止时间',
        name: 'proposal_finish_time',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '请选择测序截止时间'
        }
    },
    {
        label: '测序周期',
        name: 'task_cycle',
        component: 'input',
        rules: cycleChange('测序周期'),
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '请输入测序周期'
        }
    },
    {
        label: '任务单类型',
        name: 'task_type',
        component: 'select',
        rules: [
            {
                required: true,
                message: '请选择任务单类型',
            }
        ],
        props: {
            disabled: true,
            showSearch: true,
            placeholder: '请选择任务单类型',
        }
    },
    {
        label: '任务单级别',
        name: 'task_level',
        component: 'select',
        rules: [
            {
                required: true,
                message: '请选择任务单级别',
            }
        ],
        props: {
            disabled: true,
            placeholder: '请选择任务单级别',
        }
    },
    {
        // TODO：目前没有人员架构接口
        label: ' 技术支持',
        name: 'support_man',
        component: 'input',
        // component: 'select',
        rules: [
            {
                required: true,
                message: '请输入技术支持'
                // message: '请选择技术支持'
            }
        ],
        props: {
            disabled: true,
            // showSearch: true,
            placeholder: '请输入技术支持',
            // placeholder: '请选择技术支持',
        }
    },
    {
        label: '节点流向',
        name: 'node_flow',
        component: 'select',
        rules: [
            {
                required: true,
                message: '请选择节点流向'
            }
        ],
        props: {
            disabled: true,
            showSearch: true,
            placeholder: '请选择节点流向',
            options: nodeFlow,
        }
    },
    {
        label: '开题金额',
        name: 'proposal_amount',
        component: 'number',
        isSubmit: true,
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '开题金额')
            }
        ],
        props: getNumberProps('请输入开题金额', false)
    },
    {
        label: '增值金额',
        name: 'increment_amount',
        component: 'number',
        isSubmit: true,
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '增值金额')
            }
        ],
        props: {
            min: 0,
            ...getNumberProps('请输入增值金额', false),
        },
    },
    {
        label: '信用金额 ',
        name: 'credit_amount',
        component: 'number',
        props: getNumberProps('请输入信用金额')
    },
    {
        label: '开题总金额',
        name: 'total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入开题总金额')
    },
    {
        label: '实际开题金额',
        name: 'actual_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题金额')
    },
    {
        label: '实际开题总金额',
        name: 'actual_total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题总金额')
    },
    {
        label: '入库单号',
        name: 'storage_codes',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '请输入入库单号'
        }
    },
    {
        label: '开题备注',
        name: 'remark',
        component: 'textarea',
        span: 23,
        isSubmit: true,
        props: {
            disabled: true,
            placeholder: '请输入开题备注'
        }
    },
];

// 终止开题单结算-仅分析
export const terminateOnlyAnalyzeData: ObjType[] = [
    {
        label: '开题单号',
        name: 'task_code',
        component: 'search',
        props: {
            disabled: true,
            placeholder: '提交后系统自动生成'
        }
    },
    {
        label: '开题时间',
        name: 'proposal_time',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '请选择开题时间'
        }
    },
    {
        label: '任务单类型',
        name: 'task_type',
        component: 'select',
        rules: [
            {
                required: true,
                message: '请选择任务单类型',
            }
        ],
        props: {
            disabled: true,
            showSearch: true,
            placeholder: '请选择任务单类型',
        }
    },
    {
        label: '任务单级别',
        name: 'task_level',
        component: 'select',
        rules: [
            {
                required: true,
                message: '请选择任务单级别',
            }
        ],
        props: {
            disabled: true,
            placeholder: '请选择任务单级别',
        }
    },
    {
        // TODO：目前没有人员架构接口
        label: ' 技术支持',
        name: 'support_man',
        component: 'input',
        // component: 'select',
        rules: [
            {
                required: true,
                message: '请输入技术支持'
                // message: '请选择技术支持'
            }
        ],
        props: {
            disabled: true,
            // showSearch: true,
            placeholder: '请输入技术支持',
            // placeholder: '请选择技术支持',
        }
    },
    {
        label: '节点流向',
        name: 'node_flow',
        component: 'select',
        rules: [
            {
                required: true,
                message: '请选择节点流向'
            }
        ],
        props: {
            disabled: true,
            showSearch: true,
            placeholder: '请选择节点流向',
            options: nodeFlow,
        }
    },
    {
        label: '开题金额',
        name: 'proposal_amount',
        component: 'number',
        isSubmit: true,
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '开题金额')
            }
        ],
        props: getNumberProps('请输入开题金额', false)
    },
    {
        label: '增值金额',
        name: 'increment_amount',
        component: 'number',
        isSubmit: true,
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '增值金额')
            }
        ],
        props: {
            min: 0,
            ...getNumberProps('请输入增值金额', false),
        },
    },
    {
        label: '信用金额 ',
        name: 'credit_amount',
        component: 'number',
        props: getNumberProps('请输入信用金额')
    },
    {
        label: '开题总金额',
        name: 'total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入开题总金额')
    },
    {
        label: '实际开题金额',
        name: 'actual_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题金额')
    },
    {
        label: '实际开题总金额',
        name: 'actual_total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题总金额')
    },
    {
        label: '入库单号',
        name: 'storage_codes',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '请输入入库单号'
        }
    },
    {
        label: '开题备注',
        name: 'remark',
        component: 'textarea',
        span: 23,
        props: {
            disabled: true,
            placeholder: '请输入开题备注'
        }
    },
];

// 终止开题单结算-委外测序/全委外、委外仅分析
export const terminateOutsourceProposalData: ObjType[] = [
    {
        label: '开题单号',
        name: 'task_code',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '提交后系统自动生成'
        }
    },
    {
        label: '委外单号',
        name: 'outsource_code',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '提交后系统自动生成'
        }
    },
    {
        label: '开题时间',
        name: 'proposal_time',
        component: 'time',
        rules: [
            {
                required: true,
                message: '请选择开题时间',
            }
        ],
        props: {
            disabled: true,
            showNow: true,
            showTime: true,
            allowClear: false,
            style: { width: '100%' },
            format: 'YYYY-MM-DD HH:mm:ss',
            placeholder: '请选择开题时间'
        }
    },
    {
        label: '截止时间',
        name: 'proposal_finish_time',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '请选择截止时间'
        }
    },
    {
        label: '项目周期',
        name: 'task_cycle',
        component: 'input',
        rules: cycleChange('项目周期'),
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '请输入项目周期'
        }
    },
    {
        label: '任务单类型',
        name: 'task_type',
        component: 'select',
        isSubmit: true,
        // rules: [
        //     {
        //         required: true,
        //         message: '请选择任务单类型',
        //     }
        // ],
        props: {
            disabled: true,
            showSearch: true,
            placeholder: '请选择任务单类型',
        }
    },
    {
        label: '任务单级别',
        name: 'task_level',
        component: 'select',
        rules: [
            {
                required: true,
                message: '请选择任务单级别',
            }
        ],
        props: {
            disabled: true,
            placeholder: '请选择任务单级别',
        }
    },
    {
        // TODO：目前没有人员架构接口
        label: ' 技术支持',
        name: 'support_man',
        component: 'input',
        // component: 'select',
        rules: [
            {
                required: true,
                message: '请输入技术支持'
                // message: '请选择技术支持'
            }
        ],
        props: {
            disabled: true,
            // showSearch: true,
            placeholder: '请输入技术支持',
            // placeholder: '请选择技术支持',
        }
    },
    {
        label: '开题金额',
        name: 'proposal_amount',
        component: 'number',
        isSubmit: true,
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '开题金额')
            }
        ],
        props: getNumberProps('请输入开题金额', false)
    },
    {
        label: '增值金额',
        name: 'increment_amount',
        component: 'number',
        isSubmit: true,
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '增值金额')
            }
        ],
        props: {
            min: 0,
            ...getNumberProps('请输入增值金额', false),
        },
    },
    {
        label: '信用金额 ',
        name: 'credit_amount',
        component: 'number',
        props: getNumberProps('请输入信用金额')
    },
    {
        label: '开题总金额',
        name: 'total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入开题总金额')
    },
    {
        label: '实际开题金额',
        name: 'actual_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题金额')
    },
    {
        label: '实际开题总金额',
        name: 'actual_total_proposal_amount',
        component: 'number',
        isSubmit: true,
        props: getNumberProps('请输入实际开题总金额')
    },
    {
        label: '入库单号',
        name: 'storage_codes',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '请输入入库单号'
        }
    },
    {
        label: '开题备注',
        name: 'remark',
        component: 'textarea',
        span: 23,
        props: {
            disabled: true,
            placeholder: '请输入开题备注'
        }
    },
];

export const getProposalData = ({ type, proposal_type, isRedo, analyzeTodoType, isOrderOutsource }: ObjType) => {
    if (type === 'projectProposal') {
        // 项目开题
        const dataMap: ObjType = {
            1: highThroughputData,
            2: highThroughputData,
            5: highThroughputData,
            6: highThroughputData,
            4: onlyAnalyzeData,
            7: onlyChargedData
        };
        return dataMap[proposal_type] || [];
    } else if (type === 'proposalAgency') {
        if (isRedo) {
            // 开题待办-重结算
            if (proposal_type === 7) {
                return resettlementData;
            }
            // 开题待办-高通量、蛋白代谢、基因工程
            return proposalAgencyHighThroughputData;
        } else {
            const dataMap: ObjType = {
                1: highThroughputData,
                2: highThroughputData,
                5: highThroughputData,
                6: highThroughputData,
                4: onlyAnalyzeData,
            };
            return dataMap[proposal_type] || [];
        }
    } else if (type === 'outsourceProjectProposal') {
        return outsourceProjectProposalData
    } else if (type === 'outsourceDataReturn' || type === 'outsourceDataReview') {
        return outsourceDataReturn;
    } else if (type === 'analyzeTodoList') {
        if (analyzeTodoType === 1) {
            const dataMap: ObjType = {
                1: analysisCopyhighThroughputData,
                2: analysisCopyhighThroughputData,
                5: analysisCopyhighThroughputData,
                6: analysisCopyhighThroughputData,
                4: analysisCopyOnlyAnalyzeData,
            };
            return dataMap[proposal_type] || [];
        } else if (analyzeTodoType === 2) {
            return anlysisOutsourceProposalData;
        } else {
            const dataMap: ObjType = {
                1: analysisSelfhighThroughputData,
                2: analysisSelfhighThroughputData,
                5: analysisSelfhighThroughputData,
                6: analysisSelfhighThroughputData,
                4: analysisSelfOnlyAnalyzeData,
            };
            return dataMap[proposal_type] || [];
        }

    } else if (type === 'terminateOrderSettle') {
        if (isOrderOutsource) {
            return terminateOrderSettleOutsourceData
        }
        return terminateOrderSettleSelfData
    } else if (type === 'terminateProposalSettle') {
        const outsourceProposalTypes = [11, 12, 13];
        if (outsourceProposalTypes.includes(proposal_type)) {
            return terminateOutsourceProposalData
        } else {
            const dataMap: ObjType = {
                1: terminateHighThroughputData,
                2: terminateHighThroughputData,
                5: terminateHighThroughputData,
                6: terminateHighThroughputData,
                4: terminateOnlyAnalyzeData,
            };
            return dataMap[proposal_type] || []
        }

    }
    return [];
}

// 排除自动赋值字段
export const excludeProposalFields = ['proposal_time', 'task_cycle'];

// 获取重生产类型
export const getReProductType = (proposal_type: number) => {
    if (proposal_type === 2) {
        return [
            {
                label: '重提重测',
                value: 1,
            },
            {
                label: '重扩重测',
                value: 2,
            },
            {
                label: '重建库重测',
                value: 3,
            },
            {
                label: '只补测',
                value: 4,
            },
        ]
    } else if (proposal_type === 1) {
        return [
            {
                label: '重质谱上机搜库',
                value: 5
            },
            {
                label: '重新搜库',
                value: 6
            },
            {
                label: '重上机',
                value: 7
            },
        ]
    }
    return [
        {
            label: '重提重测',
            value: 1,
        },
        {
            label: '重扩重测',
            value: 2,
        },
        {
            label: '重建库重测',
            value: 3,
        },
        {
            label: '只补测',
            value: 4,
        },
        {
            label: '重定量',
            value: 8,
        },
        {
            label: '重提',
            value: 9,
        },
    ]
}


