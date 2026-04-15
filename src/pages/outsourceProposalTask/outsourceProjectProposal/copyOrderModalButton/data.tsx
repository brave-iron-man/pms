export const columns = [
    {
        title: '入库单号',
        dataIndex: 'storage_code',
        width: 120,
        props: {
            tableName: 'l_sampleorder',
            batchSearch: true,
        },
    },
    {
        title: '合同编号',
        dataIndex: 'contract_code',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '合同名称',
        dataIndex: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '子项目编号',
        dataIndex: 'project_code',
        props: {
            tableName: 'l_sampleorder',
            singleSearch: true,
        },
        width: 170,
    },
    {
        title: '客户姓名',
        dataIndex: 'customer_name',
        props: {
            tableName: 'l_sampleorder',
            singleSearch: true,
        },
        width: 170,
    },
    {
        title: '销售姓名',
        dataIndex: 'sale_name',
        width: 150,
        props: {
            tableName: 'l_sampleorder',
            singleSearch: true,
        },
    },
    {
        title: '销售区域',
        // dataIndex: "",
        width: 120,
        // props: {
        //   tableName: "m_project",
        //   singleSearch: true,
        // },
    },
];
