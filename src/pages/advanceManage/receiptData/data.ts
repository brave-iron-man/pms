const checkboxOptions = [
    {
        label: '是',
        value: 1
    },
    {
        label: '否',
        value: -1
    },
];

// 未核销/未认领收款单
export const columns = [
    {
        title: '收款单号',
        dataIndex: 'receipt_no',
        width: 150,
        fixed: 'left',
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        title: '收款单位',
        dataIndex: 'name_cn',
        width: 180,
        props: {
            tableName: 'm_customer',
            singleSearch: true,
        },
    },
    {
        title: '付款单位',
        dataIndex: 'part_b_company',
        width: 180,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        title: '付款日期',
        dataIndex: 'payment_date',
        width: 180,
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
    {
        title: '已核销金额',
        dataIndex: 'verification_amount',
        width: 120,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已垫款金额',
        dataIndex: 'make_advances_amount',
        width: 120,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '未核销金额',
        dataIndex: 'un_verification_amount',
        width: 120,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '未垫款金额',
        dataIndex: 'un_make_advances_amount',
        width: 120,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '是否为个人客户',
        dataIndex: 'is_personal',
        width: 150,
        render: (text: number) => (text === 1 ? '是' : '否'),
        props: {
            checkboxOptions,
            tableName: 'm_receipt',
        },
    },
    {
        title: '币别',
        dataIndex: 'functional_currency',
        width: 150,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        title: '业务类型',
        dataIndex: 'business_type',
        width: 120,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        title: '创建日期',
        dataIndex: 'insert_time',
        width: 120,
        props: {
            tableName: 'm_receipt',
            showTime: true,
        },
    },
    {
        title: '创建人',
        dataIndex: 'insert_username',
        width: 120,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        title: "修改人",
        dataIndex: "update_username",
        width: 140,
        props: {
            tableName: "m_receipt",
            singleSearch: true,
        },
    },
    {
        title: '操作人员',
        dataIndex: 'update_username',
        width: 120,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        title: '备注',
        dataIndex: 'remark',
        width: 150,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        title: '操作时间',
        dataIndex: 'update_time',
        width: 150,
        props: {
            tableName: 'm_receipt',
            showTime: true,
        },
    },
];

// 已认领收款单
export const claimColumns = [
    {
        title: '收款单号',
        dataIndex: 'receipt_no',
        width: 150,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        title: '收款单位',
        dataIndex: 'name_cn',
        width: 180,
        props: {
            tableName: 'm_customer',
            singleSearch: true,
        },
    },
    {
        title: '付款单位',
        dataIndex: 'part_b_company',
        width: 180,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        title: '付款日期',
        dataIndex: 'payment_date',
        width: 180,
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
    {
        title: '已垫款金额',
        dataIndex: 'make_advances_amount',
        width: 120,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '是否为个人客户',
        dataIndex: 'is_personal',
        width: 150,
        render: (text: number) => (text === 1 ? '是' : '否'),
        props: {
            checkboxOptions,
            tableName: 'm_receipt',
        },
    },
    {
        title: '币别',
        dataIndex: 'functional_currency',
        width: 150,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        // TODO：待定
        title: '所属销售',
        dataIndex: 'sale_man',
        width: 120,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        // TODO：待定
        title: '所属部门',
        dataIndex: 'department',
        width: 120,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    // {
    //     // TODO：待定
    //     title: '所属大区',
    //     dataIndex: 'region',
    //     width: 120,
    //     props: {
    //         tableName: 'm_receipt',
    //         singleSearch: true,
    //     },
    // },
    // {
    //     // TODO：待定
    //     title: '所属区域',
    //     dataIndex: 'area',
    //     width: 120,
    //     props: {
    //         tableName: 'm_receipt',
    //         singleSearch: true,
    //     },
    // },
    {
        // TODO：待定
        title: '合同编号',
        dataIndex: 'contract_code',
        width: 120,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        // TODO：待定
        title: '客户单位',
        dataIndex: 'customer_unit',
        width: 120,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        // TODO：待定
        title: '课题组',
        dataIndex: 'group_name',
        width: 120,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        // TODO：待定
        title: '客户姓名',
        dataIndex: 'customer_name',
        width: 120,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        // TODO：待定
        title: '发票号',
        dataIndex: 'invoice_no',
        width: 120,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        // TODO：待定
        title: '核销/退款',
        dataIndex: 'write_off',
        width: 120,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '业务类型',
        dataIndex: 'business_type',
        width: 120,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        title: '创建日期',
        dataIndex: 'insert_time',
        width: 120,
        props: {
            tableName: 'm_receipt',
            showTime: true,
        },
    },
    {
        title: '创建人',
        dataIndex: 'insert_username',
        width: 120,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        title: "修改人",
        dataIndex: "update_username",
        width: 140,
        props: {
            tableName: "m_receipt",
            singleSearch: true,
        },
    },
    {
        title: '操作人员',
        dataIndex: 'update_username',
        width: 120,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        title: '备注',
        dataIndex: 'remark',
        width: 150,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        title: '操作时间',
        dataIndex: 'update_time',
        width: 150,
        props: {
            tableName: 'm_receipt',
            showTime: true,
        },
    },
];


// 已核销收款单
export const writeOffColumns = [
    {
        title: '收款单号',
        dataIndex: 'receipt_no',
        width: 150,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        title: '收款单位',
        dataIndex: 'name_cn',
        width: 180,
        props: {
            tableName: 'm_customer',
            singleSearch: true,
        },
    },
    {
        title: '付款单位',
        dataIndex: 'part_b_company',
        width: 180,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        title: '付款日期',
        dataIndex: 'payment_date',
        width: 180,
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
    {
        title: '已核销金额',
        dataIndex: 'verification_amount',
        width: 120,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '是否为个人客户',
        dataIndex: 'is_personal',
        width: 150,
        render: (text: number) => (text === 1 ? '是' : '否'),
        props: {
            checkboxOptions,
            tableName: 'm_receipt',
        },
    },
    {
        // TODO：待定
        title: '所属销售',
        dataIndex: 'sale_man',
        width: 120,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        // TODO：待定
        title: '所属部门',
        dataIndex: 'department',
        width: 120,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    // {
    //     // TODO：待定
    //     title: '所属大区',
    //     dataIndex: 'region',
    //     width: 120,
    //     props: {
    //         tableName: 'm_receipt',
    //         singleSearch: true,
    //     },
    // },
    // {
    //     // TODO：待定
    //     title: '所属区域',
    //     dataIndex: 'area',
    //     width: 120,
    //     props: {
    //         tableName: 'm_receipt',
    //         singleSearch: true,
    //     },
    // },
    {
        title: '币别',
        dataIndex: 'functional_currency',
        width: 150,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        // TODO：待定
        title: '合同编号',
        dataIndex: 'contract_code',
        width: 120,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        // TODO：待定
        title: '客户单位',
        dataIndex: 'customer_unit',
        width: 120,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        // TODO：待定
        title: '课题组',
        dataIndex: 'group_name',
        width: 120,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        // TODO：待定
        title: '客户姓名',
        dataIndex: 'customer_name',
        width: 120,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        // TODO：待定
        title: '发票号',
        dataIndex: 'invoice_no',
        width: 120,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        title: '业务类型',
        dataIndex: 'business_type',
        width: 120,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        title: '创建日期',
        dataIndex: 'insert_time',
        width: 120,
        props: {
            tableName: 'm_receipt',
            showTime: true,
        },
    },
    {
        title: '创建人',
        dataIndex: 'insert_username',
        width: 120,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        title: "修改人",
        dataIndex: "update_username",
        width: 140,
        props: {
            tableName: "m_receipt",
            singleSearch: true,
        },
    },
    {
        title: '操作人员',
        dataIndex: 'update_username',
        width: 120,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        title: '备注',
        dataIndex: 'remark',
        width: 150,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
        },
    },
    {
        title: '操作时间',
        dataIndex: 'update_time',
        width: 150,
        props: {
            tableName: 'm_receipt',
            showTime: true,
        },
    },
];