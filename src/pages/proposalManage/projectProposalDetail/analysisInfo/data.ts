import axios from "axios";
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
// 高通量
export const highThroughputData: ObjType[] = [
    {
        label: '分析截止时间',
        name: 'analysis_deadline',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入分析截止时间'
        },
    },
    {
        label: '分析周期',
        name: 'analysis_cycle',
        type: 'input',
        rules: cycleChange('分析周期'),
        props: {
            addonAfter: '天',
            placeholder: '请输入分析周期'
        },
    },
    {
        label: '审核截止时间',
        name: 'audit_deadline',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入审核截止时间'
        },
    },
    {
        label: '审核周期',
        name: 'audit_cycle',
        type: 'input',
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
        type: 'input',
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '请输入项目整体周期'
        },
    },
    {
        label: '产品线',
        name: 'product_line',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入产品线'
        },
    },
    {
        label: '分析类型',
        name: 'analysis_type',
        type: 'select',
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
        type: 'number',
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => {
                    if (!value && value !== 0) {
                        return Promise.reject('请输入分析金额');
                    } else if (!decimalNumRe.test(value.toString())) {
                        return Promise.reject('请输入正确的分析金额');
                    }
                    return Promise.resolve();
                }
            }
        ],
        props: {
            min: 0,
            step: 0.01,
            style: { width: '100%' },
            placeholder: '请输入分析金额'
        },
    },
];

export const groupData = [
    {
        label: '分组信息是否审核',
        name: 'is_group_audit',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请选择分组信息是否审核',
        },
    },
    {
        label: '分组信息',
        name: 'group_info',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入分组信息'
        },
    },
];

export const cloudData = [
    {
        label: '云平台账号',
        name: 'cloud_account',
        type: 'input',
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
        type: 'select',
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

// 仅分析
export const onlyAnalyzeData: ObjType[] = [
    {
        label: '分析开始时间',
        name: 'analysis_start_time',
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
            placeholder: '请输入分析开始时间'
        },
    },
    {
        label: '分析截止时间',
        name: 'analysis_deadline',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入分析截止时间'
        },
    },
    {
        label: '分析周期',
        name: 'analysis_cycle',
        type: 'input',
        rules: cycleChange('分析周期'),
        props: {
            addonAfter: '天',
            placeholder: '请输入分析周期'
        },
    },
    {
        label: '审核截止时间',
        name: 'audit_deadline',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入审核截止时间'
        },
    },
    {
        label: '审核周期',
        name: 'audit_cycle',
        type: 'input',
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
        type: 'input',
        props: {
            disabled: true,
            addonAfter: '天',
            placeholder: '请输入项目整体周期'
        },
    },
    {
        label: '产品线',
        name: 'product_line',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入产品线'
        },
    },
    {
        label: '分析类型',
        name: 'analysis_type',
        type: 'select',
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

export const stateMap: ObjType = {
    0: highThroughputData,
    1: highThroughputData,
    2: highThroughputData,
    3: highThroughputData,
    4: onlyAnalyzeData,
};
