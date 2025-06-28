export const column: any = [
    {
        title: '合同编号',
        dataIndex: 'primers_code',
        sorter: true,
        width: 150,
        props: {
            tableName: 'b_bindex',
            singleSearch: true,
        },
    },
    {
        title: '合同生效日期',
        dataIndex: 'inventory_status',
        sorter: true,
        width: 180,
        props: {
            tableName: 'b_bindex',
            showTime: true,
        },
    },
    {
        title: '合同状态',
        dataIndex: 'gene_name',
        sorter: true,
        width: 120,
        render: (data: ObjType) => data?.label || '-',
        props: {
            tableName: 'l_genetask',
            checkboxOptions: [
                {
                    label: '测试',
                    value: 1,
                },
            ],
        },
    },
    {
        title: '返还状态',
        dataIndex: 'primers_type',
        sorter: true,
        width: 120,
        render: (data: ObjType) => data?.label || '-',
        props: {
            tableName: 'l_genetask',
            checkboxOptions: [
                {
                    label: '测试',
                    value: 1,
                },
            ],
        },
    },
    {
        title: '合同签署方式',
        dataIndex: 'primers_name',
        sorter: true,
        width: 180,
        props: {
            tableName: 'l_genetask',
            singleSearch: true,
        },
    },
    {
        title: '合同名称',
        dataIndex: 'primers_sequence',
        sorter: true,
        width: 150,
        props: {
            tableName: 'l_genetask',
            singleSearch: true,
        },
    },
    {
        title: '客户单位',
        dataIndex: 'fragment_length',
        sorter: true,
        width: 200,
        props: {
            tableName: 'l_genetask',
            singleSearch: true,
        },
    },
    {
        title: '课题组',
        dataIndex: 'storage_code',
        sorter: true,
        width: 150,
        props: {
            tableName: 'l_sampleorder',
            singleSearch: true,
        },
    },
    {
        title: '客户姓名',
        dataIndex: 'customer_name',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_sampleorder',
            singleSearch: true,
        },
    },
    {
        title: '创建人',
        dataIndex: 'base_num',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_sampleorder',
            singleSearch: true,
        },
    },
    {
        title: '乙方联系人',
        dataIndex: 'purification_method',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_sampleorder',
            singleSearch: true,
        },
    },
    {
        title: '是否邮寄',
        dataIndex: 'od_tube',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_sampleorder',
            checkboxOptions: [
                {
                    label: '是',
                    value: 1,
                },
                {
                    label: '否',
                    value: 0,
                },
            ],
        },
    },
    {
        title: '邮寄日期',
        dataIndex: 'split_tube_num',
        sorter: true,
        width: 180,
        props: {
            tableName: 'l_sampleorder',
            showTime: true,
        },
    },
    {
        title: '合同返还日期',
        dataIndex: 'embellish_5',
        sorter: true,
        width: 180,
        props: {
            tableName: 'l_sampleorder',
            showTime: true,
        },
    },
    {
        title: '返还周期',
        dataIndex: 'embellish_5',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_sampleorder',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '摧返时间',
        dataIndex: 'embellish_3',
        sorter: true,
        width: 180,
        props: {
            tableName: 'l_sampleorder',
            showTime: true,
        },
    },
    {
        title: '操作人员',
        dataIndex: 'embellish_mid',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_sampleorder',
            singleSearch: true,
        },
    },
    {
        title: '备注',
        dataIndex: 'remark',
        sorter: true,
        width: 200,
        props: {
            tableName: 'l_sampleorder',
            singleSearch: true,
        },
    },
    {
        title: '操作时间',
        dataIndex: 'remark',
        sorter: true,
        width: 200,
        props: {
            tableName: 'l_sampleorder',
            showTime: true,
        },
    },
];
