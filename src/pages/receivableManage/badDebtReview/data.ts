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
        title: '申请坏账金额',
        dataIndex: 'contract_code',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '所属销售',
        dataIndex: 'effective_date',
        width: 180,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '所属部门',
        dataIndex: 'increment_type',
        width: 180,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
        },
    },
    {
        title: '所属大区',
        dataIndex: 'customerName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_customer',
            singleSeach: true,
        },
    },
    {
        title: '所属区域',
        dataIndex: 'name_cn',
        width: 150,
        props: {
            tableName: 'm_group',
            singleSeach: true,
        },
    },
    {
        title: '合同编号',
        dataIndex: 'group_director',
        width: 150,
        props: {
            tableName: 'm_group',
            singleSeach: true,
        },
    },
    {
        title: '合同生效日期',
        dataIndex: 'group_director',
        width: 150,
        props: {
            tableName: 'm_group',
            showTime: true,
        },
    },
    {
        title: '合同状态',
        dataIndex: 'group_director',
        width: 150,
        props: {
            tableName: 'm_group',
            singleSeach: true,
        },
    },
    {
        title: '合同类型',
        dataIndex: 'group_director',
        width: 150,
        props: {
            tableName: 'm_group',
            singleSeach: true,
        },
    },
    {
        title: '合同名称',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSeach: true,
        },
    },
    {
        title: '增值活动类型',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSeach: true,
        },
    },
    {
        title: '增值比例',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '增值状态',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSearch: true,
        },
    },
    {
        title: '客户单位',
        dataIndex: 'sale_man',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
        },
    },
    {
        title: '客户单位类型',
        dataIndex: 'sale_man',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
        },
    },
    {
        title: '课题组负责人',
        dataIndex: 'sale_man',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
        },
    },
    {
        title: '客户姓名',
        dataIndex: 'total_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
        },
    },
    {
        title: "客户电话",
        dataIndex: "collected_amount",
        width: 140,
        props: {
            tableName: "m_contract",
            singleSearch: true,
        },
    },
    {
        title: "客户邮箱",
        dataIndex: "collected_amount",
        width: 140,
        props: {
            tableName: "m_contract",
            singleSearch: true,
        },
    },
    {
        title: "客户地址",
        dataIndex: "collected_amount",
        width: 140,
        props: {
            tableName: "m_contract",
            singleSearch: true,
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
        title: "乙方联系人",
        dataIndex: "collected_amount",
        width: 140,
        props: {
            tableName: "m_contract",
            singleSearch: true,
        },
    },
    {
        title: '收款单号',
        dataIndex: 'proposed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
        },
    },
    {
        title: '所属大区',
        dataIndex: 'proposed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
        },
    },
    {
        title: '所属区域',
        dataIndex: 'proposed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
        },
    },
    {
        title: '是否返还',
        dataIndex: 'proposed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
        },
    },
    {
        title: '邮寄日期',
        dataIndex: 'proposed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            showTime: true,
        },
    },
    {
        title: '合同返还日期',
        dataIndex: 'proposed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            showTime: true,
        },
    },
    {
        title: '合同创建人',
        dataIndex: 'proposed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
        },
    },
    {
        title: '创建日期',
        dataIndex: 'proposed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            showTime: true,
        },
    },
    {
        title: '收款单位',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
        },
    },
    {
        title: '合同签约人',
        dataIndex: 'completed_amount',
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
        title: '转出金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '转入金额',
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
        title: '可开题金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '开票应收金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '结题应收金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '坏账类型',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
        },
    },
    {
        title: '发票坏账金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '项目坏账金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '结算坏账金额',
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
