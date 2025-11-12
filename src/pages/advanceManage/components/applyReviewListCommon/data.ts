// 申请列表-待提交和已提交
export const applyColumns = [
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
        width: 150,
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
    // {
    //     // TODO：待定
    //     title: '所属大区',
    //     dataIndex: 'region',
    //     width: 120,
    //     props: {
    //         tableName: 'p_advances',
    //         singleSearch: true,
    //     },
    // },
    // {
    //     // TODO：待定
    //     title: '所属区域',
    //     dataIndex: 'area',
    //     width: 150,
    //     props: {
    //         tableName: 'p_advances',
    //         singleSearch: true,
    //     },
    // },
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
        width: 160,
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
        width: 150,
        props: {
            tableName: 'p_advances',
            singleSearch: true,
        },
    },
    {
        title: "开题单号",
        dataIndex: "task_code",
        width: 150,
        props: {
            tableName: "p_advances",
            singleSearch: true,
        },
    },
    {
        title: '收款单号',
        dataIndex: 'receipt_no',
        width: 150,
        props: {
            tableName: 'p_advances',
            singleSearch: true,
        },
    },
    {
        title: '收款单位',
        dataIndex: 'customer_name',
        alias: 'name_cn',
        width: 160,
        props: {
            tableName: 'm_customer',
            singleSearch: true,
        },
    },
    {
        title: '付款单位',
        dataIndex: 'part_b_company',
        width: 160,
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
    {
        title: '操作人员',
        dataIndex: 'operate_user_name',
        width: 120,
        props: {
            tableName: 'pl_operaterecord',
            singleSearch: true,
        },
    },
    {
        title: '备注',
        dataIndex: 'operate_remark',
        width: 180,
        props: {
            tableName: 'pl_operaterecord',
            singleSearch: true,
        },
    },
    {
        title: '操作时间',
        dataIndex: 'operate_time',
        width: 150,
        props: {
            tableName: 'pl_operaterecord',
            showTime: true,
        },
    },
];

// 审核列表-待审核
export const reviewColumns = [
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
        width: 120,
        props: {
            tableName: 'p_advances',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '所属销售',
        dataIndex: 'sale_man',
        width: 150,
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
    // {
    //     // TODO：待定
    //     title: '所属大区',
    //     dataIndex: 'region',
    //     width: 120,
    //     props: {
    //         tableName: 'p_advances',
    //         singleSearch: true,
    //     },
    // },
    // {
    //     // TODO：待定
    //     title: '所属区域',
    //     dataIndex: 'area',
    //     width: 150,
    //     props: {
    //         tableName: 'p_advances',
    //         singleSearch: true,
    //     },
    // },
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
        width: 160,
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
        width: 150,
        props: {
            tableName: 'p_advances',
            singleSearch: true,
        },
    },
    {
        title: "开题单号",
        dataIndex: "task_code",
        width: 150,
        props: {
            tableName: "p_advances",
            singleSearch: true,
        },
    },
    {
        title: '收款单号',
        dataIndex: 'receipt_no',
        width: 150,
        props: {
            tableName: 'p_advances',
            singleSearch: true,
        },
    },
    {
        title: '收款单位',
        dataIndex: 'customer_name',
        alias: 'name_cn',
        width: 160,
        props: {
            tableName: 'm_customer',
            singleSearch: true,
        },
    },
    {
        title: '付款单位',
        dataIndex: 'part_b_company',
        width: 160,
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
    {
        title: '操作人员',
        dataIndex: 'operate_user_name',
        width: 120,
        props: {
            tableName: 'pl_operaterecord',
            singleSearch: true,
        },
    },
    {
        title: '备注',
        dataIndex: 'operate_remark',
        width: 180,
        props: {
            tableName: 'pl_operaterecord',
            singleSearch: true,
        },
    },
    // TODO：待定
    {
        title: '申请时间',
        dataIndex: 'operate_time',
        width: 150,
        props: {
            tableName: 'pl_operaterecord',
            showTime: true,
        },
    },
    {
        title: '操作时间',
        dataIndex: 'operate_time',
        width: 150,
        props: {
            tableName: 'pl_operaterecord',
            showTime: true,
        },
    },
];

// 审核列表-已审核
export const reviewColumnsed = [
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
        title: '审核状态',
        dataIndex: 'status',
        width: 150,
        render: (data: ObjType) => data?.label,
        props: {
            tableName: 'p_advances',
            checkboxOptions: [
                {
                    label: '待提交',
                    value: -1,
                },
                {
                    label: '待审核',
                    value: 0,
                },
                {
                    label: '已审核',
                    value: 1,
                },
            ],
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
        width: 150,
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
    // {
    //     // TODO：待定
    //     title: '所属大区',
    //     dataIndex: 'region',
    //     width: 120,
    //     props: {
    //         tableName: 'p_advances',
    //         singleSearch: true,
    //     },
    // },
    // {
    //     // TODO：待定
    //     title: '所属区域',
    //     dataIndex: 'area',
    //     width: 150,
    //     props: {
    //         tableName: 'p_advances',
    //         singleSearch: true,
    //     },
    // },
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
        width: 160,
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
        width: 150,
        props: {
            tableName: 'p_advances',
            singleSearch: true,
        },
    },
    {
        title: "开题单号",
        dataIndex: "task_code",
        width: 150,
        props: {
            tableName: "p_advances",
            singleSearch: true,
        },
    },
    {
        title: '收款单号',
        dataIndex: 'receipt_no',
        width: 150,
        props: {
            tableName: 'p_advances',
            singleSearch: true,
        },
    },
    {
        title: '收款单位',
        dataIndex: 'customer_name',
        alias: 'name_cn',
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
    {
        title: '操作人员',
        dataIndex: 'operate_user_name',
        width: 120,
        props: {
            tableName: 'pl_operaterecord',
            singleSearch: true,
        },
    },
    {
        title: '备注',
        dataIndex: 'operate_remark',
        width: 180,
        props: {
            tableName: 'pl_operaterecord',
            singleSearch: true,
        },
    },
    // TODO：待定
    {
        title: '申请时间',
        dataIndex: 'operate_time',
        width: 150,
        props: {
            tableName: 'pl_operaterecord',
            showTime: true,
        },
    },
    {
        title: '操作时间',
        dataIndex: 'operate_time',
        width: 150,
        props: {
            tableName: 'pl_operaterecord',
            showTime: true,
        },
    },
];

export const columnsMap: ObjType = {
    apply: {
        '-1': applyColumns,
        0: applyColumns
    },
    review: {
        '-1': reviewColumns,
        0: reviewColumnsed,
    }
};

export const fieldsMap: Record<string, string> = {
    customer_name: 'name_cn',
    contact_name: 'name_cn',
};

export const operateType: Record<string, number> = {
    apply: 1050,
    review: 1051
};

