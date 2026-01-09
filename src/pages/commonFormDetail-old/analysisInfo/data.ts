import axios from "axios";
import { numRe, negativeDecimalNumRe } from '@/utils/regular';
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
        min: 0,
        step: 0.01,
        disabled,
        placeholder,
        style: { width: '100%' },
        formatter: (value: number | string) => getAmountThousandth({ value }),
        parser: (value: string) => Number(value.replace(/,/g, ''))
    }
}


// 项目开题-高通量、蛋白代谢、基因工程、仅测序；委外项目开题-委外测试/全委外、委外仅分析
export const highThroughputData: ObjType[] = [
    {
        label: '分析截止时间',
        name: 'analysis_finish_time',
        component: 'input',
        isSubmit: true,
        props: {
            disabled: true,
            placeholder: '请输入分析截止时间'
        },
    },
    {
        label: '分析周期',
        name: 'analysis_cycle',
        component: 'input',
        rules: cycleChange('分析周期'),
        props: {
            addonAfter: '天',
            placeholder: '请输入分析周期'
        },
    },
    {
        label: '审核截止时间',
        name: 'analysis_check_finish_time',
        component: 'input',
        isSubmit: true,
        props: {
            disabled: true,
            placeholder: '请输入审核截止时间'
        },
    },
    {
        label: '审核周期',
        name: 'audit_cycle',
        component: 'input',
        // rules: cycleChange('审核周期'),
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '请输入审核周期'
        },
    },
    {
        label: '项目整体周期',
        name: 'project_cycle',
        component: 'input',
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '请输入项目整体周期'
        },
    },
    {
        label: '产品线',
        name: 'productline_name',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '请输入产品线'
        },
    },
    {
        label: '分析类型',
        name: 'analysis_type',
        component: 'select',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请选择分析类型',
            }
        ],
        props: {
            showSearch: true,
            placeholder: '请选择分析类型'
        },
    },
    {
        label: '分析金额',
        name: 'analysis_amount',
        component: 'number',
        isSubmit: true,
        rules: [{
            required: true,
            validator: (rule: any, value: number) => amountValidator(value, '分析金额')
        }],
        props: getNumberProps('请输入分析金额', false)
    },
];

export const groupData = [
    {
        label: '分组信息是否审核',
        name: 'is_group_audit',
        component: 'select',
        props: {
            disabled: true,
            options: [
                {
                    label: '是',
                    value: 1
                },
                {
                    label: '否',
                    value: -1
                },
            ],
            placeholder: '请选择分组信息是否审核',
        },
    },
    // {
    //     label: '分组信息',
    //     name: 'group_info',
    //     component: 'groupTablePath',
    //     props: {
    //         disabled: true,
    //         placeholder: '请输入分组信息'
    //     },
    // },
];

export const cloudData = [
    {
        label: '云平台账号',
        name: 'cloud_auth',
        component: 'input',
        rules: [
            {
                required: true,
                validator: async (rule: any, value: string) => {
                    if (!value) {
                        return Promise.reject('请输入云平台账号');
                    } else {
                        try {
                            const { data } = await axios.get(`https://www.genescloud.cn/api/v1/user/userunique/${value}`);
                            if (data.code === 2000) {
                                if (data.user_count) {
                                    return Promise.resolve();
                                }
                                return Promise.reject('云平台账号不存在');
                            }
                            return Promise.reject('云平台账号不存在');
                        } catch {
                            return Promise.reject('云平台账号不存在');
                        }
                    }
                }
            }
        ],
        props: {
            placeholder: '请输入云平台账号'
        },
    },
    {
        label: '云平台系统',
        name: 'cloud_system',
        component: 'select',
        rules: [
            {
                required: true,
                message: '请选择云平台系统',
            }
        ],
        props: {
            showSearch: true,
            placeholder: '请选择云平台系统',
        },
    },
];

// 项目开题-仅分析
export const onlyAnalyzeData: ObjType[] = [
    {
        label: '分析开始时间',
        name: 'analysis_start_time',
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
            placeholder: '请输入分析开始时间'
        },
    },
    {
        label: '分析截止时间',
        name: 'analysis_finish_time',
        component: 'input',
        isSubmit: true,
        props: {
            disabled: true,
            placeholder: '请输入分析截止时间'
        },
    },
    {
        label: '分析周期',
        name: 'analysis_cycle',
        component: 'input',
        rules: cycleChange('分析周期'),
        props: {
            addonAfter: '天',
            placeholder: '请输入分析周期'
        },
    },
    {
        label: '审核截止时间',
        name: 'analysis_check_finish_time',
        component: 'input',
        isSubmit: true,
        props: {
            disabled: true,
            placeholder: '请输入审核截止时间'
        },
    },
    {
        label: '审核周期',
        name: 'audit_cycle',
        component: 'input',
        rules: cycleChange('审核周期'),
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '请输入审核周期'
        },
    },
    {
        label: '项目整体周期',
        name: 'project_cycle',
        component: 'input',
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '请输入项目整体周期'
        },
    },
    {
        label: '产品线',
        name: 'productline_name',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '请输入产品线'
        },
    },
    {
        label: '分析类型',
        name: 'analysis_type',
        component: 'select',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请选择分析类型',
            }
        ],
        props: {
            showSearch: true,
            placeholder: '请选择分析类型'
        },
    },
];

// 开题待办-高通量、蛋白代谢、基因工程
export const proposalTodoData: ObjType[] = [
    {
        label: '分析截止时间',
        name: 'analysis_finish_time',
        component: 'input',
        isSubmit: true,
        props: {
            disabled: true,
            placeholder: '请输入分析截止时间'
        },
    },
    {
        label: '分析周期',
        name: 'analysis_cycle',
        component: 'input',
        rules: cycleChange('分析周期'),
        props: {
            addonAfter: '天',
            placeholder: '请输入分析周期'
        },
    },
    {
        label: '审核截止时间',
        name: 'analysis_check_finish_time',
        component: 'input',
        isSubmit: true,
        props: {
            disabled: true,
            placeholder: '请输入审核截止时间'
        },
    },
    {
        label: '审核周期',
        name: 'audit_cycle',
        component: 'input',
        // rules: cycleChange('审核周期'),
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '请输入审核周期'
        },
    },
    {
        label: '项目整体周期',
        name: 'project_cycle',
        component: 'input',
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '请输入项目整体周期'
        },
    },
    {
        label: '产品线',
        name: 'productline_name',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '请输入产品线'
        },
    },
    {
        label: '分析类型',
        name: 'analysis_type',
        component: 'select',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请选择分析类型',
            }
        ],
        props: {
            disabled: true,
            showSearch: true,
            placeholder: '请选择分析类型'
        },
    },
    {
        label: '分析金额',
        name: 'analysis_amount',
        component: 'number',
        isSubmit: true,
        rules: [{
            required: true,
            validator: (rule: any, value: number) => amountValidator(value, '分析金额')
        }],
        props: getNumberProps('请输入分析金额')
    },
];

// 委外数据返回、委外数据审核
export const outsourceDataReturn: ObjType[] = [
    {
        label: '分析截止时间',
        name: 'analysis_finish_time',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '请输入分析截止时间'
        },
    },
    {
        label: '分析周期',
        name: 'analysis_cycle',
        component: 'input',
        rules: cycleChange('分析周期'),
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '请输入分析周期'
        },
    },
    {
        label: '审核截止时间',
        name: 'analysis_check_finish_time',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '请输入审核截止时间'
        },
    },
    {
        label: '审核周期',
        name: 'audit_cycle',
        component: 'input',
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '请输入审核周期'
        },
    },
    {
        label: '项目整体周期',
        name: 'project_cycle',
        component: 'input',
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '请输入项目整体周期'
        },
    },
    {
        label: '产品线',
        name: 'productline_name',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '请输入产品线'
        },
    },
    {
        label: '分析类型',
        name: 'analysis_type',
        component: 'select',
        rules: [
            {
                required: true,
                message: '请选择分析类型',
            }
        ],
        props: {
            disabled: true,
            showSearch: true,
            placeholder: '请选择分析类型'
        },
    },
    {
        label: '分析金额',
        name: 'analysis_amount',
        component: 'number',
        isSubmit: true,
        rules: [{
            required: true,
            validator: (rule: any, value: number) => amountValidator(value, '分析金额')
        }],
        props: getNumberProps('请输入分析金额')
    },
];

// 分析待办-自产和自产复制-高通量、蛋白代谢、基因工程、仅测序、仅分析；委外-委外测试/全委外、委外仅分析
export const analysisTodoData: ObjType[] = [
    {
        label: '分析开始时间',
        name: 'analysis_start_time',
        component: 'time',
        isSubmit: true,
        props: {
            style: { width: '100%' },
            placeholder: '请输入分析开始时间'
        },
    },
    {
        label: '分析截止时间',
        name: 'analysis_finish_time',
        component: 'input',
        isSubmit: true,
        props: {
            disabled: true,
            placeholder: '请输入分析截止时间'
        },
    },
    {
        label: '分析周期',
        name: 'analysis_cycle',
        component: 'input',
        rules: cycleChange('分析周期'),
        props: {
            addonAfter: '天',
            placeholder: '请输入分析周期'
        },
    },
    {
        label: '审核截止时间',
        name: 'analysis_check_finish_time',
        component: 'input',
        isSubmit: true,
        props: {
            disabled: true,
            placeholder: '请输入审核截止时间'
        },
    },
    {
        label: '审核周期',
        name: 'audit_cycle',
        component: 'input',
        // rules: cycleChange('审核周期'),
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '请输入审核周期'
        },
    },
    {
        label: '项目到期时间',
        name: 'project_finish_time',
        component: 'input',
        isSubmit: true,
        props: {
            disabled: true,
            placeholder: '请输入项目到期时间'
        },
    },
    {
        label: '项目整体周期',
        name: 'project_cycle',
        component: 'input',
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '请输入项目整体周期'
        },
    },
    {
        label: '产品线',
        name: 'productline_name',
        component: 'input',
        isSubumit: true,
        props: {
            placeholder: '请输入产品线'
        },
    },
    {
        label: '分析类型',
        name: 'analysis_type',
        component: 'select',
        isSubmit: true,
        rules: [
            {
                required: true,
                message: '请选择分析类型',
            }
        ],
        props: {
            showSearch: true,
            placeholder: '请选择分析类型'
        },
    },
    {
        label: '分析金额',
        name: 'analysis_amount',
        component: 'number',
        isSubmit: true,
        rules: [{
            required: true,
            validator: (rule: any, value: number) => amountValidator(value, '分析金额')
        }],
        props: getNumberProps('请输入分析金额', false)
    },
];

// 终止开题单-高通量、蛋白代谢、基因工程、仅测序、委外测试/全委外、委外仅分析
export const terminateHighThroughputData: ObjType[] = [
    {
        label: '分析截止时间',
        name: 'analysis_finish_time',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '请输入分析截止时间'
        },
    },
    {
        label: '分析周期',
        name: 'analysis_cycle',
        component: 'input',
        rules: cycleChange('分析周期'),
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '请输入分析周期'
        },
    },
    {
        label: '审核截止时间',
        name: 'analysis_check_finish_time',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '请输入审核截止时间'
        },
    },
    {
        label: '审核周期',
        name: 'audit_cycle',
        component: 'input',
        // rules: cycleChange('审核周期'),
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '请输入审核周期'
        },
    },
    {
        label: '项目整体周期',
        name: 'project_cycle',
        component: 'input',
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '请输入项目整体周期'
        },
    },
    {
        label: '产品线',
        name: 'productline_name',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '请输入产品线'
        },
    },
    {
        label: '分析类型',
        name: 'analysis_type',
        component: 'select',
        rules: [
            {
                required: true,
                message: '请选择分析类型',
            }
        ],
        props: {
            disabled: true,
            showSearch: true,
            placeholder: '请选择分析类型'
        },
    },
    {
        label: '分析金额',
        name: 'analysis_amount',
        component: 'number',
        rules: [{
            required: true,
            validator: (rule: any, value: number) => amountValidator(value, '分析金额')
        }],
        props: getNumberProps('请输入分析金额')
    },
];
export const getAnalysisData = ({ type, proposal_type, isRedo }: ObjType) => {
    if (type === 'projectProposal') {
        const dataMap: ObjType = {
            1: highThroughputData,
            2: highThroughputData,
            4: onlyAnalyzeData,
            5: highThroughputData,
            6: highThroughputData,
        };
        return dataMap[proposal_type] || [];
    } else if (type === 'proposalAgency') {
        if (isRedo) {
            return proposalTodoData;
        } else {
            const dataMap: ObjType = {
                1: highThroughputData,
                2: highThroughputData,
                4: onlyAnalyzeData,
                5: highThroughputData,
                6: highThroughputData,
            };
            return dataMap[proposal_type] || [];
        }
    } else if (type === 'outsourceProjectProposal') {
        return highThroughputData
    } else if (type === 'outsourceDataReturn' || type === 'outsourceDataReview') {
        return outsourceDataReturn
    } else if (type === 'analyzeTodoList') {
        return analysisTodoData;
    } else if (type === 'terminateProposalSettle') {
        return terminateHighThroughputData;
    }
    return []
};

export const getGroupCloudFile = ({ type, proposal_type, isRedo }: ObjType) => {
    if (type === 'projectProposal') {
        if (proposal_type !== 5) return true
    } else if (type === 'proposalAgency') {
        if (isRedo) {
            return true;
        } else {
            if (proposal_type !== 5) return true
        }
    } else if (type === 'proposalAgency') {
        return true
    } else if (type === 'outsourceProjectProposal' || type === 'outsourceDataReturn' || type === 'outsourceDataReview') {
        return true;
    } else if (type === 'analyzeTodoList') {
        if (proposal_type !== 5) return true
    } else if (type === 'terminateProposalSettle') {
        if (proposal_type !== 5) return true
    }
};


export const getOutsourceAllocationPath = ({ type, analyzeTodoType }: ObjType) => {
    if (type === 'outsourceDataReview') {
        return true;
    } else if (type == 'analyzeTodoList') {
        if (analyzeTodoType === 2) return true;
    }
};

export const excludeAnalysisFields = ['analysis_cycle', 'audit_cycle', 'project_cycle'];
