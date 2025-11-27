// 项目开题-高通量；开题待办-高通量、蛋白代谢、基因工程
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
        title: '质检结果',
        dataIndex: 'detection_level',
        width: 120,
        props: {
            tableName: 'o_proposaldetail',
            singleSearch: true
        }
    },
    {
        title: '质检完成时间',
        dataIndex: 'detection_time',
        width: 180,
        props: {
            tableName: 'o_proposaldetail',
            time: true
        }
    },
    {
        // TODO：要求是和建库类型/项目类型一样（因表和字段一样没法同时做搜索与排序）
        title: '扩增区域',
        dataIndex: 'lib_name',
        width: 120,
        // props: {
        //     tableName: 'o_proposaldetail',
        //     // singleSearch: true
        // }
    },
    {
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
        title: '片段长度',
        dataIndex: 'fragment_size',
        width: 120,
        isNumber: true,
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
        dataIndex: 'hole_code',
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

// 项目开题-蛋白代谢和基因工程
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
        title: '质检结果',
        dataIndex: 'detection_level',
        width: 120,
        props: {
            tableName: 'o_proposaldetail',
            singleSearch: true
        }
    },
    {
        title: '质检完成时间',
        dataIndex: 'detection_time',
        width: 180,
        props: {
            tableName: 'o_proposaldetail',
            time: true
        }
    },
    {
        // TODO：要求是和建库类型/项目类型一样（因表和字段一样没法同时做搜索与排序）
        title: '扩增区域',
        dataIndex: 'lib_name',
        width: 120,
        // props: {
        //     tableName: 'o_proposaldetail',
        //     // singleSearch: true
        // }
    },
    {
        title: '项目类型',
        dataIndex: 'lib_name',
        width: 120,
        props: {
            tableName: 'o_proposaldetail',
            singleSearch: true
        }
    },
    {
        title: '是否风险上机',
        dataIndex: 'is_risk',
        width: 180,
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
        title: '备注',
        dataIndex: 'remark',
        width: 150,
        props: {
            tableName: 'o_proposaldetail',
            singleSearch: true
        }
    },
];

// 项目开题-仅测序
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
        title: '质检结果',
        dataIndex: 'detection_level',
        width: 120,
        props: {
            tableName: 'o_proposaldetail',
            singleSearch: true
        }
    },
    {
        title: '质检完成时间',
        dataIndex: 'detection_time',
        width: 180,
        props: {
            tableName: 'o_proposaldetail',
            time: true
        }
    },
    {
        // TODO：要求是和建库类型/项目类型一样（因表和字段一样没法同时做搜索与排序）
        title: '扩增区域',
        dataIndex: 'lib_name',
        width: 120,
        // props: {
        //     tableName: 'o_proposaldetail',
        //     // singleSearch: true
        // }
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

// 项目开题-仅分析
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
        // TODO：要求是和建库类型/项目类型一样（因表和字段一样没法同时做搜索与排序）
        title: '扩增区域',
        dataIndex: 'lib_name',
        width: 120,
        // props: {
        //     tableName: 'o_proposaldetail',
        //     // singleSearch: true
        // }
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

// 委外项目开题-委外测序/全委外
export const projectProposalSequencingColumn: ObjType[] = [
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
        title: '质检结果',
        dataIndex: 'detection_level',
        width: 120,
        props: {
            tableName: 'o_proposaldetail',
            singleSearch: true
        }
    },
    {
        // TODO：要求是和建库类型/项目类型一样（因表和字段一样没法同时做搜索与排序）
        title: '扩增区域',
        dataIndex: 'lib_name',
        width: 120,
        // props: {
        //     tableName: 'o_proposaldetail',
        //     // singleSearch: true
        // }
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

// 委外项目开题-委外仅分析
export const projectProposalOnlyAnalyzeColumn: ObjType[] = [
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
        title: '质检结果',
        dataIndex: 'detection_level',
        width: 120,
        props: {
            tableName: 'o_proposaldetail',
            singleSearch: true
        }
    },
    {
        // TODO：要求是和建库类型/项目类型一样（因表和字段一样没法同时做搜索与排序）
        title: '扩增区域',
        dataIndex: 'lib_name',
        width: 120,
        // props: {
        //     tableName: 'o_proposaldetail',
        //     // singleSearch: true
        // }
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
        title: '备注',
        dataIndex: 'remark',
        width: 150,
        props: {
            tableName: 'o_proposaldetail',
            singleSearch: true
        }
    },
];

// 混样表头
export const mixedColumns: ObjType[] = [
    {
        title: '混样派森诺编号',
        dataIndex: 'psn_code',
        align: 'center',
    },
    {
        title: '派森诺编号',
        dataIndex: 'parent_psn_code',
        align: 'center',
    },
];


// 获取混样时提示语
export const getMixedVerificate = ({ type, proposal_type, isRedo }: ObjType) => {
    if (type === 'projectProposal') {
        const verificateData: ObjType = {
            2: {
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
                fields: ['lib_name'],
                tooltips: {
                    lib_name: '样本的项目类型不一致，不允许混样'
                }
            },
            6: {
                fields: ['lib_name'],
                tooltips: {
                    lib_name: '样本的项目类型不一致，不允许混样'
                }
            },
            5: {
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
        return verificateData[proposal_type]
    } else if (type === 'proposalAgency') {
        if (isRedo) {
            return {
                fields: ['amp_area', 'lib_name', 'fragment_length', 'seq_type', 'require_data', 'unit_data'],
                tooltips: {
                    amp_area: '样本的扩增区域不一致，不允许混样',
                    lib_name: '样本的建库类型不一致，不允许混样',
                    fragment_length: '样本的片段长度不一致，不允许混样',
                    seq_type: '样本的序策略不一致，不允许混样',
                    require_data: '样本的数据量要求不一致，不允许混样',
                    unit_data: '样本的数据量单位不一致，不允许混样',
                }
            }
        } else {
            const verificateData: ObjType = {
                2: {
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
                    fields: ['lib_name'],
                    tooltips: {
                        lib_name: '样本的项目类型不一致，不允许混样'
                    }
                },
                6: {
                    fields: ['lib_name'],
                    tooltips: {
                        lib_name: '样本的项目类型不一致，不允许混样'
                    }
                },
                5: {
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
            return verificateData[proposal_type]
        }

    }
};

// 获取样本表头
export const getColumns = ({ type, proposal_type, isRedo }: ObjType) => {
    const columnsMap: ObjType = {
        2: highThroughputColumns,
        1: proteinMetabolismColumn,
        6: proteinMetabolismColumn,
        5: onlySequencingColumns,
        4: onlyAnalyzeColumns
    };
    const outsourceColumnsMap: ObjType = {
        11: projectProposalSequencingColumn,
        12: projectProposalSequencingColumn,
        13: projectProposalOnlyAnalyzeColumn
    };

    if (type === 'projectProposal') {
        return columnsMap[proposal_type] || [];
    } else if (type === 'proposalAgency') {
        // 重生产与正常开题一样
        // if (isRedo) {
        //     return highThroughputColumns;
        // } else {
        return columnsMap[proposal_type] || []
        // }
    } else if (type === 'outsourceProjectProposal' || type === 'outsourceDataReturn' || type === 'outsourceDataReview') {
        return outsourceColumnsMap[proposal_type] || []
    }
    else if (type === 'analyzeTodoList') {
        if (proposal_type === 11 || proposal_type === 12 || proposal_type === 13) {
            return outsourceColumnsMap[proposal_type] || []
        }
        return columnsMap[proposal_type] || []
    }
    else if (type === 'terminateOrderSettle') {
        return onlyAnalyzeColumns;
    } else if (type === 'terminateProposalSettle') {
        if (proposal_type === 11 || proposal_type === 12 || proposal_type === 13) {
            return outsourceColumnsMap[proposal_type] || []
        }
        return columnsMap[proposal_type] || []
    }
    return [];
}
export const getMixedTable = ({ type, proposal_type, isRedo }: ObjType) => {
    if (type === 'projectProposal') {
        if (proposal_type !== 7) return true;
    } else if (type === 'proposalAgency') {
        // if (!isRedo) return true;
        return true;
    }
}

export const marginStyle = { marginRight: 16 };

export const fieldsMap: ObjType = {
    is_risk: {
        1: '是',
        '-1': '否'
    }
};

// 少了分析待办、终止订单、终止开题
export const getValidatorFields = ({ type, proposal_type, isRedo }: ObjType) => {
    if (type === 'projectProposal') {
        if (proposal_type === 7) {
            return []
        } else {
            const proposalTypeMap: ObjType = {
                2: ['lib_name', 'seq_type',],
                1: ['lib_name'],
                6: ['lib_name'],
                5: ['lib_name', 'seq_type',],
                4: ['lib_name']
            };
            return proposalTypeMap[proposal_type];
        }
    } else if (type === 'proposalAgency') {
        if (isRedo) {
            if (proposal_type === 7) {
                return [];
            }
            return ['lib_name', 'seq_type',]
        } else {
            const proposalTypeMap: ObjType = {
                2: ['lib_name', 'seq_type',],
                1: ['lib_name'],
                6: ['lib_name'],
                5: ['lib_name', 'seq_type',],
                4: ['lib_name']
            };
            return proposalTypeMap[proposal_type];
        }
    } else if (type === 'outsourceProjectProposal') {
        return ['lib_name', 'seq_type',]
    }
    return [];
};

export const ValidatorFieldTooltips: Record<string, string> = {
    lib_name: '样本列表中建库类型不一致，不允许开题',
    seq_type: '样本列表中测序策略不一致，不允许开题'
};


export const getExportButton = (type: string) => {
    if (type === 'projectProposal') {
        return true;
    } else if (type === 'proposalAgency') {
        return true;
    } else if (type === 'outsourceProjectProposal') {
        return true;
    }
};

export const getAddDeleteButton = (type: string) => {
    if (type === 'projectProposal') {
        return true;
    } else if (type === 'proposalAgency') {
        return true;
    } else if (type === 'outsourceProjectProposal') {
        return true;
    } else if (type === 'terminateOrderSettle') {
        return true;
    }
};

export const getMixedDisassemblyButton = (type: string) => {
    if (type === 'projectProposal') {
        return true;
    } else if (type === 'proposalAgency') {
        return true;
    }
};

