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

// TODO：下面待定的字段-等少杰同步合同编号

// 未核销/未认领收款单、已认领收款单、已核销收款单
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
        width: 300,
        props: {
            tableName: 'm_customer',
            singleSearch: true,
        },
    },
    {
        title: '付款单位',
        dataIndex: 'part_b_company',
        width: 300,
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
        width: 150,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已垫款金额',
        dataIndex: 'make_advances_amount',
        width: 150,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '未核销金额',
        dataIndex: 'un_verification_amount',
        width: 150,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '未垫款金额',
        dataIndex: 'un_make_advances_amount',
        width: 150,
        props: {
            tableName: 'm_receipt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '是否为个人客户',
        dataIndex: 'is_personal',
        width: 180,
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
        width: 180,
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
        width: 120,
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
        width: 180,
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