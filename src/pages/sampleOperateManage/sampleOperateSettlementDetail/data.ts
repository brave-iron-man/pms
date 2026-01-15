import { numRe, negativeDecimalNumRe, decimalNumRe } from '@/utils/regular';
import { getNumThousandth, getAmountThousandth } from "@/utils/tools";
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


export const headerStyle: ObjType = { position: 'sticky', top: 0, zIndex: 9, boxShadow: '0 24px 0px #f5f5f5' };
export const collapseStyle = { marginBottom: 24 };

// 合同信息
export const contractData: ObjType[] = [
    {
        label: '合同编号',
        name: 'contract_code',
        props: {
            placeholder: '请输入合同编号'
        }
    },
    {
        label: '合同名称',
        name: 'contract_name',
        props: {
            placeholder: '请输入合同名称'
        }
    },
    {
        label: '客户单位',
        name: 'customer_name',
        props: {
            placeholder: '请输入客户单位'
        }
    },
    {
        label: '客户姓名',
        name: 'contact_name',
        props: {
            placeholder: '请输入客户姓名'
        }
    },
    {
        label: '销售姓名',
        name: 'sale_man',
        props: {
            placeholder: '请输入销售姓名'
        }
    },
    {
        label: '乙方单位',
        name: 'part_b_company',
        props: {
            placeholder: '请输入乙方单位'
        }
    },
    {
        label: '客户级别',
        name: 'customer_level',
        props: {
            placeholder: '请输入客户级别'
        }
    },
    {
        label: '合同金额 ',
        name: 'total_amount',
        props: {
            placeholder: '请输入合同金额 '
        }
    },
    {
        label: '总收款金额',
        name: 'total_collected_amount',
        props: {
            placeholder: '请输入总收款金额'
        }
    },
    {
        label: '已开题金额',
        name: 'proposed_amount',
        props: {
            placeholder: '请输入已开题金额'
        }
    },
    {
        label: '可开题金额',
        name: 'open_proposal_amount',
        props: {
            placeholder: '请输入可开题金额'
        }
    },
];

// 子项目信息
export const subProjectData: ObjType[] = [
    {
        label: '子项目编号',
        name: 'project_code',
        props: {
            placeholder: '请输入子项目编号'
        }
    },
    {
        label: '产品名称',
        name: 'product_name',
        props: {
            placeholder: '请输入产品名称'
        }
    },
    {
        label: '实验平台',
        name: 'seq_machine',
        props: {
            placeholder: '请输入实验平台'
        }
    },
    {
        label: '测序策略',
        name: 'seq_type',
        props: {
            placeholder: '请输入测序策略'
        }
    },
    {
        label: '样本数量',
        name: 'sample_num',
        props: {
            placeholder: '请输入样本数量'
        }
    },
    {
        label: '样本单价',
        name: 'price',
        props: {
            placeholder: '请输入样本单价'
        }
    },
    {
        label: '子项目金额',
        name: 'project_price',
        props: {
            placeholder: '请输入子项目金额'
        }
    },
    {
        label: '已开题金额',
        name: 'proposed_amt',
        props: {
            placeholder: '请输入已开题金额'
        }
    },
    {
        label: '可开题金额',
        name: 'open_proposal_amt',
        props: {
            placeholder: '请输入可开题金额'
        }
    },
];

// 开题信息
export const proposalData: ObjType[] = [
    {
        label: '开题单号',
        name: 'task_code',
        component: 'input',
        props: {
            readOnly: true,
            placeholder: '系统自动生成'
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
        name: 'proposal_cycle',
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
        name: 'support_man_id',
        component: 'userAllListByDeptNo',
        valuePropName: 'value',
        rules: [
            {
                required: true,
                message: '请选择技术支持'
            }
        ],
        props: {
            deptNos: [5, 8, 10, 21, 22, 23],
            placeholder: '请选择技术支持',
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
        label: '样品结算类型',
        name: 'sample_settle_type',
        component: 'select',
        props: {
            options: [
                {
                    label: '干冰费',
                    value: 1,
                },
                {
                    label: '快递费',
                    value: 2,
                },
                {
                    label: '干冰+快递费',
                    value: 3,
                },
                {
                    label: '延期半年',
                    value: 4,
                },
                {
                    label: '延期一年',
                    value: 5,
                },
            ],
            showSearch: true,
            placeholder: '请选择样品结算类型',
        },
        rules: [
            {
                required: true,
                message: '请选择样品结算类型'
            }
        ],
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
        props: getNumberProps('请输入开题总金额')
    },
    {
        label: '实际开题金额',
        name: 'actual_proposal_amount',
        component: 'number',
        props: getNumberProps('请输入实际开题金额')
    },
    {
        label: '实际开题总金额',
        name: 'actual_total_proposal_amount',
        component: 'number',
        props: getNumberProps('请输入实际开题总金额')
    },
    {
        label: '关联单号',
        name: 'relation_number',
        component: 'input',
        props: {
            placeholder: '请输入关联单号,多个关联单号请用分号隔开'
        }
    },
    {
        label: '开题备注',
        name: 'remark',
        component: 'textarea',
        span: 24,
        props: {
            placeholder: '请输入开题备注'
        }
    },
];