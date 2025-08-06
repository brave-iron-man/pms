import { cycleRe, decimalNumRe } from '@/utils/regular';
const cycleChange = (title: string) => {
    return [
        {
            required: true,
            validator: (rule: any, value: string) => {
                if (!value) {
                    return Promise.reject(`请输入${title}`);
                } else if (!cycleRe.test(value)) {
                    return Promise.reject(`请输入正确的${title}`);
                }
                return Promise.resolve();
            }
        }
    ]
};

const amountValidator = (value: number, msg: string) => {
    if (!value && value !== 0) {
        return Promise.reject(`请输入${msg}`);
    } else if (!decimalNumRe.test(value.toString())) {
        return Promise.reject(`请输入正确的${msg}`);
    }
    return Promise.resolve();
};

// 高通量
export const highThroughputData: ObjType[] = [
    {
        label: '开题单号',
        name: 'task_code',
        type: 'search',
        props: {
            readOnly: true,
            enterButton: '选择',
            placeholder: '请选择开题单号'
        }
    },
    {
        label: '开题时间',
        name: 'task_time',
        type: 'time',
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
            format: 'YYYY-MM-DD HH:mm:ss',
            placeholder: '请选择开题时间'
        }
    },
    {
        label: '测序截止时间',
        name: 'task_deadline',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请选择测序截止时间'
        }
    },
    {
        label: '测序周期',
        name: 'task_cycle',
        type: 'input',
        rules: cycleChange('测序周期'),
        props: {
            addonAfter: '天',
            placeholder: '请输入测序周期'
        }
    },
    {
        label: '任务单类型',
        name: 'task_type',
        type: 'select',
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
        type: 'select',
        rules: [
            {
                required: true,
                message: '请选择任务单级别',
            }
        ],
        props: {
            placeholder: '请选择任务单级别',
            options: [
                {
                    label: '无',
                    value: '无'
                },
                {
                    label: '特别加急',
                    value: '特别加急'
                },
                {
                    label: '极速周期',
                    value: '极速周期'
                },
            ],
        }
    },
    {
        label: ' 技术支持',
        name: 'support',
        type: 'select',
        rules: [
            {
                required: true,
                message: '请选择技术支持'
            }
        ],
        props: {
            showSearch: true,
            placeholder: '请选择技术支持',
        }
    },
    {
        label: '节点流向',
        name: 'task_flow',
        type: 'select',
        rules: [
            {
                required: true,
                message: '请选择节点流向'
            }
        ],
        props: {
            showSearch: true,
            placeholder: '请选择节点流向',
            options: [
                {
                    label: '靶向',
                    value: '靶向',
                },
                {
                    label: '非靶向',
                    value: '非靶向',
                },
                {
                    label: '蛋白',
                    value: '蛋白',
                },
                {
                    label: '仅上机',
                    value: '仅上机',
                },
                {
                    label: '仅收费',
                    value: '仅收费',
                },
                {
                    label: '删除',
                    value: '删除',
                },
                {
                    label: '委外',
                    value: '委外',
                },
                {
                    label: '基因组建库',
                    value: '基因组建库',
                },
                {
                    label: '基因组分析',
                    value: '基因组分析',
                },
                {
                    label: '基因工程实验室',
                    value: '基因工程实验室',
                },
                {
                    label: '基因工程分析',
                    value: '基因工程分析',
                },
                {
                    label: '转录组建库',
                    value: '转录组建库',
                },
                {
                    label: '转录组分析',
                    value: '转录组分析',
                },
                {
                    label: '三代建库',
                    value: '三代建库',
                },
                {
                    label: '三代建库/基因组建库',
                    value: '三代建库/基因组建库',
                },
                {
                    label: '微生物建库',
                    value: '微生物建库',
                },
                {
                    label: '微生物建库/基因组建库',
                    value: '微生物建库/基因组建库',
                },
                {
                    label: '微生物分析',
                    value: '微生物分析',
                },
                {
                    label: '微生物组分析',
                    value: '微生物组分析',
                },
                {
                    label: '单细胞分析',
                    value: '单细胞分析',
                },
            ],
        }
    },
    {
        label: '开题金额',
        name: 'proposal_amount',
        type: 'number',
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '开题金额')
            }
        ],
        props: {
            min: 0,
            step: 0.01,
            style: { width: '100%' },
            placeholder: '请输入开题金额'
        }
    },
    {
        label: '增值金额',
        name: 'increment_amount',
        type: 'number',
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => (rule: any, value: number) => amountValidator(value, '开题金额')
            }
        ],
        props: {
            min: 0,
            step: 0.01,
            style: { width: '100%' },
            placeholder: '请输入增值金额'
        }
    },
    {
        label: '信用金额 ',
        name: 'credit_amount',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入信用金额'
        }
    },
    {
        label: '开题总金额',
        name: 'total_opening_money',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入开题总金额'
        }
    },
    {
        label: '实际开题金额',
        name: 'actual_opening_money',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入实际开题金额'
        }
    },
    {
        label: '实际开题总金额',
        name: 'actual_opening_total_money',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入实际开题总金额'
        }
    },
    {
        label: '入库单号',
        name: 'storage_code',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入入库单号'
        }
    },
    {
        label: '开题备注',
        name: 'proposal_remark',
        type: 'textarea',
        span: 23,
        props: {
            placeholder: '请输入开题备注'
        }
    },
];

// 仅分析
export const onlyAnalyzeData: ObjType[] = [
    {
        label: '开题单号',
        name: 'task_code',
        type: 'search',
        props: {
            readOnly: true,
            enterButton: '添加',
            placeholder: '请选择开题单号'
        }
    },
    {
        label: '开题时间',
        name: 'task_time',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请选择开题时间'
        }
    },
    {
        label: '任务单类型',
        name: 'task_type',
        type: 'select',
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
        type: 'select',
        rules: [
            {
                required: true,
                message: '请选择任务单级别',
            }
        ],
        props: {
            placeholder: '请选择任务单级别',
            options: [
                {
                    label: '无',
                    value: '无'
                },
                {
                    label: '特别加急',
                    value: '特别加急'
                },
                {
                    label: '极速周期',
                    value: '极速周期'
                },
            ],
        }
    },
    {
        label: ' 技术支持',
        name: 'support',
        type: 'select',
        rules: [
            {
                required: true,
                message: '请选择技术支持'
            }
        ],
        props: {
            showSearch: true,
            placeholder: '请选择技术支持',
        }
    },
    {
        label: '节点流向',
        name: 'task_flow',
        type: 'select',
        rules: [
            {
                required: true,
                message: '请选择节点流向'
            }
        ],
        props: {
            showSearch: true,
            placeholder: '请选择节点流向',
            options: [
                {
                    label: '靶向',
                    value: '靶向',
                },
                {
                    label: '非靶向',
                    value: '非靶向',
                },
                {
                    label: '蛋白',
                    value: '蛋白',
                },
                {
                    label: '仅上机',
                    value: '仅上机',
                },
                {
                    label: '仅收费',
                    value: '仅收费',
                },
                {
                    label: '删除',
                    value: '删除',
                },
                {
                    label: '委外',
                    value: '委外',
                },
                {
                    label: '基因组建库',
                    value: '基因组建库',
                },
                {
                    label: '基因组分析',
                    value: '基因组分析',
                },
                {
                    label: '基因工程实验室',
                    value: '基因工程实验室',
                },
                {
                    label: '基因工程分析',
                    value: '基因工程分析',
                },
                {
                    label: '转录组建库',
                    value: '转录组建库',
                },
                {
                    label: '转录组分析',
                    value: '转录组分析',
                },
                {
                    label: '三代建库',
                    value: '三代建库',
                },
                {
                    label: '三代建库/基因组建库',
                    value: '三代建库/基因组建库',
                },
                {
                    label: '微生物建库',
                    value: '微生物建库',
                },
                {
                    label: '微生物建库/基因组建库',
                    value: '微生物建库/基因组建库',
                },
                {
                    label: '微生物分析',
                    value: '微生物分析',
                },
                {
                    label: '微生物组分析',
                    value: '微生物组分析',
                },
                {
                    label: '单细胞分析',
                    value: '单细胞分析',
                },
            ],
        }
    },
    {
        label: '开题金额',
        name: 'proposal_amount',
        type: 'number',
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '开题金额')
            }
        ],
        props: {
            min: 0,
            step: 0.01,
            style: { width: '100%' },
            placeholder: '请输入开题金额'
        }
    },
    {
        label: '增值金额',
        name: 'increment_amount',
        type: 'number',
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => (rule: any, value: number) => amountValidator(value, '开题金额')
            }
        ],
        props: {
            min: 0,
            step: 0.01,
            style: { width: '100%' },
            placeholder: '请输入增值金额'
        }
    },
    {
        label: '信用金额 ',
        name: 'credit_amount',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入信用金额'
        }
    },
    {
        label: '开题总金额',
        name: 'total_opening_money',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入开题总金额'
        }
    },
    {
        label: '实际开题金额',
        name: 'actual_opening_money',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入实际开题金额'
        }
    },
    {
        label: '实际开题总金额',
        name: 'actual_opening_total_money',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入实际开题总金额'
        }
    },
    {
        label: '入库单号',
        name: 'storage_code',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入入库单号'
        }
    },
    {
        label: '开题备注',
        name: 'proposal_remark',
        type: 'textarea',
        span: 23,
        props: {
            placeholder: '请输入开题备注'
        }
    },
];

// 仅收费
export const onlyChargedData: ObjType[] = [
    {
        label: '开题单号',
        name: 'task_code',
        type: 'search',
        props: {
            readOnly: true,
            enterButton: '添加',
            placeholder: '请选择开题单号'
        }
    },
    {
        label: '开题时间',
        name: 'task_time',
        type: 'time',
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
            format: 'YYYY-MM-DD HH:mm:ss',
            placeholder: '请选择开题时间'
        }
    },
    {
        label: '截止时间',
        name: 'deadline',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请选择截止时间'
        }
    },
    {
        label: '项目周期',
        name: 'project_cycle',
        type: 'input',
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '请输入项目周期'
        }
    },
    {
        label: '任务单类型',
        name: 'task_type',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入任务单类型',

        }
    },
    {
        label: '任务单级别',
        name: 'task_level',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入任务单级别',
            options: [
                {
                    label: '无',
                    value: '无'
                },
                {
                    label: '特别加急',
                    value: '特别加急'
                },
                {
                    label: '极速周期',
                    value: '极速周期'
                },
            ],
        }
    },
    {
        label: ' 技术支持',
        name: 'support',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入技术支持',
        }
    },
    {
        label: '仅收费类型',
        name: 'fee_type',
        type: 'select',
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
        type: 'number',
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '开题金额')
            }
        ],
        props: {
            min: 0,
            step: 0.01,
            style: { width: '100%' },
            placeholder: '请输入开题金额'
        }
    },
    {
        label: '增值金额',
        name: 'increment_amount',
        type: 'number',
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '增值金额')
            }
        ],
        props: {
            min: 0,
            step: 0.01,
            style: { width: '100%' },
            placeholder: '请输入增值金额'
        }
    },
    {
        label: '信用金额 ',
        name: 'credit_amount',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入信用金额'
        }
    },
    {
        label: '开题总金额',
        name: 'total_opening_money',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入开题总金额'
        }
    },
    {
        label: '实际开题金额',
        name: 'actual_opening_money',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入实际开题金额'
        }
    },
    {
        label: '实际开题总金额',
        name: 'actual_opening_total_money',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入实际开题总金额'
        }
    },
    {
        label: '关联单号',
        name: 'relation_number',
        type: 'input',
        props: {
            placeholder: '请输入关联单号'
        }
    },
    {
        label: '开题备注',
        name: 'proposal_remark',
        type: 'textarea',
        span: 23,
        props: {
            placeholder: '请输入开题备注'
        }
    },
];

// 重结算
export const resettlementData: ObjType[] = [
    {
        label: '开题单号',
        name: 'task_code',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请选择开题单号'
        }
    },
    {
        label: '开题时间',
        name: 'task_time',
        type: 'time',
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
            format: 'YYYY-MM-DD HH:mm:ss',
            placeholder: '请选择开题时间'
        }
    },
    {
        label: '截止时间',
        name: 'deadline',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请选择截止时间'
        }
    },
    {
        label: '项目周期',
        name: 'project_cycle',
        type: 'input',
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '请输入项目周期'
        }
    },
    {
        label: '任务单类型',
        name: 'task_type',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入任务单类型',

        }
    },
    {
        label: '任务单级别',
        name: 'task_level',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入任务单级别',
            options: [
                {
                    label: '无',
                    value: '无'
                },
                {
                    label: '特别加急',
                    value: '特别加急'
                },
                {
                    label: '极速周期',
                    value: '极速周期'
                },
            ],
        }
    },
    {
        label: ' 技术支持',
        name: 'support',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入技术支持',
        }
    },
    {
        label: '仅收费类型',
        name: 'fee_type',
        type: 'select',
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
        type: 'input',
        props: {
            disabled: true,
            style: { width: '100%' },
            placeholder: '请输入开题金额'
        }
    },
    {
        label: '增值金额',
        name: 'increment_amount',
        type: 'input',
        props: {
            disabled: true,
            style: { width: '100%' },
            placeholder: '请输入增值金额'
        }
    },
    {
        label: '信用金额 ',
        name: 'credit_amount',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入信用金额'
        }
    },
    {
        label: '开题总金额',
        name: 'total_opening_money',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入开题总金额'
        }
    },
    {
        label: '实际开题金额',
        name: 'actual_opening_money',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入实际开题金额'
        }
    },
    {
        label: '实际开题总金额',
        name: 'actual_opening_total_money',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入实际开题总金额'
        }
    },
    {
        label: '关联单号',
        name: 'relation_number',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入关联单号'
        }
    },
    {
        label: '开题备注',
        name: 'proposal_remark',
        type: 'textarea',
        span: 23,
        props: {
            placeholder: '请输入开题备注'
        }
    },
];


export const stateMap: ObjType = {
    0: highThroughputData,
    1: highThroughputData,
    2: highThroughputData,
    3: highThroughputData,
    4: onlyAnalyzeData,
    5: onlyChargedData,
    6: resettlementData
};

