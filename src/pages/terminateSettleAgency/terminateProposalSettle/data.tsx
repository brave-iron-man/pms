export const columns: ObjType[] = [
    {
        title: '开题单号',
        dataIndex: 'task_code',
        width: 150,
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
    },
    {
        title: '入库单号',
        dataIndex: 'storage_codes',
        width: 150,
        props: {
            tableName: 'o_proposaltask',
            multiSearch: true,
        },
    },
    {
        title: '终止节点',
        dataIndex: 'exception_submit_node',
        props: {
            tableName: 'pl_operaterecordextend',
            checkboxOptions: [
                {
                    label: '开题订单',
                    value: 1103,
                },
                {
                    label: '委外数据返回',
                    value: 1113,
                },
                {
                    label: '分析订单',
                    value: 1120,
                },
            ],
        },
        width: 120,
    },
    // {
    //   title: "提交终止时间",
    //   dataIndex: "operate_time",
    //   props: {
    //     tableName: "proposalOperate",
    //     showTime: true,
    //   },
    //   width: 170,
    // },
    // {
    //   title: "终止备注",
    //   dataIndex: "operate_remark",
    //   props: {
    //     tableName: "proposalOperate",
    //     singleSearch: true,
    //   },
    //   width: 140,
    // },
    {
        title: '合同编号',
        dataIndex: 'contract_num',
        width: 120,
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
    },
    {
        title: '子项目编号',
        dataIndex: 'sub_project_code',
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
        width: 170,
    },
    {
        title: '客户名称',
        dataIndex: 'name_cn',
        width: 150,
        props: {
            tableName: 'm_contact',
            singleSearch: true,
        },
    },
    {
        title: '销售姓名',
        dataIndex: 'sale_man',
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
        width: 120,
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
        title: '产品名称',
        dataIndex: 'product_name', // name_cn
        props: {
            tableName: 'm_project',
            singleSearch: true,
        },
        width: 200,
    },
    {
        title: '产品线',
        dataIndex: 'productline_name', // name_cn
        props: {
            tableName: 'm_productline',
            singleSearch: true,
        },
        width: 180,
    },
    {
        title: '开题总金额',
        dataIndex: 'proposed_amount',
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
        width: 160,
    },
    {
        title: '总收款金额',
        dataIndex: 'total_collected_amount',
        props: {
            tableName: 'm_contract',
            singleSearch: true,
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
        width: 180,
    },
];
