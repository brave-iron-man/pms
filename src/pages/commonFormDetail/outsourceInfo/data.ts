import { decimalNumRe } from '@/utils/regular';
const amountValidator = (value: number, msg: string) => {
    if (!value && value !== 0) {
        return Promise.reject(`请输入${msg}`);
    } else if (!decimalNumRe.test(value.toString())) {
        return Promise.reject(`请输入正确的${msg}`);
    }
    return Promise.resolve();
};

// 委外项目开题
export const outsourceProjectProposal = [
    {
        label: '委外金额',
        name: 'outsource_amount',
        type: 'number',
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '委外金额')
            }
        ],
        props: {
            min: 0,
            step: 0.01,
            style: { width: '100%' },
            placeholder: '请输入委外金额'
        }
    },
    {
        label: '委外合同号',
        name: 'outsource_contract_code',
        type: 'input',
        props: {
            placeholder: '请输入委外合同号'
        }
    },
    {
        label: '委外单位',
        name: 'outsource_unit',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '委外单位'
        }
    },
    {
        label: '委外联系人',
        name: 'outsource_contact',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '委外联系人'
        }
    },
    {
        label: '委外地址',
        name: 'outsource_address',
        type: 'input',
        span: 24,
        props: {
            disabled: true,
            placeholder: '委外地址'
        }
    },
];

// 委外数据返回
export const outsourceDataReturn = [
    {
        label: '委外金额',
        name: 'outsource_amount',
        type: 'number',
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => amountValidator(value, '委外金额')
            }
        ],
        props: {
            min: 0,
            step: 0.01,
            disabled: true,
            style: { width: '100%' },
            placeholder: '委外金额'
        }
    },
    {
        label: '委外合同号',
        name: 'outsource_contract_code',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '委外合同号'
        }
    },
    {
        label: '委外单位',
        name: 'outsource_unit',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '委外单位'
        }
    },
    {
        label: '委外联系人',
        name: 'outsource_contact',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '委外联系人'
        }
    },
    {
        label: '委外地址',
        name: 'outsource_address',
        type: 'input',
        span: 24,
        props: {
            disabled: true,
            placeholder: '委外地址'
        }
    },
];



export const getOutsourceData = ({ webOperateType, proposalType, outsourceType, analyzeTodoType, isOutsource }: ObjType) => {
    if (!webOperateType && webOperateType !== 0) return [];
    if (webOperateType === 2) {
        return outsourceType === 1 ? outsourceProjectProposal : outsourceType === 2 ? outsourceDataReturn : [];
    } else if (webOperateType === 3) {
        return analyzeTodoType === 3 ? outsourceProjectProposal : [];
    } else if (webOperateType === 4) {
        return isOutsource ? outsourceProjectProposal : [];
    } else if (webOperateType === 5) {
        const proposalTypes = [11, 12, 13];
        return proposalTypes.includes(proposalType) ? outsourceDataReturn : [];
    }
    return [];
};