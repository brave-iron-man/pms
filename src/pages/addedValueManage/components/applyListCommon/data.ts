export const columns = [
    {
        title: '申请单号',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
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
        title: '增值状态',
        dataIndex: 'increment_type',
        width: 180,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
        },
    },
    {
        title: '客户单位',
        dataIndex: 'customerName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_customer',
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
        dataIndex: 'group_director',
        width: 150,
        props: {
            tableName: 'm_group',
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
        title: '乙方联系人',
        dataIndex: 'sale_man',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
        },
    },
    {
        title: '合同总金额',
        dataIndex: 'total_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: "已收款金额",
        dataIndex: "collected_amount",
        width: 140,
        props: {
            tableName: "m_contract",
            singleSearch: true,
        },
    },
    {
        title: '已开题金额',
        dataIndex: 'proposed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '增值活动类型',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '所属销售',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
        },
    },
    {
        title: '所属部门',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
        },
    },
    {
        title: '所属大区',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
        },
    },
    {
        title: '所属区域',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
        },
    },
    {
        title: '申请增值启用比例',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '申请增值启用金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '申请原因',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
        },
    },
    {
        title: '操作人员',
        dataIndex: 'completed_amount',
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