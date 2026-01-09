import axios from "axios";
import { cycleChange, getRuleProps } from "../proposalInfo/data";


// 项目开题-高通量、蛋白代谢、基因工程、仅测序
// 委外项目开题-全委外、委外测试、委外仅分析
export const highThroughputData: ObjType[] = [
    {
        label: '分析截止时间',
        name: 'analysis_finish_time',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '分析截止时间'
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
        props: {
            disabled: true,
            placeholder: '审核截止时间'
        },
    },
    {
        label: '审核周期',
        name: 'approval_cycle',
        component: 'input',
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '审核周期'
        },
    },
    {
        label: '项目整体周期',
        name: 'project_cycle',
        component: 'input',
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '项目整体周期'
        },
    },
    {
        label: '产品线',
        name: 'productline_name',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '产品线'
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
            showSearch: true,
            placeholder: '请选择分析类型'
        },
    },
    {
        label: '分析金额',
        name: 'analysis_amount',
        component: 'number',
        ...getRuleProps({
            min: 0,
            msg: '分析金额',
            disabled: false
        })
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
            placeholder: '分组信息是否审核',
        },
    },
    // {
    //     label: '分组信息',
    //     name: 'group_info',
    //     component: 'groupTablePath',
    //     props: {
    //         disabled: true,
    //         placeholder: '分组信息'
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
        props: {
            disabled: true,
            placeholder: '分析截止时间'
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
        props: {
            disabled: true,
            placeholder: '审核截止时间'
        },
    },
    {
        label: '审核周期',
        name: 'approval_cycle',
        component: 'input',
        rules: cycleChange('审核周期'),
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '审核周期'
        },
    },
    {
        label: '项目整体周期',
        name: 'project_cycle',
        component: 'input',
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '项目整体周期'
        },
    },
    {
        label: '产品线',
        name: 'productline_name',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '产品线'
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
            showSearch: true,
            placeholder: '请选择分析类型'
        },
    },
];

// 开题待办-重生产-高通量、蛋白代谢、基因工程
export const proposalTodoData: ObjType[] = [
    {
        label: '分析截止时间',
        name: 'analysis_finish_time',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '分析截止时间'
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
        props: {
            disabled: true,
            placeholder: '审核截止时间'
        },
    },
    {
        label: '审核周期',
        name: 'approval_cycle',
        component: 'input',
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '审核周期'
        },
    },
    {
        label: '项目整体周期',
        name: 'project_cycle',
        component: 'input',
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '项目整体周期'
        },
    },
    {
        label: '产品线',
        name: 'productline_name',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '产品线'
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
            showSearch: true,
            placeholder: '请选择分析类型'
        },
    },
    {
        label: '分析金额',
        name: 'analysis_amount',
        component: 'number',
        ...getRuleProps({
            msg: '分析金额',
        })
    },
];

// 委外项目开题-全委外、委外测序、委外仅分析
export const outsourceProposalData: ObjType[] = [
    {
        label: '分析截止时间',
        name: 'analysis_finish_time',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '分析截止时间'
        },
    },
    {
        label: '分析周期',
        name: 'analysis_cycle',
        component: 'input',
        rules: cycleChange('分析周期'),
        props: {
            addonAfter: '天',
            placeholder: '分析周期'
        },
    },
    {
        label: '审核截止时间',
        name: 'analysis_check_finish_time',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '审核截止时间'
        },
    },
    {
        label: '审核周期',
        name: 'approval_cycle',
        component: 'input',
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '审核周期'
        },
    },
    {
        label: '项目整体周期',
        name: 'project_cycle',
        component: 'input',
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '项目整体周期'
        },
    },
    {
        label: '产品线',
        name: 'productline_name',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '产品线'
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
            showSearch: true,
            placeholder: '请选择分析类型'
        },
    },
    {
        label: '分析金额',
        name: 'analysis_amount',
        component: 'number',

        ...getRuleProps({
            min: 0,
            msg: '分析金额',
            disabled: false
        })
    },
];

// 委外数据返回、委外数据审核（全委外、委外测试、委外仅分析）
export const outsourceDataReturn: ObjType[] = [
    {
        label: '分析截止时间',
        name: 'analysis_finish_time',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '分析截止时间'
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
            placeholder: '分析周期'
        },
    },
    {
        label: '审核截止时间',
        name: 'analysis_check_finish_time',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '审核截止时间'
        },
    },
    {
        label: '审核周期',
        name: 'approval_cycle',
        component: 'input',
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '审核周期'
        },
    },
    {
        label: '项目整体周期',
        name: 'project_cycle',
        component: 'input',
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '项目整体周期'
        },
    },
    {
        label: '产品线',
        name: 'productline_name',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '产品线'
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
            placeholder: '分析类型'
        },
    },
    {
        label: '分析金额',
        name: 'analysis_amount',
        component: 'number',

        ...getRuleProps({
            min: 0,
            msg: '分析金额',
            disabled: false
        })
    },
];

// 分析待办:
// 自产-高通量、蛋白代谢、基因工程、仅测序、仅分析
// 自产复制-高通量、蛋白代谢、基因工程、仅测序、仅分析
// 委外-全委外、委外测试、委外仅分析
export const analysisTodoData: ObjType[] = [
    {
        label: '分析开始时间',
        name: 'analysis_start_time',
        component: 'time',
        props: {
            style: { width: '100%' },
            placeholder: '请输入分析开始时间'
        },
    },
    {
        label: '分析截止时间',
        name: 'analysis_finish_time',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '分析截止时间'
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
        props: {
            disabled: true,
            placeholder: '审核截止时间'
        },
    },
    {
        label: '审核周期',
        name: 'approval_cycle',
        component: 'input',
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '审核周期'
        },
    },
    {
        label: '项目到期时间',
        name: 'project_finish_time',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '项目到期时间'
        },
    },
    {
        label: '项目整体周期',
        name: 'project_cycle',
        component: 'input',
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '项目整体周期'
        },
    },
    {
        label: '产品线',
        name: 'productline_name',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '产品线'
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
            showSearch: true,
            placeholder: '请选择分析类型'
        },
    },
    {
        label: '分析金额',
        name: 'analysis_amount',
        component: 'number',
        ...getRuleProps({
            min: 0,
            msg: '分析金额',
            disabled: false
        })
    },
];

// 终止开题单：
// 项目开题（部分开题）：高通量、蛋白代谢、基因工程、仅测序
// 开题待办：高通量、蛋白代谢、基因工程、仅测序
// 开题待办：高通量（重生产）、蛋白代谢（重生产）、基因工程（重生产）
// 委外项目开题（部分开题）和委外数据返回：全委外、委外测序、委外仅分析
// 分析待办：自产和自产复制（高通量、蛋白代谢、基因工程、仅测序）
export const terminateHighThroughputData: ObjType[] = [
    {
        label: '分析截止时间',
        name: 'analysis_finish_time',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '分析截止时间'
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
            placeholder: '分析周期'
        },
    },
    {
        label: '审核截止时间',
        name: 'analysis_check_finish_time',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '审核截止时间'
        },
    },
    {
        label: '审核周期',
        name: 'approval_cycle',
        component: 'input',
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '审核周期'
        },
    },
    {
        label: '项目整体周期',
        name: 'project_cycle',
        component: 'input',
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '项目整体周期'
        },
    },
    {
        label: '产品线',
        name: 'productline_name',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '产品线'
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
            placeholder: '分析类型'
        },
    },
    {
        label: '分析金额',
        name: 'analysis_amount',
        component: 'number',
        ...getRuleProps({
            // min: 0,
            msg: '分析金额',
            // disabled: false
        })
    },
];

// 终止开题单
// 项目开题（部分开题）-仅分析
// 开题待办-仅分析
// 分析待办：自产和自产复制（仅分析）
export const terminateOnlyAnalyzeData: ObjType[] = [
    {
        label: '分析开始时间',
        name: 'analysis_start_time',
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
            placeholder: '分析开始时间'
        },
    },
    {
        label: '分析截止时间',
        name: 'analysis_finish_time',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '分析截止时间'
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
            placeholder: '分析周期'
        },
    },
    {
        label: '审核截止时间',
        name: 'analysis_check_finish_time',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '审核截止时间'
        },
    },
    {
        label: '审核周期',
        name: 'approval_cycle',
        component: 'input',
        rules: cycleChange('审核周期'),
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '审核周期'
        },
    },
    {
        label: '项目整体周期',
        name: 'project_cycle',
        component: 'input',
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '项目整体周期'
        },
    },
    {
        label: '产品线',
        name: 'productline_name',
        component: 'input',
        props: {
            disabled: true,
            placeholder: '产品线'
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
            placeholder: '分析类型'
        },
    },
];

export const getAnalysisData = ({ webOperateType, proposalType, isRedo, outsourceType }: ObjType) => {
    if (!webOperateType && webOperateType !== 0 || !proposalType) return [];
    if (webOperateType === 0 && proposalType !== 7) {
        // 项目开题
        return proposalType === 4 ? onlyAnalyzeData : highThroughputData
    } else if (webOperateType === 1 && proposalType !== 7) {
        // 开题待办
        if (isRedo) {
            return proposalTodoData;
        } else {
            return proposalType === 4 ? onlyAnalyzeData : highThroughputData
        }
    } else if (webOperateType === 2) {
        // 委外项目开题、委外数据返回、委外数据审核
        return outsourceType === 1 ? outsourceProposalData : outsourceDataReturn
    } else if (webOperateType === 3) {
        // 分析待办
        return analysisTodoData;
    } else if (webOperateType === 5) {
        // 终止开题单
        const obj: ObjType = {
            1: terminateHighThroughputData,
            2: terminateHighThroughputData,
            5: terminateHighThroughputData,
            6: terminateHighThroughputData,
            11: terminateHighThroughputData,
            12: terminateHighThroughputData,
            13: terminateHighThroughputData,
            4: terminateOnlyAnalyzeData,
        };
        return obj[proposalType] || [];
    }
    return [];
};

export const getGroupCloudFile = ({ webOperateType, proposalType, isRedo }: ObjType) => {
    if (webOperateType === 0) {
        return proposalType !== 5;
    } else if (webOperateType === 1) {
        return isRedo ? isRedo : proposalType !== 5
    } else if (webOperateType === 2) {
        return true
    } else if (webOperateType === 3) {
        return proposalType !== 5;
    } else if (webOperateType === 5) {
        return proposalType !== 5;
    }
};

// 委外数据返回、委外数据审核、终止开题单
export const getExtraDisabled = ({ webOperateType, outsourceType, disabled }: ObjType) => {
    return webOperateType === 5 || (webOperateType === 2 && outsourceType !== 1) || disabled;
};

// 获取分析类型
export const getAnalysisType = ({ webOperateType, proposalType, analyzeTodoType, isOutsource }: ObjType) => {
    const outsourceProposalTypes = [11, 12, 13];
    if (
        webOperateType === 0 ||
        webOperateType === 1 ||
        (webOperateType === 3 && analyzeTodoType !== 3) ||
        (webOperateType === 4 && !isOutsource) ||
        (webOperateType === 5 && !outsourceProposalTypes.includes(proposalType))
    ) {
        return 'proposal_analysis_type';
    } else {
        return 'proposal_outsource_analysis_type';
    }
};



