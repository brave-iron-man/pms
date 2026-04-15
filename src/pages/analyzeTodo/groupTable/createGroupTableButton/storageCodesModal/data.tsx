export const columns = [
    {
        title: '入库单号',
        dataIndex: 'storage_code',
        width: 140,
        props: {
            tableName: 'l_sampleorder',
            batchSearch: true,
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
        title: '客户单位',
        dataIndex: 'customer_company',
        width: 160,
        props: {
            tableName: 'l_sampleorder',
            singleSearch: true,
        },
    },
    {
        title: '客户姓名',
        dataIndex: 'customer_name',
        width: 160,
        props: {
            tableName: 'l_sampleorder',
            singleSearch: true,
        },
    },
    {
        title: '销售姓名',
        dataIndex: 'sale_name',
        props: {
            tableName: 'l_sampleorder',
            singleSearch: true,
        },
        width: 120,
    },
    {
        title: '备注',
        dataIndex: 'remark',
        props: {
            tableName: 'l_sampleorder',
            singleSearch: true,
        },
        width: 120,
    },
];
