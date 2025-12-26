import { decimalNumRe } from '@/utils/regular';
import { getNumThousandth, getAmountThousandth } from '@/utils/tools';
export const formItems = [
    {
        type: 'input',
        label: '申请单号',
        name: 'flow_no',
        componentProps: {
            disabled: true,
            placeholder: '系统自动生成',
        }
    },
    {
        type: 'userAllListByUserDept',
        label: '所属销售',
        name: 'sale_man_id',
        rules: [{ required: true, message: '请选择所属销售' }],
        componentProps: {
            deptNos: [3],
            isRandom: false,
            placeholder: '请选择所属销售',
        }
    },
    {
        type: 'input',
        label: '用户部门',
        name: 'sale_dept',
        componentProps: {
            disabled: true,
            placeholder: '用户部门',
        }
    },
    {
        type: 'search',
        label: '收款单号',
        name: 'receipt_no',
        rules: [{ required: true, message: '请选择收款单号' }],
        componentProps: {
            readOnly: true,
            enterButton: '添加',
            placeholder: '请选择收款单号',
        }
    },
    {
        type: 'input',
        label: '收款单位',
        name: 'part_b_company',
        componentProps: {
            disabled: true,
            placeholder: '收款单位',
        }
    },
    {
        type: 'input',
        label: '付款单位',
        name: 'name_cn',
        componentProps: {
            disabled: true,
            placeholder: '付款单位',
        }
    },
    {
        type: 'input',
        label: '付款日期',
        name: 'payment_date',
        componentProps: {
            disabled: true,
            placeholder: '付款日期',
        }
    },
    {
        type: 'inputNumber',
        label: '收款金额',
        name: 'receipt_amount',
        componentProps: {
            disabled: true,
            placeholder: '收款金额',
            formatter: (value: number) => getAmountThousandth({ value, isDefaultValue: false }),
            parser: (value: string = '') => Number(value.replace(/,/g, '')),
        }
    },
    {
        type: 'inputNumber',
        label: '未核销金额',
        name: 'un_verification_amount',
        componentProps: {
            disabled: true,
            placeholder: '未核销金额',
            formatter: (value: number) => getAmountThousandth({ value, isDefaultValue: false }),
            parser: (value: string = '') => Number(value.replace(/,/g, '')),
        }
    },
    {
        type: 'inputNumber',
        label: '未垫款金额',
        name: 'un_make_advances_amount',
        componentProps: {
            disabled: true,
            placeholder: '未垫款金额',
            formatter: (value: number) => getAmountThousandth({ value, isDefaultValue: false }),
            parser: (value: string = '') => Number(value.replace(/,/g, '')),
        }
    },
    {
        type: 'textarea',
        label: '收款单备注',
        name: 'remark',
        span: 24,
        componentProps: {
            disabled: true,
            placeholder: '收款单备注',
        }
    },
    {
        type: 'search',
        label: '合同编号',
        name: 'contract_code',
        rules: [{ required: true, message: '请选择合同编号' }],
        componentProps: {
            readOnly: true,
            enterButton: '添加',
            placeholder: '请选择合同编号',
        }
    },
    {
        type: 'input',
        label: '客户单位',
        name: 'customer_name',
        componentProps: {
            disabled: true,
            placeholder: '客户单位',
        }
    },
    {
        type: 'input',
        label: '客户姓名',
        name: 'contact',
        componentProps: {
            disabled: true,
            placeholder: '客户姓名',
        }
    },
    {
        type: 'search',
        label: '发票号',
        name: 'invoice_no',
        // rules: [{ required: true, message: '请选择发票号' }],
        componentProps: {
            readOnly: true,
            enterButton: '添加',
            placeholder: '请选择发票号',
        }
    },
    {
        type: 'search',
        label: '开题单号',
        name: 'task_code',
        // rules: [{ required: true, message: '请选择开题单号' }],
        componentProps: {
            readOnly: true,
            enterButton: '添加',
            placeholder: '请选择开题单号',
        }
    },
    {
        type: 'inputNumber',
        label: '垫款金额',
        name: 'make_advances_amount',
        rules: [{
            required: true,
            validator: (rule: any, value: string | number) => {
                const v =
                    typeof value === 'string' ? value.replace(/,/g, '') : value?.toString();
                if (!v) {
                    return Promise.reject('请输入垫款金额');
                } else if (!decimalNumRe.test(v)) {
                    return Promise.reject('垫款金额必须为数字');
                }
                return Promise.resolve();
            }
        }],
        componentProps: {
            min: 0,
            step: 0.01,
            placeholder: '请输入垫款金额',
            formatter: (value: number) => getAmountThousandth({ value }),
            parser: (value: string = '') => Number(value.replace(/,/g, '')),
        }
    },
    {
        type: 'textarea',
        label: '申请原因',
        name: 'reason',
        span: 24,
        componentProps: {
            placeholder: '请输入申请原因',
        }
    },
];

export const headerStyle: ObjType = { position: 'sticky', top: 0, zIndex: 1, marginBottom: 24, boxShadow: '0 24px 0px #f5f5f5' };












