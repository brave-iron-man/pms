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
        isSubmit: true,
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
        isSubmit: true,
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
            placeholder: '请输入委外单位'
        }
    },
    {
        label: '委外联系人',
        name: 'outsource_contact',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入委外联系人'
        }
    },
    {
        label: '委外地址',
        name: 'outsource_address',
        type: 'input',
        span: 23,
        props: {
            disabled: true,
            placeholder: '请输入委外地址'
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
            placeholder: '请输入委外金额'
        }
    },
    {
        label: '委外合同号',
        name: 'outsource_contract_code',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入委外合同号'
        }
    },
    {
        label: '委外单位',
        name: 'outsource_unit',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入委外单位'
        }
    },
    {
        label: '委外联系人',
        name: 'outsource_contact',
        type: 'input',
        props: {
            disabled: true,
            placeholder: '请输入委外联系人'
        }
    },
    {
        label: '委外地址',
        name: 'outsource_address',
        type: 'input',
        span: 23,
        props: {
            disabled: true,
            placeholder: '请输入委外地址'
        }
    },
];



export const getOutsourceData = (type: string) => {
    if (type === 'outsourceProjectProposal') {
        return outsourceProjectProposal
    } else if (type === 'outsourceDataReturn') {
        return outsourceDataReturn
    } else if (type === 'analyzeTodoList') {
        return outsourceDataReturn
    } else if (type === 'terminateOrderSettle') {
        return outsourceProjectProposal;
    } else if (type === 'terminateProposalSettle') {
        return outsourceDataReturn;
    }
    return [];
};