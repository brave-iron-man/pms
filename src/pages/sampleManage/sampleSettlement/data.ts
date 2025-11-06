export const columns = [
    {
        title: '申请类型',
        dataIndex: 'apply_type',
        width: 120,
        fixed: 'left',
        render: (data: ObjType) => data?.label,
        props: {
            tableName: 'p_archiveinfo',
            checkboxOptions: [
                {
                    label: "返样",
                    value: 0
                },
                {
                    label: "延期保存",
                    value: 1
                },
            ],
        },
    },
    {
        title: '申请明细',
        dataIndex: 'apply_type_detail',
        width: 120,
        render: (data: ObjType) => data?.label,
        props: {
            tableName: 'p_archiveinfo',
            checkboxOptions: [
                {
                    label: "干冰费",
                    value: 1
                },
                {
                    label: "快递费",
                    value: 2
                },
                {
                    label: "干冰费+快递费",
                    value: 3
                },
                {
                    label: "样品保存费-6个月",
                    value: 4
                },
                {
                    label: "样品保存费-12个月",
                    value: 5
                },
            ],
        },
    },
    {
        title: '返样批次号',
        dataIndex: 'flow_no',
        width: 150,
        props: {
            tableName: 'l_handler',
            singleSearch: true,
        },
    },
    {
        title: '入库单号',
        dataIndex: 'storage_code',
        width: 150,
        props: {
            tableName: 'l_sampleorder',
            singleSearch: true,
        },
    },
    {
        title: '合同编号',
        dataIndex: 'contract_code',
        width: 150,
        props: {
            tableName: 'l_sampleorder',
            singleSearch: true,
        },
    },
    {
        title: '子项目编号',
        dataIndex: 'project_code',
        width: 160,
        props: {
            tableName: 'l_sampleorder',
            singleSearch: true,
        },
    },
    {
        title: '客户姓名',
        dataIndex: 'customer_name',
        width: 120,
        props: {
            tableName: 'l_sampleorder',
            singleSearch: true,
        },
    },
    {
        title: '销售姓名',
        dataIndex: 'contractName',
        width: 120,
        props: {
            tableName: 'l_sampleorder',
            singleSearch: true,
        },
    },
    {
        // TODO：待定
        title: '销售部门',
        dataIndex: 'region_area',
        width: 150,
        props: {
            tableName: 'l_sampleorder',
            singleSearch: true,
        },
    },
    {
        title: '产品线',
        dataIndex: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_productline',
            singleSearch: true,
        },
    },
    {
        title: '样品个数',
        dataIndex: 'total_num',
        width: 120,
        props: {
            tableName: 'l_sampleorder',
            singleSearch: true,
            serachValueType: 'number',
        },
    },
    {
        title: '操作人',
        dataIndex: 'operate_user_name',
        width: 120,
        props: {
            tableName: 'rl_archiveoperaterecord',
            singleSearch: true,
        },
    },
    {
        title: '申请时间',
        dataIndex: 'operate_time',
        width: 180,
        props: {
            tableName: 'rl_archiveoperaterecord',
            showTime: true,
        },
    },
];

export const columnsed = [
    {
        title: '入库单号',
        dataIndex: 'storage_code',
        width: 150,
        fixed: 'left',
        props: {
            tableName: 'l_sampleorder',
            singleSearch: true,
        },
    },
    {
        title: '返样批次号',
        dataIndex: 'flow_no',
        width: 150,
        props: {
            tableName: 'l_handler',
            singleSearch: true,
        },
    },
    {
        title: '开题单号',
        dataIndex: 'proposal_codes',
        width: 150,
        props: {
            tableName: 'o_ordertask',
            singleSearch: true,
        },
    },
    {
        title: '合同编号',
        dataIndex: 'contract_code',
        width: 150,
        props: {
            tableName: 'l_sampleorder',
            singleSearch: true,
        },
    },
    {
        title: '子项目编号',
        dataIndex: 'project_code',
        width: 160,
        props: {
            tableName: 'l_sampleorder',
            singleSearch: true,
        },
    },
    {
        title: '客户姓名',
        dataIndex: 'customer_name',
        width: 120,
        props: {
            tableName: 'l_sampleorder',
            singleSearch: true,
        },
    },
    {
        title: '销售姓名',
        dataIndex: 'contractName',
        width: 120,
        props: {
            tableName: 'l_sampleorder',
            singleSearch: true,
        },
    },
    {
        // TODO：待定
        title: '销售部门',
        dataIndex: 'region_area',
        width: 150,
        props: {
            tableName: 'l_sampleorder',
            singleSearch: true,
        },
    },
    {
        title: '产品线',
        dataIndex: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_productline',
            singleSearch: true,
        },
    },
    {
        title: '样品个数',
        dataIndex: 'total_num',
        width: 120,
        props: {
            tableName: 'l_sampleorder',
            singleSearch: true,
            serachValueType: 'number',
        },
    },
    {
        title: '操作人',
        dataIndex: 'operate_user_name',
        width: 120,
        props: {
            tableName: 'rl_archiveoperaterecord',
            singleSearch: true,
        },
    },
    {
        title: '操作时间',
        dataIndex: 'operate_time',
        width: 180,
        props: {
            tableName: 'rl_archiveoperaterecord',
            showTime: true,
        },
    },
    {
        title: '返样时间',
        dataIndex: 'out_time',
        width: 180,
        props: {
            tableName: 'p_archiveinfo',
            showTime: true,
        },
    },
    {
        title: '寄送单号',
        dataIndex: 'express_code',
        width: 180,
        props: {
            tableName: 'l_sampleorder',
            singleSearch: true,
        },
    },
];

export const columnsMap: ObjType = {
    1: columns,
    2: columnsed,
};
export const tagMap: Record<string, number> = {
    1: 250,
    2: 251,
};