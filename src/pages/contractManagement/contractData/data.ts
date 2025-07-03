export const columns = [
    {
        title: '合同编号',
        dataIndex: 'primers_code',
        width: 150,
        props: {
            tableName: 'b_bindex',
            singleSearch: true,
        },
    },
    {
        title: '合同生效日期',
        dataIndex: 'inventory_status',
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
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '增值活动类型',
        dataIndex: 'primers_sequence',
        width: 180,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '增值比例',
        dataIndex: 'fragment_length',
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
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '客户单位',
        dataIndex: 'base_num',
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '客户单位类型',
        dataIndex: 'purification_method',
        width: 180,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '课题组负责人',
        dataIndex: 'od_tube',
        width: 150,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '客户姓名',
        dataIndex: 'split_tube_num',
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '客户电话',
        dataIndex: 'embellish_5',
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '客户邮箱',
        dataIndex: 'embellish_3',
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '客户地址',
        dataIndex: 'embellish_mid',
        width: 200,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '乙方单位名称',
        dataIndex: 'remark',
        width: 200,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '乙方联系人',
        dataIndex: 'remark',
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '所属大区',
        dataIndex: 'remark',
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '所属区域',
        dataIndex: 'remark',
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '邮寄日期',
        dataIndex: 'remark',
        width: 180,
        props: {
            tableName: 'l_genetask',
            showTime: true,
        },
    },
    {
        title: '合同返还日期',
        dataIndex: 'remark',
        width: 180,
        props: {
            tableName: 'l_genetask',
            showTime: true,
        },
    },
    {
        title: '合同创建人',
        dataIndex: 'remark',
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '合同签约人',
        dataIndex: 'remark',
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '合同金额',
        dataIndex: 'remark',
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
        width: 120,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
    {
        title: '付款周期',
        dataIndex: 'remark',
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
        width: 200,
        props: {
            tableName: 'l_genetask',
            singleSeach: true,
        },
    },
];

export const buttonData = [
    {
        icon: 'icon-enable',
        text: '启用',
        title: '启用操作',
        type: 'success',
        content: '确定要启用合同吗？',
    },
    {
        icon: 'icon-freeze',
        text: '冻结',
        title: '冻结操作',
        type: 'danger',
        content: '确定要冻结合同吗？',
    },
    {
        icon: 'icon-abort',
        text: '关闭',
        title: '关闭操作',
        type: 'warning',
        content: '确定要关闭合同吗？',
    },
    {
        icon: 'icon-file',
        text: '归档',
        title: '关闭归档',
        type: 'cancel',
        content: '确定要归档合同吗？',
    },
];
