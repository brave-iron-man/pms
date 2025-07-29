export const columns = [
    {
        title: '申请单号',
        dataIndex: 'flow_no',
        fixed: 'left',
        width: 150,
        props: {
            tableName: 'p_increment',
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
        dataIndex: 'increment_status',
        width: 180,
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
        title: '合同总金额',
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
        title: '增值活动类型',
        dataIndex: 'increment_type',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '所属销售',
        dataIndex: 'saleMan',
        alias: 'sale_man',
        width: 120,
        props: {
            tableName: 'p_increment',
            singleSearch: true,
        },
    },
    {
        title: '所属部门',
        dataIndex: 'department',
        width: 150,
        props: {
            tableName: 'p_increment',
            singleSearch: true,
        },
    },
    {
        title: '所属大区',
        dataIndex: 'region',
        width: 150,
        props: {
            tableName: 'p_increment',
            singleSearch: true,
        },
    },
    {
        title: '所属区域',
        dataIndex: 'area',
        width: 150,
        props: {
            tableName: 'p_increment',
            singleSearch: true,
        },
    },
    {
        title: '申请增值启用比例',
        dataIndex: 'increment_ratio',
        width: 180,
        props: {
            tableName: 'p_increment',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '申请增值启用金额',
        dataIndex: 'increment_amount',
        width: 180,
        props: {
            tableName: 'p_increment',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '申请原因',
        dataIndex: 'reason',
        width: 180,
        props: {
            tableName: 'p_increment',
            singleSearch: true,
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

export const fieldsMap: Record<string, string> = {
    customerName: 'name_cn',
    groupName: 'name_cn',
    contactName: 'name_cn',
    saleMan: 'sale_man',
};