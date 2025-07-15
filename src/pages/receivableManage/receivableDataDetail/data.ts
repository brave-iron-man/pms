export const marginBottom = { marginBottom: 24 };

export const contractColumns = [
    {
        title: '合同编号',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '合同生效日期',
        width: 150,
        props: {
            tableName: 'm_contract',
            showTime: true,
        },
    },
    {
        title: '合同类型',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '合同名称',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '客户单位',
        dataIndex: 'increment_type',
        width: 180,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
        },
    },
    {
        title: '课题组',
        dataIndex: 'name_cn',
        width: 150,
        props: {
            tableName: 'm_group',
            singleSeach: true,
        },
    },
    {
        title: '课题组负责人',
        dataIndex: 'name_cn',
        width: 150,
        props: {
            tableName: 'm_group',
            singleSeach: true,
        },
    },
    {
        title: '客户姓名',
        dataIndex: 'group_director',
        width: 150,
        props: {
            tableName: 'm_group',
            singleSeach: true,
        },
    },
    {
        title: '客户电话',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSeach: true,
        },
    },
    {
        title: '客户邮箱',
        dataIndex: 'sale_man',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
        },
    },
    {
        title: "乙方单位",
        dataIndex: "collected_amount",
        width: 140,
        props: {
            tableName: "m_contract",
            singleSearch: true,
        },
    },
    {
        title: '销售姓名',
        dataIndex: 'effective_date',
        width: 180,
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
            singleSeach: true,
        },
    },
    {
        title: '销售电话',
        dataIndex: 'total_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
        },
    },
    {
        title: '合同金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已开票金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已收款金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '总收款金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已开题金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已结题金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '增值金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已用增值金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
];

export const invoiceColumns = [
    {
        title: '发票申请单号',
        dataIndex: 'invoice_code',
        width: 150,
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
        },
    },
    {
        title: '发票申请人',
        dataIndex: 'invoice_code',
        width: 150,
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
        },
    },
    {
        title: '发票所有人',
        dataIndex: 'invoice_code',
        width: 150,
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
        },
    },
    {
        title: '所属大区',
        dataIndex: 'invoice_code',
        width: 150,
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
        },
    },
    {
        title: '所属区域',
        dataIndex: 'invoice_code',
        width: 150,
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
        },
    },
    {
        title: '发票号',
        dataIndex: 'invoice_code',
        width: 150,
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
        },
    },
    {
        title: '开票日期',
        dataIndex: 'invoice_code',
        width: 150,
        props: {
            tableName: 'm_invoice',
            showTime: true,
        },
    },
    {
        title: '开票抬头',
        dataIndex: 'invoice_code',
        width: 150,
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
        },
    },
    {
        title: '发票类型',
        dataIndex: 'invoice_code',
        width: 150,
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
        },
    },
    {
        title: '税率',
        dataIndex: 'invoice_code',
        width: 150,
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
            searchTypeValue: 'number',
        },
    },
    {
        title: '不含税金额',
        dataIndex: 'invoice_code',
        width: 150,
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
            searchTypeValue: 'number',
        },
    },
    {
        title: '税额',
        dataIndex: 'invoice_code',
        width: 150,
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
            searchTypeValue: 'number',
        },
    },
    {
        title: '价税合计',
        dataIndex: 'invoice_code',
        width: 150,
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
            searchTypeValue: 'number',
        },
    },
    {
        title: '发票状态',
        dataIndex: 'invoice_code',
        width: 150,
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
        },
    },
    {
        title: '发票账龄',
        dataIndex: 'invoice_code',
        width: 150,
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
            searchTypeValue: 'number',
        },
    },
    {
        title: '已核销金额',
        dataIndex: 'invoice_code',
        width: 150,
        props: {
            tableName: 'm_invoice',
            singleSearch: true,
            searchTypeValue: 'number',
        },
    },
    {
        title: '应收余额',
        dataIndex: 'invoice_code',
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
        title: '任务单状态',
        dataIndex: 'task_status',
        width: 150,
        props: {
            tableName: 'm_task',
            singleSearch: true,
        },
    },
    {
        title: '子项目编号',
        dataIndex: 'task_status',
        width: 150,
        props: {
            tableName: 'm_task',
            singleSearch: true,
        },
    },
    {
        title: '开题单号',
        dataIndex: 'task_status',
        width: 150,
        props: {
            tableName: 'm_task',
            singleSearch: true,
        },
    },
    {
        title: '开题单类型',
        dataIndex: 'task_status',
        width: 150,
        props: {
            tableName: 'm_task',
            singleSearch: true,
        },
    },
    {
        title: '开题样本数量',
        dataIndex: 'task_status',
        width: 150,
        props: {
            tableName: 'm_task',
            singleSearch: true,
            searchTypeValue: 'number',
        },
    },
    {
        title: '开题金额',
        dataIndex: 'task_status',
        width: 150,
        props: {
            tableName: 'm_task',
            singleSearch: true,
            searchTypeValue: 'number',
        },
    },
    {
        title: '测序平台',
        dataIndex: 'task_status',
        width: 150,
        props: {
            tableName: 'm_task',
            singleSearch: true,
            searchTypeValue: 'number',
        },
    },
    {
        title: '入库单号',
        dataIndex: 'task_status',
        width: 150,
        props: {
            tableName: 'm_task',
            singleSearch: true,
            searchTypeValue: 'number',
        },
    },
    {
        title: '收样日期',
        dataIndex: 'task_status',
        width: 150,
        props: {
            tableName: 'm_task',
            showTime: true,
        },
    },
    {
        title: '开题日期',
        dataIndex: 'task_status',
        width: 150,
        props: {
            tableName: 'm_task',
            showTime: true,
        },
    },
    {
        title: '结题日期',
        dataIndex: 'task_status',
        width: 150,
        props: {
            tableName: 'm_task',
            showTime: true,
        },
    },
    {
        title: '结题金额',
        dataIndex: 'task_status',
        width: 150,
        props: {
            tableName: 'm_task',
            singleSearch: true,
            searchTypeValue: 'number',
        },
    },
    {
        title: '结题核销金额',
        dataIndex: 'task_status',
        width: 150,
        props: {
            tableName: 'm_task',
            singleSearch: true,
            searchTypeValue: 'number',
        },
    },
    {
        title: '结题应收金额',
        dataIndex: 'task_status',
        width: 150,
        props: {
            tableName: 'm_task',
            singleSearch: true,
            searchTypeValue: 'number',
        },
    },
    {
        title: '应收账龄',
        dataIndex: 'task_status',
        width: 150,
        props: {
            tableName: 'm_task',
            singleSearch: true,
            searchTypeValue: 'number',
        },
    },
];