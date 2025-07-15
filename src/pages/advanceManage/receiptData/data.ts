export const columns = [
    {
        title: '收款单号',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '收款单位',
        dataIndex: 'contract_code',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '付款单位',
        dataIndex: 'effective_date',
        width: 180,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '付款日期',
        dataIndex: 'increment_type',
        width: 180,
        props: {
            tableName: 'm_contract',
            showTime: true,
        },
    },
    {
        title: '收款金额',
        dataIndex: 'customerName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_customer',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已核销金额',
        dataIndex: 'customerName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_customer',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已垫款金额',
        dataIndex: 'customerName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_customer',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '未核销金额',
        dataIndex: 'customerName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_customer',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '是否为个人客户',
        dataIndex: 'name_cn',
        width: 150,
        props: {
            tableName: 'm_group',
            singleSeach: true,
        },
    },
    {
        title: '币别',
        dataIndex: 'group_director',
        width: 150,
        props: {
            tableName: 'm_group',
            singleSeach: true,
        },
    },
    {
        title: '业务类型',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSeach: true,
        },
    },
    {
        title: '创建日期',
        dataIndex: 'sale_man',
        width: 120,
        props: {
            tableName: 'm_contract',
            showTime: true,
        },
    },
    {
        title: '创建人',
        dataIndex: 'total_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
        },
    },
    {
        title: "修改人",
        dataIndex: "collected_amount",
        width: 140,
        props: {
            tableName: "m_contract",
            singleSearch: true,
        },
    },
    {
        title: '操作人员',
        dataIndex: 'proposed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
        },
    },
    {
        title: '备注',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
        },
    },
    {
        title: '操作时间',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            showTime: true,
        },
    },
];

export const claimColumns = [
    {
        title: '收款单号',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '收款单位',
        dataIndex: 'contract_code',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '付款单位',
        dataIndex: 'effective_date',
        width: 180,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '付款日期',
        dataIndex: 'increment_type',
        width: 180,
        props: {
            tableName: 'm_contract',
            showTime: true,
        },
    },
    {
        title: '收款金额',
        dataIndex: 'customerName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_customer',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已垫款金额',
        dataIndex: 'customerName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_customer',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '是否为个人客户',
        dataIndex: 'name_cn',
        width: 150,
        props: {
            tableName: 'm_group',
            singleSeach: true,
        },
    },
    {
        title: '币别',
        dataIndex: 'group_director',
        width: 150,
        props: {
            tableName: 'm_group',
            singleSeach: true,
        },
    },
    {
        title: '所属销售',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSeach: true,
        },
    },
    {
        title: '所属部门',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSeach: true,
        },
    },
    {
        title: '所属大区',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSeach: true,
        },
    },
    {
        title: '所属区域',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSeach: true,
        },
    },
    {
        title: '合同编号',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSeach: true,
        },
    },
    {
        title: '客户单位',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSeach: true,
        },
    },
    {
        title: '课题组',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSeach: true,
        },
    },
    {
        title: '客户姓名',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSeach: true,
        },
    },
    {
        title: '发票号',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSeach: true,
        },
    },
    {
        title: '核销/退款',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '业务类型',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSeach: true,
        },
    },
    {
        title: '创建日期',
        dataIndex: 'sale_man',
        width: 120,
        props: {
            tableName: 'm_contract',
            showTime: true,
        },
    },
    {
        title: '创建人',
        dataIndex: 'total_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
        },
    },
    {
        title: "修改人",
        dataIndex: "collected_amount",
        width: 140,
        props: {
            tableName: "m_contract",
            singleSearch: true,
        },
    },
    {
        title: '操作人员',
        dataIndex: 'proposed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
        },
    },
    {
        title: '备注',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
        },
    },
    {
        title: '操作时间',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            showTime: true,
        },
    },
];
export const writeOffColumns = [
    {
        title: '收款单号',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '收款单位',
        dataIndex: 'contract_code',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '付款单位',
        dataIndex: 'effective_date',
        width: 180,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '付款日期',
        dataIndex: 'increment_type',
        width: 180,
        props: {
            tableName: 'm_contract',
            showTime: true,
        },
    },
    {
        title: '收款金额',
        dataIndex: 'customerName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_customer',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已核销金额',
        dataIndex: 'customerName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_customer',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '是否为个人客户',
        dataIndex: 'name_cn',
        width: 150,
        props: {
            tableName: 'm_group',
            singleSeach: true,
        },
    },
    {
        title: '所属销售',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSeach: true,
        },
    },
    {
        title: '所属部门',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSeach: true,
        },
    },
    {
        title: '所属大区',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSeach: true,
        },
    },
    {
        title: '所属区域',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSeach: true,
        },
    },
    {
        title: '币别',
        dataIndex: 'group_director',
        width: 150,
        props: {
            tableName: 'm_group',
            singleSeach: true,
        },
    },
    {
        title: '合同编号',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSeach: true,
        },
    },
    {
        title: '客户单位',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSeach: true,
        },
    },
    {
        title: '课题组',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSeach: true,
        },
    },
    {
        title: '客户姓名',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSeach: true,
        },
    },
    {
        title: '发票号',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSeach: true,
        },
    },
    {
        title: '业务类型',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSeach: true,
        },
    },
    {
        title: '创建日期',
        dataIndex: 'sale_man',
        width: 120,
        props: {
            tableName: 'm_contract',
            showTime: true,
        },
    },
    {
        title: '创建人',
        dataIndex: 'total_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
        },
    },
    {
        title: "修改人",
        dataIndex: "collected_amount",
        width: 140,
        props: {
            tableName: "m_contract",
            singleSearch: true,
        },
    },
    {
        title: '操作人员',
        dataIndex: 'proposed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
        },
    },
    {
        title: '备注',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
        },
    },
    {
        title: '操作时间',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            showTime: true,
        },
    },
];