import { decimalNumRe } from "@/utils/regular";
import { data } from "@remix-run/router";
const validator = (value: string, msg: string) => {
    if (!value && value) {
        return Promise.reject(`请输入${msg}`);
    }
    else if (!decimalNumRe.test(value)) {
        return Promise.reject(`请输入正确的${msg}`);
    }
    else if (Number(value) < 0) {
        return Promise.reject(`${msg}不能小于0`);
    }
    return Promise.resolve();
};

export const projectColumns: ObjType[] = [
    {
        title: "序号",
        dataIndex: "sort_num",
        with: 80,
        fixed: "left",
        align: 'center',
        render: (text: any, record: any, index: number) => index + 1
    },
    {
        title: '合同编号',
        dataIndex: 'contract_code',
        width: 150,
        fixed: 'left',
        align: 'center',
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        }
    },
    {
        title: '合同生效日期',
        dataIndex: 'effective_date',
        width: 180,
        align: 'center',
        props: {
            tableName: 'm_contract',
            showTime: true,
        }
    },
    {
        title: '合同状态',
        dataIndex: 'contract_status',
        width: 150,
        align: 'center',
        render: (data: ObjType) => data?.label,
        props: {
            tableName: 'm_contract',
            checkboxOptions: [
                {
                    label: '待处理',
                    value: -1,
                },
                {
                    label: '未启动',
                    value: 0,
                },
                {
                    label: '进行中',
                    value: 1,
                },
                {
                    label: '冻结',
                    value: 2,
                },
                {
                    label: '关闭',
                    value: 3,
                },
                {
                    label: '归档',
                    value: 4,
                },
            ],
        }
    },
    {
        title: '合同类型',
        dataIndex: 'contract_type',
        width: 150,
        align: 'center',
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        }
    },
    {
        title: '合同名称',
        dataIndex: 'contract_name',
        alias: 'name_cn',
        width: 200,
        align: 'center',
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        }
    },
    {
        title: '增值活动类型',
        dataIndex: 'increment_type',
        width: 180,
        align: 'center',
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        }
    },
    {
        title: '增值比例',
        dataIndex: 'increment_ratio',
        width: 150,
        align: 'center',
        render: (text: number) => text || text === 0 ? `${text}%` : text,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchTypeValue: 'number',
        }
    },
    {
        title: '增值状态',
        dataIndex: 'increment_status',
        width: 150,
        align: 'center',
        render: (data: ObjType) => data?.label,
        props: {
            tableName: 'm_contract',
            checkboxOptions: [
                {
                    label: '未启用',
                    value: -1,
                },
                {
                    label: '已启用',
                    value: 0,
                },
                {
                    label: '禁用',
                    value: 1,
                },
            ],
        }
    },
    {
        title: '客户单位',
        dataIndex: 'customer_name',
        alias: 'name_cn',
        width: 300,
        align: 'center',
        props: {
            tableName: 'm_customer',
            singleSearch: true,
        }
    },
    {
        title: '客户单位类型',
        dataIndex: 'cus_type',
        width: 180,
        align: 'center',
        props: {
            tableName: 'm_customer',
            singleSearch: true,
        }
    },
    {
        title: '课题组负责人',
        dataIndex: 'group_director',
        width: 180,
        align: 'center',
        props: {
            tableName: 'm_group',
            singleSearch: true,
        }
    },
    {
        title: '客户姓名',
        dataIndex: 'contact_name',
        alias: 'name_cn',
        width: 150,
        align: 'center',
        props: {
            tableName: 'm_contact',
            singleSearch: true,
        }
    },
    {
        title: '客户电话',
        dataIndex: 'contact_mobile',
        alias: 'mobile',
        width: 150,
        align: 'center',
        props: {
            tableName: 'm_contact',
            singleSearch: true,
        }
    },
    {
        title: '客户邮箱',
        dataIndex: 'contact_email',
        alias: 'email',
        width: 150,
        align: 'center',
        props: {
            tableName: 'm_contact',
            singleSearch: true,
        }
    },
    {
        title: '客户地址',
        dataIndex: 'contact_address',
        alias: 'address',
        width: 300,
        align: 'center',
        props: {
            tableName: 'm_contact',
            singleSearch: true,
        }
    },
    {
        title: '乙方单位',
        dataIndex: 'part_b_company',
        width: 300,
        align: 'center',
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        }
    },
    {
        title: '销售姓名',
        dataIndex: 'part_b_contact',
        width: 150,
        align: 'center',
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        }
    },
    {
        title: '销售部门',
        dataIndex: 'sale_dept',
        width: 150,
        align: 'center',
    },
    {
        title: '是否返还',
        dataIndex: 'return_status',
        width: 150,
        align: 'center',
        render: (data: ObjType) => data?.label,
        props: {
            tableName: 'm_contract',
            checkboxOptions: [
                {
                    label: '待处理',
                    value: -1,
                },
                {
                    label: '待返还',
                    value: 0,
                },
                {
                    label: '已返还',
                    value: 1,
                },
                {
                    label: '无需返还',
                    value: 2,
                },
            ],
        }
    },
    {
        title: '邮寄日期',
        dataIndex: 'post_date',
        width: 150,
        align: 'center',
        props: {
            tableName: 'm_contract',
            showTime: true,
        }
    },
    {
        title: '合同返还日期',
        dataIndex: 'return_date',
        width: 180,
        align: 'center',
        props: {
            tableName: 'm_contract',
            showTime: true,
        }
    },
    {
        title: '合同创建人',
        dataIndex: 'contract_insert_username',
        alias: 'insert_username',
        width: 150,
        align: 'center',
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        }
    },
    {
        title: '创建日期',
        dataIndex: 'contract_insert_time',
        alias: 'insert_time',
        width: 150,
        align: 'center',
        props: {
            tableName: 'm_contract',
            showTime: true,
        }
    },
    {
        title: '合同签约人',
        dataIndex: 'sign_username',
        width: 150,
        align: 'center',
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        }
    },
    {
        title: '合同金额',
        dataIndex: 'total_amount',
        width: 150,
        align: 'center',
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchTypeValue: 'number',
        }
    },
    {
        title: '已开票金额',
        dataIndex: 'invoiced_amount',
        width: 150,
        align: 'center',
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchTypeValue: 'number',
        }
    },
    {
        title: '已收款金额',
        dataIndex: 'collected_amount',
        width: 150,
        align: 'center',
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchTypeValue: 'number',
        }
    },
    {
        title: '转出金额',
        dataIndex: 'transfer_out_amount',
        width: 150,
        align: 'center',
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchTypeValue: 'number',
        }
    },
    {
        title: '转入金额',
        dataIndex: 'transfer_in_amount',
        width: 150,
        align: 'center',
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchTypeValue: 'number',
        }
    },
    {
        title: '总收款金额',
        dataIndex: 'total_collected_amount',
        width: 150,
        align: 'center',
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchTypeValue: 'number',
        }
    },
    {
        title: '已开题金额',
        dataIndex: 'proposed_amount',
        width: 150,
        align: 'center',
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchTypeValue: 'number',
        }
    },
    {
        title: '已结题金额',
        dataIndex: 'completed_amount',
        width: 150,
        align: 'center',
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchTypeValue: 'number',
        }
    },
    {
        title: '可开题金额',
        dataIndex: 'open_proposal_amount',
        width: 150,
        align: 'center',
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchTypeValue: 'number',
        }
    },
    {
        title: '开票应收金额',
        dataIndex: 'invoice_rec_amount',
        width: 180,
        align: 'center',
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchTypeValue: 'number',
        }
    },
    {
        title: '结题应收金额',
        dataIndex: 'completed_rec_amount',
        width: 180,
        align: 'center',
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchTypeValue: 'number',
        }
    },
    {
        title: '坏账类型',
        dataIndex: 'bad_debt_type',
        width: 150,
        align: 'center',
        editable: true,
        fixed: 'right',
        type: 'select',
        options: [
            // {
            //     label: '非坏账',
            //     value: 0
            // },
            {
                label: '项目坏账',
                value: 1,
            },
            {
                label: '项目坏账+发票坏账',
                value: 2,
            },
            {
                label: '结算坏账',
                value: 3,
            },
        ],
        rules: [
            {
                required: true,
                validator: (rule: any, value: number) => {
                    if (!value && value !== 0) {
                        return Promise.reject('请选择坏账类型');
                    }
                    return Promise.resolve();
                }
            },
        ],
        props: {
            tableName: 'p_baddebt_contract',
            singleSearch: true,
        }
    },
    {
        title: '发票坏账金额',
        dataIndex: 'bad_invoice_amount',
        width: 180,
        align: 'center',
        editable: true,
        fixed: 'right',
        // rules: [
        //     {
        //         required: true,
        //         validator: (rule: any, value: string) => validator(value, '发票坏账金额')
        //     },
        // ],
        props: {
            tableName: 'p_baddebt_contract',
            singleSearch: true,
            searchTypeValue: 'number',
        }
    },
    {
        title: '项目坏账金额',
        dataIndex: 'bad_project_amount',
        width: 180,
        align: 'center',
        editable: true,
        fixed: 'right',
        // rules: [
        //     {
        //         required: true,
        //         validator: (rule: any, value: string) => validator(value, '项目坏账金额')
        //     },
        // ],
        props: {
            tableName: 'p_baddebt_contract',
            singleSearch: true,
            searchTypeValue: 'number',
        }
    },
    {
        title: '结算坏账金额',
        dataIndex: 'bad_completed_amount',
        width: 180,
        align: 'center',
        editable: true,
        fixed: 'right',
        // rules: [
        //     {
        //         required: true,
        //         validator: (rule: any, value: string) => validator(value, '结算坏账金额')
        //     },
        // ],
        props: {
            tableName: 'p_baddebt_contract',
            singleSearch: true,
            searchTypeValue: 'number',
        }
    },
];

export const invoiceColumns: ObjType[] = [
    {
        title: "序号",
        dataIndex: "sort_num",
        with: 80,
        align: 'center',
        fixed: "left",
        render: (text: any, record: any, index: number) => index + 1
    },
    {
        title: '合同编号',
        dataIndex: 'contract_code',
        align: 'center',
        fixed: 'left',
        // width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        }
    },
    {
        title: '发票号',
        dataIndex: 'invoice_no',
        align: 'center',
        // width: 150,
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
        }
    },
    {
        title: '开票日期',
        dataIndex: 'invoice_date',
        // width: 150,
        align: 'center',
        props: {
            tableName: 'm_invoice',
            showTime: true,
        }
    },
    {
        title: '开票金额',
        dataIndex: 'total_amount',
        // width: 150,
        align: 'center',
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
            searchTypeValue: 'number',
        }
    },
    {
        title: '已核销金额',
        dataIndex: 'verification_amount',
        // width: 150,
        align: 'center',
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
            searchTypeValue: 'number',
        }
    },
    {
        title: '未核销金额',
        dataIndex: 'rec_amount',
        // width: 150,
        align: 'center',
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
            searchTypeValue: 'number',
        }
    },
    {
        title: '坏账金额',
        dataIndex: 'bad_debt_amount',
        // width: 150,
        align: 'center',
        editable: true,
        fixed: 'right',
        rules: [
            {
                required: true,
                validator: (rule: any, value: string) => validator(value, '坏账金额')
            },
        ],
        props: {
            tableName: 'p_baddebt_invoice',
            singleSearch: true,
            searchTypeValue: 'number',
        }
    },
];

export const columnsMap: ObjType = {
    project: projectColumns,
    invoice: invoiceColumns,
}

// 保存和提交接口用到这些映射字段
export const fieldsMap: Record<string, string> = {
    contract_name: 'name_cn',
    customer_name: 'name_cn',
    contact_name: 'name_cn',
    contact_mobile: 'mobile',
    contact_email: 'email',
    contact_address: 'address',
    contract_insert_username: 'insert_username',
    contract_insert_time: 'insert_time',
};

export const marginBottom = { marginBottom: 24 };

export interface IProps {
    id?: string; // 申请单id
    type: string; // 节点类型：apply-申请、review-审核
    activeKey: string;
    list?: () => void;
}

export const contractStatus = ['return_status', 'increment_status'];

export const contractEditFields = ['bad_debt_type', 'bad_invoice_amount', 'bad_project_amount', 'bad_completed_amount'];
export const invoiceEditFields = ['bad_debt_amount'];

export const editFields: Record<string, string[]> = { project: contractEditFields, invoice: invoiceEditFields };

export const headerStyle: React.CSSProperties = { position: 'sticky', top: 0, boxShadow: '0 0 0px 24px rgb(240, 242, 245)' };
