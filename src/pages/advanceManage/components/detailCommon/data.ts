import { values } from "mobx";

export const formItems = [
    {
        type: 'input',
        label: '申请单号',
        name: 'apply_code',
        componentProps: {
            disabled: true,
        }
    },
    {
        type: 'select',
        label: '所属销售',
        name: 'sales_name',
        rules: [{ required: true, message: '请选择所属销售' }]
    },
    {
        type: 'input',
        label: '用户部门',
        name: 'part',
        componentProps: {
            disabled: true,
        }
    },
    {
        type: 'inputSearch',
        label: '收款单号',
        name: 'receipt_code',
        rules: [{ required: true, message: '请选择收款单号' }],
        componentProps: {
            readOnly: true,
            enterButton: '添加'
        }
    },
    {
        type: 'input',
        label: '收款单位',
        name: 'receipt_company',
        componentProps: {
            disabled: true,
        }
    },
    {
        type: 'input',
        label: '付款单位',
        name: 'payment_company',
        componentProps: {
            disabled: true,
        }
    },
    {
        type: 'input',
        label: '付款日期',
        name: 'payment_date',
        componentProps: {
            disabled: true,
        }
    },
    {
        type: 'input',
        label: '收款金额',
        name: 'receipt_amount',
        componentProps: {
            disabled: true,
        }
    },
    {
        type: 'input',
        label: '未核销金额',
        name: 'unwritten_amount',
        componentProps: {
            disabled: true,
        }
    },
    {
        type: 'textarea',
        label: '收款单备注',
        name: 'receipt_remark',
        span: 24,
        componentProps: {
            disabled: true,
        }
    },
    {
        type: 'inputSearch',
        label: '合同编号',
        name: 'contract_code',
        rules: [{ required: true, message: '请选择合同编号' }],
        componentProps: {
            readOnly: true,
            enterButton: '添加'
        }
    },
    {
        type: 'input',
        label: '客户单位',
        name: 'customer_unit',
        componentProps: {
            disabled: true,
        }
    },
    {
        type: 'input',
        label: '客户姓名',
        name: 'customer_name',
        componentProps: {
            disabled: true,
        }
    },
    {
        type: 'input',
        label: '乙方单位',
        name: 'party_b_unit',
        componentProps: {
            disabled: true,
        }
    },
    {
        type: 'input',
        label: '乙方联系人',
        name: 'party_b_contact',
        componentProps: {
            disabled: true,
        }
    },
    {
        type: 'input',
        label: '用户部门',
        name: 'user_department',
        componentProps: {
            disabled: true,
        }
    },
    {
        type: 'inputSearch',
        label: '发票号',
        name: 'invoice_number',
        rules: [{ required: true, message: '请选择发票号' }],
        componentProps: {
            readOnly: true,
            enterButton: '添加'
        }
    },
    {
        type: 'inputSearch',
        label: '开题单号',
        name: 'opening_number',
        rules: [{ required: true, message: '请选择开题单号' }],
        componentProps: {
            readOnly: true,
            enterButton: '添加'
        }
    },
    {
        type: 'inputNumber',
        label: '垫款金额',
        name: 'pad_amount',
        rules: [{ required: true, message: '请输入垫款金额' }],
        componentProps: {
            min: 0,
            step: 0.01,
        }
    },
    {
        type: 'textarea',
        label: '申请原因',
        name: 'apply_reason',
        span: 24,
    },
    // {
    //     type: 'upload',
    //     label: '付款凭证',
    //     name: 'payment_proof',
    //     valuePropName: 'items',
    //     rules: [{ required: true, message: '请上传付款凭证' }],
    // },
];











