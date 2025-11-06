export const columns: ObjType[] = [
    {
        title: '入库单号',
        dataIndex: 'storage_code',
        fixed: 'left',
        width: 150,
        props: {
            tableName: 'o_proposaldetail',
            singleSearch: true
        }
    },
    {
        title: "派森诺编号",
        dataIndex: 'psn_code',
        width: 150,
        props: {
            tableName: 'o_proposaldetail',
            singleSearch: true
        }
    },
    {
        title: '样本名称',
        dataIndex: 'name_cn',
        width: 120,
        props: {
            tableName: 'o_proposaldetail',
            singleSearch: true
        }
    },
    {
        title: '样本来源',
        dataIndex: 'sample_source',
        width: 120,
        props: {
            tableName: 'o_proposaldetail',
            singleSearch: true
        }
    },
    {
        title: '备注',
        dataIndex: 'remark',
        width: 150,
        props: {
            tableName: 'o_proposaldetail',
            singleSearch: true
        }
    },
];