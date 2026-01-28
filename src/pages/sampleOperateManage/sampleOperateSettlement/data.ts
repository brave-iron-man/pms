const applyTypeDetail: ObjType = {
    1: "干冰费",
    2: "快递费",
    3: "干冰费+快递费",
    4: "样品保存费-6个月",
    5: "样品保存费-12个月"
};

export const columns = [
    {
        title: "申请类型",
        dataIndex: "apply_type",
        width: 120,
        fixed: "left",
        render: (text: number) => (text === 1 ? "返样" : "延期保存"),
        props: {
            tableName: "p_archiveinfo",
            checkboxOptions: [
                {
                    label: "返样",
                    value: 1,
                },
                {
                    label: "延期保存",
                    value: 2,
                },
            ],
        },
    },
    {
        title: "申请明细",
        dataIndex: "apply_type_detail",
        width: 120,
        render: (value: number) => applyTypeDetail[value],
        props: {
            tableName: "p_archiveinfo",
            checkboxOptions: [
                {
                    label: "干冰费",
                    value: 1,
                },
                {
                    label: "快递费",
                    value: 2,
                },
                {
                    label: "干冰费+快递费",
                    value: 3,
                },
                {
                    label: "样品保存费-6个月",
                    value: 4,
                },
                {
                    label: "样品保存费-12个月",
                    value: 5,
                },
            ],
        },
    },
    {
        title: "返样批次号",
        dataIndex: "flow_no",
        width: 150,
        props: {
            tableName: "p_archiveinfo",
            singleSearch: true,
        },
    },
    {
        title: "入库单号",
        dataIndex: "storage_code",
        width: 150,
        props: {
            tableName: "l_sampleorder",
            multiSearch: true,
        },
    },
    {
        title: "合同编号",
        dataIndex: "contract_code",
        width: 150,
        props: {
            tableName: "l_sampleorder",
            singleSearch: true,
        },
    },
    {
        title: "子项目编号",
        dataIndex: "project_code",
        width: 160,
        props: {
            tableName: "l_sampleorder",
            singleSearch: true,
        },
    },
    {
        title: "客户姓名",
        dataIndex: "customer_name",
        width: 120,
        props: {
            tableName: "l_sampleorder",
            singleSearch: true,
        },
    },
    {
        title: "销售姓名",
        dataIndex: "sale_name",
        width: 120,
        props: {
            tableName: "l_sampleorder",
            singleSearch: true,
        },
    },
    {
        // TODO：待定
        title: "销售部门",
        dataIndex: "region_area",
        width: 150,
        props: {
            tableName: "l_sampleorder",
            singleSearch: true,
        },
    },
    {
        title: "产品线",
        dataIndex: "name_cn",
        width: 120,
        props: {
            tableName: "m_productline",
            singleSearch: true,
        },
    },
    {
        title: "样品个数",
        dataIndex: "total_num",
        width: 120,
        props: {
            tableName: "l_sampleorder",
            singleSearch: true,
            searchValueType: "number",
        },
    },
    {
        title: "申请时间",
        dataIndex: "operate_time",
        width: 180,
        props: {
            tableName: "pl_operaterecord",
            showTime: true,
        },
    },
];

export const columnsed = [
    {
        title: "入库单号",
        dataIndex: "storage_codes",
        width: 150,
        fixed: "left",
        props: {
            tableName: "o_proposaltask",
            multiSearch: true,
        },
    },
    {
        title: "返样批次号",
        dataIndex: "flow_no",
        width: 150,
        props: {
            tableName: "l_handler",
            singleSearch: true,
        },
    },
    {
        title: "开题单号",
        dataIndex: "task_code",
        width: 150,
        props: {
            tableName: "o_proposaltask",
            singleSearch: true,
        },
    },
    {
        title: "合同编号",
        dataIndex: "contract_num",
        width: 150,
        props: {
            tableName: "o_proposaltask",
            singleSearch: true,
        },
    },
    {
        title: "子项目编号",
        dataIndex: "sub_project_code",
        width: 160,
        props: {
            tableName: "o_proposaltask",
            singleSearch: true,
        },
    },
    {
        title: "客户姓名",
        dataIndex: "customer_name",
        width: 120,
        props: {
            tableName: "o_proposaltask",
            singleSearch: true,
        },
    },
    {
        title: "销售姓名",
        dataIndex: "sale_man",
        width: 120,
        props: {
            tableName: "o_proposaltask",
            singleSearch: true,
        },
    },
    {
        // TODO：待定
        title: "销售部门",
        dataIndex: "region_area",
        width: 150,
        props: {
            tableName: "o_proposaltask",
            singleSearch: true,
        },
    },
    {
        title: "产品线",
        dataIndex: "name_cn",
        width: 120,
        props: {
            tableName: "m_productline",
            singleSearch: true,
        },
    },
    {
        title: "样品个数",
        dataIndex: "sample_num",
        width: 120,
        props: {
            tableName: "o_proposaltask",
            singleSearch: true,
            searchValueType: "number",
        },
    },
    {
        title: "操作人",
        dataIndex: "operate_user_name",
        width: 120,
        props: {
            tableName: "pl_operaterecord",
            singleSearch: true,
        },
    },
    {
        title: "操作时间",
        dataIndex: "operate_time",
        width: 180,
        props: {
            tableName: "pl_operaterecord",
            showTime: true,
        },
    },
    {
        title: "返样时间",
        dataIndex: "update_time",
        width: 180,
        props: {
            tableName: "l_handler",
            showTime: true,
        },
    },
    {
        title: "寄送单号",
        dataIndex: "express_code",
        width: 180,
        props: {
            tableName: "l_handler",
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
