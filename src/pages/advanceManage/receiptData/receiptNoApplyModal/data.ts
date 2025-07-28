export const columns = [
    {
        title: '申请单号',
        dataIndex: 'flow_no',
        fixed: 'left',
        width: 150,
        props: {
            tableName: 'p_advances',
            singleSearch: true,
        },
    },
    {
        title: '垫款金额',
        dataIndex: 'make_advances_amount',
        width: 150,
        props: {
            tableName: 'p_advances',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '所属销售',
        dataIndex: 'sale_man',
        width: 180,
        props: {
            tableName: 'p_advances',
            singleSearch: true,
        },
    },
    {
        // TODO：待定
        title: '所属部门',
        dataIndex: 'department',
        width: 180,
        props: {
            tableName: 'p_advances',
            singleSearch: true,
        },
    },
    {
        // TODO：待定
        title: '所属大区',
        dataIndex: 'region',
        width: 120,
        props: {
            tableName: 'p_advances',
            singleSearch: true,
        },
    },
    {
        // TODO：待定
        title: '所属区域',
        dataIndex: 'area',
        width: 150,
        props: {
            tableName: 'p_advances',
            singleSearch: true,
        },
    },
    {
        title: '合同编号',
        dataIndex: 'contract_code',
        width: 150,
        props: {
            tableName: 'p_advances',
            singleSearch: true,
        },
    },
    {
        title: '客户单位',
        dataIndex: 'customer_name',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_customer',
            singleSearch: true,
        },
    },
    {
        title: '客户姓名',
        dataIndex: 'contact_name',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSearch: true,
        },
    },
    {
        title: '发票号',
        dataIndex: 'invoice_no',
        width: 120,
        props: {
            tableName: 'p_advances',
            singleSearch: true,
        },
    },
    {
        title: "开题单号",
        dataIndex: "task_code",
        width: 140,
        props: {
            tableName: "p_advances",
            singleSearch: true,
        },
    },
    {
        title: '收款单号',
        dataIndex: 'receipt_no',
        width: 120,
        props: {
            tableName: 'p_advances',
            singleSearch: true,
        },
    },
    {
        title: '收款单位',
        dataIndex: 'customer_name',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_customer',
            singleSearch: true,
        },
    },
    {
        title: '付款单位',
        dataIndex: 'part_b_company',
        width: 120,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        title: '付款日期',
        dataIndex: 'payment_date',
        width: 150,
        props: {
            tableName: 'm_receipt',
            showTime: true,
        },
    },
    {
        title: '收款金额',
        dataIndex: 'receipt_amount',
        width: 120,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
];

export const fieldsMap: Record<string, string> = {
    customer_name: 'name_cn',
    contact_name: 'name_cn',
};