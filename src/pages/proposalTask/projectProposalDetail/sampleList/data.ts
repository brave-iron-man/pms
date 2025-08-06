// 高通量
export const highThroughputColumns: ObjType[] = [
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
        // TODO：待定
        title: '质检结果',
        dataIndex: 'qc_result',
        width: 120,
        props: {
            tableName: 'o_proposaldetail',
            singleSearch: true
        }
    },
    {
        // TODO：待定
        title: '质检完成时间',
        dataIndex: 'qc_finish_time',
        width: 180,
        props: {
            tableName: 'o_proposaldetail',
            time: true
        }
    },
    {
        // TODO：待定
        title: '扩增区域',
        dataIndex: 'amp_area',
        width: 120,
        props: {
            tableName: 'o_proposaldetail',
            singleSearch: true
        }
    },
    {
        // TODO：待定
        title: '扩增完成时间',
        dataIndex: 'amp_time',
        width: 180,
        props: {
            tableName: 'o_proposaldetail',
            time: true
        }
    },
    {
        title: '建库类型',
        dataIndex: 'lib_name',
        width: 120,
        props: {
            tableName: 'o_proposaldetail',
            singleSearch: true
        }
    },
    {
        // TODO：待定
        title: '片段长度',
        dataIndex: 'fragment_length',
        width: 120,
        props: {
            tableName: 'o_proposaldetail',
            singleSearch: true,
            searchTypeValue: 'number'
        }
    },
    {
        title: ' 测序策略',
        dataIndex: 'seq_type',
        width: 150,
        props: {
            tableName: 'o_proposaldetail',
            singleSearch: true
        }
    },
    {
        title: '是否风险建库',
        dataIndex: 'is_risk',
        width: 150,
        render: (text: number) => text === 1 ? '是' : '否',
        props: {
            tableName: 'o_proposaldetail',
            checkboxOptions: [
                {
                    label: "是",
                    value: 1,
                },
                {
                    label: "否",
                    value: -1,
                },]
        }
    },
    {
        title: '数据量要求',
        dataIndex: 'require_data',
        width: 150,
        props: {
            tableName: 'o_proposaldetail',
            singleSearch: true
        }
    },
    {
        title: '数据量单位',
        dataIndex: 'unit_data',
        width: 150,
        props: {
            tableName: 'o_proposaldetail',
            singleSearch: true
        }
    },
    {
        title: 'barcode',
        dataIndex: 'barcode',
        width: 150,
        props: {
            tableName: 'o_proposaldetail',
            singleSearch: true
        }
    },
    {
        title: '板号',
        dataIndex: 'board_code',
        width: 150,
        props: {
            tableName: 'o_proposaldetail',
            singleSearch: true
        }
    },
    {
        title: '板位置',
        dataIndex: 'board_position',
        width: 150,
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

// 蛋白代谢和基因工程
export const proteinMetabolismColumn: ObjType[] = [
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
        title: '样本类型',
        dataIndex: 'sample_type',
        width: 120,
        props: {
            tableName: 'o_proposaldetail',
            singleSearch: true
        }
    },
    {
        // TODO：待定
        title: '质检结果',
        dataIndex: 'qc_result',
        width: 120,
        props: {
            tableName: 'o_proposaldetail',
            singleSearch: true
        }
    },
    {
        // TODO：待定
        title: '质检完成时间',
        dataIndex: 'qc_finish_time',
        width: 180,
        props: {
            tableName: 'o_proposaldetail',
            time: true
        }
    },
    {
        // TODO：待定
        title: '项目类型',
        dataIndex: 'lib_name',
        width: 120,
        props: {
            tableName: 'o_proposaldetail',
            singleSearch: true
        }
    },
    {
        // TODO：与是否风险建库字段一样
        title: '是否风险上机',
        dataIndex: 'is_risk',
        width: 180,
        props: {
            tableName: 'o_proposaldetail',
            time: true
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
];;

// 仅测序
export const onlySequencingColumns: ObjType[] = [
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
        // TODO：待定
        title: '质检结果',
        dataIndex: 'qc_result',
        width: 120,
        props: {
            tableName: 'o_proposaldetail',
            singleSearch: true
        }
    },
    {
        // TODO：待定
        title: '质检完成时间',
        dataIndex: 'qc_finish_time',
        width: 180,
        props: {
            tableName: 'o_proposaldetail',
            time: true
        }
    },
    {
        title: '建库类型',
        dataIndex: 'lib_name',
        width: 120,
        props: {
            tableName: 'o_proposaldetail',
            singleSearch: true
        }
    },
    {
        title: ' 测序策略',
        dataIndex: 'seq_type',
        width: 150,
        props: {
            tableName: 'o_proposaldetail',
            singleSearch: true
        }
    },
    {
        title: '是否风险建库',
        dataIndex: 'is_risk',
        width: 150,
        render: (text: number) => text === 1 ? '是' : '否',
        props: {
            tableName: 'o_proposaldetail',
            checkboxOptions: [
                {
                    label: "是",
                    value: 1,
                },
                {
                    label: "否",
                    value: -1,
                },]
        }
    },
    {
        title: '数据量要求',
        dataIndex: 'require_data',
        width: 150,
        props: {
            tableName: 'o_proposaldetail',
            singleSearch: true
        }
    },
    {
        title: '数据量单位',
        dataIndex: 'unit_data',
        width: 150,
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

// 仅分析
export const onlyAnalyzeColumns: ObjType[] = [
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
        title: '建库类型',
        dataIndex: 'lib_name',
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

export const columnsMap: ObjType = {
    0: highThroughputColumns,
    1: proteinMetabolismColumn,
    2: proteinMetabolismColumn,
    3: onlySequencingColumns,
    4: onlyAnalyzeColumns
};

export const mixedColumns: ObjType[] = [
    {
        title: '混样派森诺编号',
        dataIndex: 'mixed_psn_code',
        width: 150,
        align: 'center',
    },
    {
        title: '派森诺编号',
        dataIndex: 'psn_code',
        width: 150,
        align: 'center',
    },
];

export const marginStyle = { marginRight: 16 };

export const mixedVerification: ObjType = {
    0: {
        fields: ['amp_area', 'lib_name', 'fragment_length', 'seq_type', 'require_data', 'unit_data'],
        tooltips: {
            amp_area: '样本的扩增区域不一致，不允许混样',
            lib_name: '样本的建库类型不一致，不允许混样',
            fragment_length: '样本的片段长度不一致，不允许混样',
            seq_type: '样本的序策略不一致，不允许混样',
            require_data: '样本的数据量要求不一致，不允许混样',
            unit_data: '样本的数据量单位不一致，不允许混样',
        }
    },
    1: {
        fields: ['project_type'],
        tooltips: {
            project_type: '样本的项目类型不一致，不允许混样'
        }
    },
    2: {
        fields: ['project_type'],
        tooltips: {
            project_type: '样本的项目类型不一致，不允许混样'
        }
    },
    3: {
        fields: ['lib_name', 'seq_type', 'require_data', 'unit_data'],
        tooltips: {
            lib_name: '样本的建库类型不一致，不允许混样',
            seq_type: '样本的序策略不一致，不允许混样',
            require_data: '样本的数据量要求不一致，不允许混样',
            unit_data: '样本的数据量单位不一致，不允许混样',
        }
    },
    4: {
        fields: ['lib_name'],
        tooltips: {
            lib_name: '样本的建库类型不一致，不允许混样',
        }
    },
};