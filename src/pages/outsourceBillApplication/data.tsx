export const columns = [
    {
        title: '开题单号',
        dataIndex: 'task_code',
        width: 120,
        props: {
            tableName: 'o_proposaltask',
            batchSearch: true,
        },
    },
    {
        title: '委外单号',
        dataIndex: 'outsource_code',
        width: 150,
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
    },
    {
        title: '委外单位',
        dataIndex: 'name_cn',
        width: 150,
        props: {
            tableName: 'm_outsource',
            singleSearch: true,
        },
    },
    {
        title: '对账单状态',
        dataIndex: 'statement_status',
        width: 150,
        props: {
            tableName: 'p_outstatement',
            singleSearch: true,
        },
        render: (data: ObjType) => data?.label,
    },
    {
        title: '入库单号',
        dataIndex: 'storage_codes',
        props: {
            tableName: 'o_proposaltask',
            batchSearch: true,
        },
        width: 170,
    },
    {
        title: '合同编号',
        dataIndex: 'contract_num',
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
        width: 170,
    },
    {
        title: '子项目编号',
        dataIndex: 'sub_project_code',
        width: 160,
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
    },
    {
        title: '客户姓名',
        dataIndex: 'customer_name',
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
        width: 120,
    },
    {
        title: '销售姓名',
        dataIndex: 'sale_man',
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
        width: 150,
    },
    {
        title: '销售区域',
        dataIndex: 'sale_dept',
        width: 120,
    },
    {
        title: '开题样本数量',
        dataIndex: 'sample_num',
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
        width: 160,
    },
    {
        title: '开题金额',
        dataIndex: 'proposal_amount',
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
        width: 120,
    },
    {
        title: '外包金额',
        dataIndex: 'outsource_amount',
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
        width: 120,
    },
    {
        title: '利润率',
        dataIndex: 'profit_rate',
        props: {
            tableName: 'p_outstatement',
            singleSearch: true,
        },
        width: 120,
    },
    {
        title: '产品名称',
        dataIndex: 'product_name',
        props: {
            tableName: 'm_product',
            singleSearch: true,
        },
        width: 120,
    },
    {
        title: '结束时间',
        dataIndex: 'complete_time',
        props: {
            tableName: 'p_outstatement',
            showTime: true,
        },
        width: 160,
    },
    {
        title: '操作人员',
        dataIndex: 'operate_user_name',
        props: {
            tableName: 'pl_operaterecord',
            singleSearch: true,
        },
        width: 150,
    },
    {
        title: '备注',
        dataIndex: 'operate_remark',
        props: {
            tableName: 'pl_operaterecord',
            singleSearch: true,
        },
        width: 120,
    },
    {
        title: '操作时间',
        dataIndex: 'operate_time',
        props: {
            tableName: 'pl_operaterecord',
            showTime: true,
        },
        width: 150,
    },
];
