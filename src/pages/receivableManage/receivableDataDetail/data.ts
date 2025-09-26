export const marginBottom = { marginBottom: 24 };

export const contractColumns = [
    {
        title: '合同编号',
        dataIndex: 'contract_code',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '合同生效日期',
        dataIndex: 'effective_date',
        width: 180,
        props: {
            tableName: 'm_contract',
            showTime: true,
        },
    },
    {
        title: '合同类型',
        dataIndex: 'contract_type',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '合同名称',
        dataIndex: 'contractName',
        alias: 'name_cn',
        width: 200,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '客户单位',
        dataIndex: 'customerName',
        alias: 'name_cn',
        width: 180,
        props: {
            tableName: 'm_customer',
            singleSearch: true,
        },
    },
    {
        title: '课题组',
        dataIndex: 'groupName',
        alias: 'name_cn',
        width: 150,
        props: {
            tableName: 'm_group',
            singleSearch: true,
        },
    },
    {
        title: '课题组负责人',
        dataIndex: 'group_director',
        width: 150,
        props: {
            tableName: 'm_group',
            singleSearch: true,
        },
    },
    {
        title: '客户姓名',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 150,
        props: {
            tableName: 'm_contact',
            singleSearch: true,
        },
    },
    {
        title: '客户电话',
        dataIndex: 'mobile',
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSearch: true,
        },
    },
    {
        title: '客户邮箱',
        dataIndex: 'email',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: "乙方单位",
        dataIndex: "part_b_company",
        width: 200,
        props: {
            tableName: "m_contract",
            singleSearch: true,
        },
    },
    {
        title: '销售姓名',
        dataIndex: 'sale_man',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '销售邮箱',
        dataIndex: 'customerName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_customer',
            singleSearch: true,
        },
    },
    {
        title: '销售电话',
        dataIndex: 'sale_email',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '合同金额',
        dataIndex: 'total_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已开票金额',
        dataIndex: 'invoiced_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已收款金额',
        dataIndex: 'collected_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '总收款金额',
        dataIndex: 'total_collected_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已开题金额',
        dataIndex: 'proposed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已结题金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '增值金额',
        dataIndex: 'increment_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已用增值金额',
        dataIndex: 'incremented_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
];

export const invoiceColumns = [
    {
        title: '发票申请单号',
        dataIndex: 'apply_no',
        width: 150,
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
        },
    },
    {
        title: '发票申请人',
        dataIndex: 'apply_username',
        width: 150,
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
        },
    },
    {
        title: '发票所有人',
        dataIndex: 'own_username',
        width: 150,
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
        },
    },
    {
        title: '所属大区',
        dataIndex: 'region',
        width: 150,
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
        },
    },
    {
        title: '所属区域',
        dataIndex: 'area',
        width: 150,
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
        },
    },
    {
        title: '发票号',
        dataIndex: 'invoice_no',
        width: 150,
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
        },
    },
    {
        title: '开票日期',
        dataIndex: 'invoice_date',
        width: 150,
        props: {
            tableName: 'm_invoice',
            showTime: true,
        },
    },
    {
        title: '开票抬头',
        dataIndex: 'header',
        width: 150,
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
        },
    },
    {
        title: '发票类型',
        dataIndex: 'type',
        width: 150,
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
        },
    },
    {
        title: '税率',
        dataIndex: 'tax_rate',
        width: 150,
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
            searchTypeValue: 'number',
        },
    },
    {
        title: '不含税金额',
        dataIndex: 'tax_inclusive_amount',
        width: 150,
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
            searchTypeValue: 'number',
        },
    },
    {
        title: '税额',
        dataIndex: 'tax_amount',
        width: 150,
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
            searchTypeValue: 'number',
        },
    },
    {
        title: '价税合计',
        dataIndex: 'total_amount',
        width: 150,
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
            searchTypeValue: 'number',
        },
    },
    {
        title: '发票状态',
        dataIndex: 'invoice_status',
        width: 150,
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
        },
    },
    {
        title: '发票账龄',
        dataIndex: 'invoice_age',
        width: 150,
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
            searchTypeValue: 'number',
        },
    },
    {
        title: '已核销金额',
        dataIndex: 'verification_amount',
        width: 150,
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
            searchTypeValue: 'number',
        },
    },
    {
        title: '应收余额',
        dataIndex: 'rec_amount',
        width: 150,
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
            searchTypeValue: 'number',
        },
    },
];

export const projectColumns = [
    {
        title: '开题单号',
        dataIndex: 'task_code',
        width: 150,
        props: {
            tableName: 'p_stateproposaltask',
            singleSearch: true,
        },
    },
    {
        title: '项目状态状态',
        dataIndex: 'project_status',
        width: 150,
        render: (data: ObjType) => data?.label,
        props: {
            tableName: 'p_stateproposaltask',
            checkboxOptions: [
                // {
                //     label: '待处理',
                //     value: -1
                // },
                {
                    label: '已开题',
                    value: 0
                },
                {
                    label: '建库中',
                    value: 1
                },
                {
                    label: '建库完成',
                    value: 2
                },
                {
                    label: '分析派单',
                    value: 3
                },
                {
                    label: '分析中',
                    value: 4
                },
                {
                    label: '已结题',
                    value: 5
                },
                {
                    label: '分析中',
                    value: 6
                },
            ],
        },
    },
    {
        title: '子项目编号',
        dataIndex: 'sub_project_code',
        width: 150,
        props: {
            tableName: 'p_stateproposaltask',
            singleSearch: true,
        },
    },
    {
        title: '任务单类型',
        dataIndex: 'task_type',
        width: 150,
        props: {
            tableName: 'p_stateproposaltask',
            singleSearch: true,
        },
    },
    {
        title: '开题样本数量',
        dataIndex: 'sample_num',
        width: 150,
        props: {
            tableName: 'p_stateproposaltask',
            singleSearch: true,
            searchTypeValue: 'number',
        },
    },
    {
        title: '入库单号',
        dataIndex: 'storage_codes',
        width: 150,
        props: {
            tableName: 'p_stateproposaltask',
            singleSearch: true,
        },
    },
    {
        title: '收样日期',
        dataIndex: 'collect_date',
        width: 150,
        props: {
            tableName: 'p_stateproposaltask',
            showTime: true,
        },
    },
    {
        title: '开题日期',
        dataIndex: 'proposal_start',
        width: 150,
        props: {
            tableName: 'p_stateproposaltask',
            showTime: true,
        },
    },
    {
        title: '结题日期',
        dataIndex: 'proposal_end',
        width: 150,
        props: {
            tableName: 'p_stateproposaltask',
            showTime: true,
        },
    },
    {
        title: '开题金额',
        dataIndex: 'opening_money',
        width: 150,
        props: {
            tableName: 'p_stateproposaltask',
            singleSearch: true,
            searchTypeValue: 'number',
        },
    },
    {
        title: '结题金额',
        dataIndex: 'closed_money',
        width: 150,
        props: {
            tableName: 'p_stateproposaltask',
            singleSearch: true,
            searchTypeValue: 'number',
        },
    },
    {
        title: '结题核销金额',
        dataIndex: 'written_closed_money',
        width: 150,
        props: {
            tableName: 'p_stateproposaltask',
            singleSearch: true,
            searchTypeValue: 'number',
        },
    },
    {
        title: '结题应收金额',
        dataIndex: 'rec_closing_money',
        width: 150,
        props: {
            tableName: 'p_stateproposaltask',
            singleSearch: true,
            searchTypeValue: 'number',
        },
    },
    {
        title: '应收账龄',
        dataIndex: 'rec_age',
        width: 150,
        props: {
            tableName: 'p_stateproposaltask',
            singleSearch: true,
            searchTypeValue: 'number',
        },
    },
];

export const columnsMap: Record<string, any> = {
    contract: contractColumns,
    invoice: invoiceColumns,
    project: projectColumns,
};

export const fieldsMap: Record<string, string> = {
    contractName: 'name_cn',
    customerName: 'name_cn',
    groupName: 'name_cn',
    contactName: 'name_cn',
};