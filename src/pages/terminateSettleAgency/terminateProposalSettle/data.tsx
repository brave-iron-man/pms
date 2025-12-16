export const columns: ObjType[] = [
    {
        title: '开题单号',
        dataIndex: 'task_code',
        width: 120,
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
    },
    {
        title: '入库单号',
        dataIndex: 'storage_codes',
        width: 120,
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
    },
    {
        title: '终止节点',
        // dataIndex: "contract_num",
        // props: {
        //   tableName: "o_proposaltask",
        //   singleSearch: true,
        // },
        width: 120,
    },
    // {
    //   title: "提交终止时间",
    //   dataIndex: "operate_time",
    //   props: {
    //     tableName: "proposalOperate",
    //     singleSearch: true,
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
        // dataIndex: "part_b_contact",
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
        width: 120,
    },
    {
        title: '销售区域',
        // dataIndex: "sale_man",
        // props: {
        //   tableName: "o_proposaltask",
        //   singleSearch: true,
        // },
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
