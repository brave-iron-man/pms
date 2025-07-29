export const columns = [
    {
        title: '合同编号',
        dataIndex: 'contract_code',
        fixed: 'left',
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
        title: '增值活动类型',
        dataIndex: 'increment_type',
        width: 180,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '参考增值比例',
        dataIndex: 'refer_increment_ratio',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '参考增值金额',
        dataIndex: 'refer_increment_amount',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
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
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSearch: true,
        },
    },
    {
        title: '乙方联系人',
        dataIndex: 'sale_man',
        width: 120,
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
        title: "已收款金额",
        dataIndex: "collected_amount",
        width: 120,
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
        title: '最近核销日期',
        dataIndex: 'verification_date',
        width: 180,
        props: {
            tableName: 'm_contract',
            showTime: true,
        },
    },
    {
        title: '首次开题日期',
        dataIndex: 'proposed_date',
        width: 180,
        props: {
            tableName: 'm_contract',
            showTime: true,
        },
    },
    {
        title: '操作人员',
        dataIndex: 'update_username',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '备注',
        dataIndex: 'remark',
        width: 180,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '操作时间',
        dataIndex: 'update_time',
        width: 150,
        props: {
            tableName: 'm_contract',
            showTime: true,
        },
    },
];

export const invocationColumns = [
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
        title: '增值活动类型',
        dataIndex: 'increment_type',
        width: 180,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '增值比例',
        dataIndex: 'increment_ratio',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '增值金额',
        dataIndex: 'increment_amount',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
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
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSearch: true,
        },
    },
    {
        title: '乙方联系人',
        dataIndex: 'sale_man',
        width: 120,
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
        title: "已收款金额",
        dataIndex: "collected_amount",
        width: 120,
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
        title: '最近核销日期',
        dataIndex: 'verification_date',
        width: 180,
        props: {
            tableName: 'm_contract',
            showTime: true,
        },
    },
    {
        title: '首次开题日期',
        dataIndex: 'proposed_date',
        width: 180,
        props: {
            tableName: 'm_contract',
            showTime: true,
        },
    },
    {
        title: '操作人员',
        dataIndex: 'update_username',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '备注',
        dataIndex: 'remark',
        width: 180,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '操作时间',
        dataIndex: 'update_time',
        width: 150,
        props: {
            tableName: 'm_contract',
            showTime: true,
        },
    },
];

export const disabledColumns = [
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
        title: '增值活动类型',
        dataIndex: 'increment_type',
        width: 180,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '增值比例',
        dataIndex: 'increment ratio',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '增值金额',
        dataIndex: 'increment_amount',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '客户单位',
        dataIndex: 'customerName',
        alias: 'name_cn',
        width: 120,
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
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSearch: true,
        },
    },
    {
        title: '乙方联系人',
        dataIndex: 'sale_man',
        width: 120,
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
        // TODO：待定-有多次如何展示
        title: '申请禁用原因',
        dataIndex: 'disabled_reason',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '已使用增值金额',
        dataIndex: 'incremented_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '可用增值金额',
        dataIndex: 'open_increment_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '操作人员',
        dataIndex: 'update_username',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '备注',
        dataIndex: 'remark',
        width: 180,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '操作时间',
        dataIndex: 'update_time',
        width: 150,
        props: {
            tableName: 'm_contract',
            showTime: true,
        },
    },
];

export const fieldsMap: Record<string, string> = {
    customerName: 'name_cn',
    groupName: 'name_cn',
    contactName: 'name_cn',
};

export const activeKeyMap: Record<string, number> = {
    '-1': -1,
    0: -1,
    1: 0,
    2: 1,
};