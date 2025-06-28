export const column: any = [
    {
        title: '合同编号',
        dataIndex: 'primers_code',
        width: 150,
        sorter: true,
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
        render: (data: ObjType) => data?.label || '-',
    },
    {
        title: '合同状态',
        dataIndex: 'gene_name',
        sorter: true,
        props: {
            tableName: 'l_genetask',
            checkboxOptions: [
                {
                    label: '测试',
                    value: 1,
                },
            ],
        },
        width: 120,
    },
    {
        title: '可操作状态',
        dataIndex: 'primers_type',
        sorter: true,
        width: 150,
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
        title: '合同类型',
        dataIndex: 'primers_name',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '增值活动类型',
        dataIndex: 'primers_sequence',
        sorter: true,
        width: 180,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '增值比例',
        dataIndex: 'fragment_length',
        sorter: true,
        width: 150,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
            serachValueType: 'number',
        },
    },
    {
        title: '增值状态',
        dataIndex: 'storage_code',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_sampleorder',
            checkboxOptions: [
                {
                    label: '测试',
                    value: 1,
                },
            ],
        },
    },
    {
        title: '合同名称',
        dataIndex: 'customer_name',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '客户单位',
        dataIndex: 'base_num',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '客户单位类型',
        dataIndex: 'purification_method',
        sorter: true,
        width: 180,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '课题组负责人',
        dataIndex: 'od_tube',
        sorter: true,
        width: 150,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '客户姓名',
        dataIndex: 'split_tube_num',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '客户电话',
        dataIndex: 'embellish_5',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '客户邮箱',
        dataIndex: 'embellish_3',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '客户地址',
        dataIndex: 'embellish_mid',
        sorter: true,
        width: 200,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '乙方单位名称',
        dataIndex: 'remark',
        sorter: true,
        width: 200,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '乙方联系人',
        dataIndex: 'remark',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '所属大区',
        dataIndex: 'remark',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '所属区域',
        dataIndex: 'remark',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '邮寄日期',
        dataIndex: 'remark',
        sorter: true,
        width: 180,
        props: {
            tableName: 'l_genetask',
            showTime: true,
        },
    },
    {
        title: '合同返还日期',
        dataIndex: 'remark',
        sorter: true,
        width: 180,
        props: {
            tableName: 'l_genetask',
            showTime: true,
        },
    },
    {
        title: '合同创建人',
        dataIndex: 'remark',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '合同签约人',
        dataIndex: 'remark',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '合同金额',
        dataIndex: 'remark',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已开票金额',
        dataIndex: 'remark',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已收款金额',
        dataIndex: 'remark',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '转出金额',
        dataIndex: 'remark',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '转入金额',
        dataIndex: 'remark',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '总收款金额',
        dataIndex: 'remark',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已开题金额',
        dataIndex: 'remark',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已结题金额',
        dataIndex: 'remark',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '可开题金额',
        dataIndex: 'remark',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '开票应收金额',
        dataIndex: 'remark',
        sorter: true,
        width: 150,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '开题应收金额',
        dataIndex: 'remark',
        sorter: true,
        width: 150,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '结题应收金额',
        dataIndex: 'remark',
        sorter: true,
        width: 150,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '开题应开票金额',
        dataIndex: 'remark',
        sorter: true,
        width: 150,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '预收款金额',
        dataIndex: 'remark',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '增值金额',
        dataIndex: 'remark',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已用增值金额',
        dataIndex: 'remark',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '可用增值金额',
        dataIndex: 'remark',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '开题信用金额',
        dataIndex: 'remark',
        sorter: true,
        width: 150,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '分析结果信用金额',
        dataIndex: 'remark',
        sorter: true,
        width: 180,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '数据释放信用金额',
        dataIndex: 'remark',
        sorter: true,
        width: 180,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '垫款金额',
        dataIndex: 'remark',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '付款方式',
        dataIndex: 'remark',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '付款周期',
        dataIndex: 'remark',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '首付比例',
        dataIndex: 'remark',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '尾款比例',
        dataIndex: 'remark',
        sorter: true,
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '备注',
        dataIndex: 'remark',
        sorter: true,
        width: 200,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
];
