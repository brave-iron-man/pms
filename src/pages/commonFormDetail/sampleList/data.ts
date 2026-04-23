// 项目开题-高通量
// 开题待办-高通量和重生成高通量
// 分析待办-自产和自产复制高通量
// 终止开题单-项目开题（部分开题）、开题待办（包括重生产）、分析待办（自产和自产复制）-高通量
export const highThroughputColumns: ObjType[] = [
  {
    title: "入库单号",
    dataIndex: "storage_code",
    fixed: "left",
    width: 150,
    props: {
      tableName: "o_proposaldetail",
      batchSearch: true,
    },
  },
  {
    title: "派森诺编号",
    dataIndex: "psn_code",
    width: 150,
    props: {
      tableName: "o_proposaldetail",
      batchSearch: true,
    },
  },
  {
    title: "样本名称",
    dataIndex: "name_cn",
    width: 120,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
  {
    title: "样本来源",
    dataIndex: "sample_source",
    width: 120,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
  {
    title: "质检结果",
    dataIndex: "detection_level",
    width: 120,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
  {
    title: "质检完成时间",
    dataIndex: "detection_time",
    width: 180,
    props: {
      tableName: "o_proposaldetail",
      showTime: true,
    },
  },
  {
    // TODO：要求是和建库类型/项目类型一样（因表和字段一样没法同时做搜索与排序）
    title: "扩增区域",
    dataIndex: "lib_name",
    width: 120,
    props: {
      tableName: "o_proposaldetail",
      // singleSearch: true
    },
  },
  {
    title: "扩增完成时间",
    dataIndex: "amp_time",
    width: 180,
    props: {
      tableName: "o_proposaldetail",
      showTime: true,
    },
  },
  {
    title: "建库类型",
    dataIndex: "lib_name",
    width: 120,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
  {
    title: "片段长度",
    dataIndex: "fragment_size",
    width: 120,
    isNumber: true,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
      searchTypeValue: "number",
    },
  },
  {
    title: "测序策略",
    dataIndex: "seq_type",
    width: 150,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
  {
    title: "是否风险建库",
    dataIndex: "is_risk",
    width: 150,
    render: (text: number) => (text === 1 ? "是" : "否"),
    props: {
      tableName: "o_proposaldetail",
      checkboxOptions: [
        {
          label: "是",
          value: 1,
        },
        {
          label: "否",
          value: -1,
        },
      ],
    },
  },
  {
    title: "数据量要求",
    dataIndex: "require_data",
    width: 150,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
  {
    title: "数据量单位",
    dataIndex: "unit_data",
    width: 150,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
  {
    title: "barcode",
    dataIndex: "barcode",
    width: 150,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
  {
    title: "板号",
    dataIndex: "board_code",
    width: 150,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
  {
    title: "板位置",
    dataIndex: "hole_code",
    width: 150,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
  {
    title: "备注",
    dataIndex: "remark",
    width: 150,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
];

// 项目开题-蛋白代谢和基因工程
// 开题待办-蛋白代谢和基因工程和重生产蛋白代谢和基因工程
// 分析待办-自产和自产复制蛋白代谢和基因工程
// 终止开题单-项目开题（部分开题）、开题待办（包括重生产）、分析待办（自产和自产复制）-蛋白代谢和基因工程
export const proteinMetabolismColumn: ObjType[] = [
  {
    title: "入库单号",
    dataIndex: "storage_code",
    fixed: "left",
    width: 200,
    props: {
      tableName: "o_proposaldetail",
      batchSearch: true,
    },
  },
  {
    title: "派森诺编号",
    dataIndex: "psn_code",
    width: 150,
    props: {
      tableName: "o_proposaldetail",
      batchSearch: true,
    },
  },
  {
    title: "样本名称",
    dataIndex: "name_cn",
    width: 150,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
  {
    title: "样本类型",
    dataIndex: "sample_type",
    width: 180,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
  {
    title: "质检结果",
    dataIndex: "detection_level",
    width: 120,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
  {
    title: "质检完成时间",
    dataIndex: "detection_time",
    width: 200,
    props: {
      tableName: "o_proposaldetail",
      showTime: true,
    },
  },
  {
    // TODO：要求是和建库类型/项目类型一样（因表和字段一样没法同时做搜索与排序）
    title: "扩增区域",
    dataIndex: "lib_name",
    width: 150,
    props: {
      tableName: "o_proposaldetail",
      // singleSearch: true
    },
  },
  {
    title: "项目类型",
    dataIndex: "lib_name",
    width: 150,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
  {
    title: "是否风险上机",
    dataIndex: "is_risk",
    width: 180,
    render: (text: number) => (text === 1 ? "是" : "否"),
    props: {
      tableName: "o_proposaldetail",
      checkboxOptions: [
        {
          label: "是",
          value: 1,
        },
        {
          label: "否",
          value: -1,
        },
      ],
    },
  },
  {
    title: "备注",
    dataIndex: "remark",
    width: 220,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
];

// 项目开题-仅测序
// 开题待办-仅测序
// 分析待办-自产和自产复制仅测序
// 终止开题单-项目开题（部分开题）、开题待办、分析待办（自产和自产复制）-仅测序
export const onlySequencingColumns: ObjType[] = [
  {
    title: "入库单号",
    dataIndex: "storage_code",
    fixed: "left",
    width: 150,
    props: {
      tableName: "o_proposaldetail",
      batchSearch: true,
    },
  },
  {
    title: "派森诺编号",
    dataIndex: "psn_code",
    width: 150,
    props: {
      tableName: "o_proposaldetail",
      batchSearch: true,
    },
  },
  {
    title: "样本名称",
    dataIndex: "name_cn",
    width: 120,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
  {
    title: "质检结果",
    dataIndex: "detection_level",
    width: 120,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
  {
    title: "质检完成时间",
    dataIndex: "detection_time",
    width: 180,
    props: {
      tableName: "o_proposaldetail",
      showTime: true,
    },
  },
  {
    // TODO：要求是和建库类型/项目类型一样（因表和字段一样没法同时做搜索与排序）
    title: "扩增区域",
    dataIndex: "lib_name",
    width: 120,
    props: {
      tableName: "o_proposaldetail",
      // singleSearch: true
    },
  },
  {
    title: "建库类型",
    dataIndex: "lib_name",
    width: 120,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
  {
    title: "测序策略",
    dataIndex: "seq_type",
    width: 150,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
  {
    title: "是否风险上机",
    dataIndex: "is_risk",
    width: 150,
    render: (text: number) => (text === 1 ? "是" : "否"),
    props: {
      tableName: "o_proposaldetail",
      checkboxOptions: [
        {
          label: "是",
          value: 1,
        },
        {
          label: "否",
          value: -1,
        },
      ],
    },
  },
  {
    title: "数据量要求",
    dataIndex: "require_data",
    width: 150,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
  {
    title: "数据量单位",
    dataIndex: "unit_data",
    width: 150,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
  {
    title: "片段长度",
    dataIndex: "fragment_size",
    width: 120,
    isNumber: true,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
      searchTypeValue: "number",
    },
  },
  {
    title: "备注",
    dataIndex: "remark",
    width: 150,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
];

// 项目开题-仅分析
// 开题待办-仅分析
// 分析待办-自产和自产复制仅分析
// 终止订单-自产和委外
// 终止开题单-项目开题（部分开题）、开题待办、分析待办（自产和自产复制）-仅分析
export const onlyAnalyzeColumns: ObjType[] = [
  {
    title: "入库单号",
    dataIndex: "storage_code",
    fixed: "left",
    width: 200,
    props: {
      tableName: "o_proposaldetail",
      batchSearch: true,
    },
  },
  {
    title: "派森诺编号",
    dataIndex: "psn_code",
    // width: 150,
    props: {
      tableName: "o_proposaldetail",
      batchSearch: true,
    },
  },
  {
    title: "样本名称",
    dataIndex: "name_cn",
    // width: 120,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
  {
    // TODO：要求是和建库类型/项目类型一样（因表和字段一样没法同时做搜索与排序）
    title: "扩增区域",
    dataIndex: "lib_name",
    // width: 120,
    props: {
      tableName: "o_proposaldetail",
      // singleSearch: true
    },
  },
  {
    title: "建库类型",
    dataIndex: "lib_name",
    // width: 120,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
  {
    title: "备注",
    dataIndex: "remark",
    // width: 150,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
];

// 委外项目开题-全委外、委外测序
// 分析待办-全委外、委外测序
// 终止开题单-全委外、委外测序
export const projectProposalSequencingColumn: ObjType[] = [
  {
    title: "入库单号",
    dataIndex: "storage_code",
    fixed: "left",
    width: 150,
    props: {
      tableName: "o_proposaldetail",
      batchSearch: true,
    },
  },
  {
    title: "派森诺编号",
    dataIndex: "psn_code",
    width: 150,
    props: {
      tableName: "o_proposaldetail",
      batchSearch: true,
    },
  },
  {
    title: "样本名称",
    dataIndex: "name_cn",
    width: 120,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
  {
    title: "质检结果",
    dataIndex: "detection_level",
    width: 120,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
  {
    // TODO：要求是和建库类型/项目类型一样（因表和字段一样没法同时做搜索与排序）
    title: "扩增区域",
    dataIndex: "lib_name",
    width: 120,
    props: {
      tableName: "o_proposaldetail",
      // singleSearch: true
    },
  },
  {
    title: "建库类型",
    dataIndex: "lib_name",
    width: 120,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
  {
    title: " 测序策略",
    dataIndex: "seq_type",
    width: 150,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
  {
    title: "数据量要求",
    dataIndex: "require_data",
    width: 150,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
  {
    title: "数据量单位",
    dataIndex: "unit_data",
    width: 150,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
  {
    title: "备注",
    dataIndex: "remark",
    width: 150,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
];

// 委外项目开题-委外仅分析
// 分析待办-委外仅分析
// 终止开题单-委外仅分析
export const projectProposalOnlyAnalyzeColumn: ObjType[] = [
  {
    title: "入库单号",
    dataIndex: "storage_code",
    fixed: "left",
    width: 150,
    props: {
      tableName: "o_proposaldetail",
      batchSearch: true,
    },
  },
  {
    title: "派森诺编号",
    dataIndex: "psn_code",
    width: 150,
    props: {
      tableName: "o_proposaldetail",
      batchSearch: true,
    },
  },
  {
    title: "样本名称",
    dataIndex: "name_cn",
    width: 120,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
  {
    title: "质检结果",
    dataIndex: "detection_level",
    width: 120,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
  {
    // TODO：要求是和建库类型/项目类型一样（因表和字段一样没法同时做搜索与排序）
    title: "扩增区域",
    dataIndex: "lib_name",
    width: 120,
    props: {
      tableName: "o_proposaldetail",
      // singleSearch: true
    },
  },
  {
    title: "建库类型",
    dataIndex: "lib_name",
    width: 120,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
  {
    title: " 测序策略",
    dataIndex: "seq_type",
    width: 150,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
  {
    title: "备注",
    dataIndex: "remark",
    width: 150,
    props: {
      tableName: "o_proposaldetail",
      singleSearch: true,
    },
  },
];

// 混样表头
// 项目开题（排除仅收费）
// 开题待办（排除重结算）
// 终止开题单-项目开题（部分开题）-高通量、蛋白代谢、基因工程、仅分析、仅测序
// 终止开题单-开题待办：开题待办-高通量、蛋白代谢、基因工程、仅分析、仅测序、重生产
// 终止开题单-分析待办（自产和自产复制）-高通量、蛋白代谢、基因工程、仅分析、仅测序
export const mixedColumns: ObjType[] = [
  {
    title: "混样派森诺编号",
    dataIndex: "psn_code",
    align: "center",
  },
  {
    title: "派森诺编号",
    dataIndex: "parent_psn_code",
    align: "center",
  },
];


// 合并分析样本
export const mergeColumns: ObjType[] = [
  {
    title: "入库单号",
    dataIndex: "storage_code",
    width: 150,
    fixed: 'left',
    props: { batchSearch: true, tableName: 'a_analysisdetail' },
  },
  {
    title: "开题单号",
    dataIndex: "proposal_code",
    width: 150,
    props: { batchSearch: true, tableName: 'a_analysisdetail' },
  },
  {
    title: "派森诺编号",
    dataIndex: "psn_code",
    width: 150,
    props: { batchSearch: true, tableName: 'a_analysisdetail' },
  },
  {
    title: "样品名称",
    dataIndex: "name_cn",
    width: 120,
    props: { showSearch: true, tableName: 'a_analysisdetail' },
  },
  {
    title: "样本类型",
    dataIndex: "sample_type",
    width: 120,
    props: { showSearch: true, tableName: 'a_analysisdetail' },
  },
  {
    title: "建库/项目类型",
    dataIndex: "lib_name",
    width: 120,
    props: { showSearch: true, tableName: 'a_analysisdetail' },
  },
  {
    title: "备注",
    dataIndex: "remark",
    width: 180,
    props: { showSearch: true, tableName: 'a_analysisdetail' },
  },
];

// 外源样本
export const outsourceColumns: ObjType[] = [
  {
    title: "样品名称",
    dataIndex: "name_cn",
    width: 120,
    props: { showSearch: true, tableName: 'a_analysisdetail' },
  },
  {
    title: "备注",
    dataIndex: "remark",
    width: 180,
    props: { showSearch: true, tableName: 'a_analysisdetail' },
  },
];

// 获取样本表头
export const getColumns = ({ webOperateType, proposalType }: ObjType) => {
  if (!webOperateType && webOperateType !== 0 || !proposalType) return [];
  const columnsMap: ObjType = {
    2: highThroughputColumns,
    1: proteinMetabolismColumn,
    6: proteinMetabolismColumn,
    5: onlySequencingColumns,
    4: onlyAnalyzeColumns,
    8: onlyAnalyzeColumns,
    11: projectProposalSequencingColumn,
    12: projectProposalSequencingColumn,
    13: projectProposalOnlyAnalyzeColumn,
  };
  return columnsMap[proposalType] || []
};

// 判断是否有混样表
export const getMixedTable = ({ webOperateType }: ObjType) => {
  if (webOperateType === 0 || webOperateType === 1 || webOperateType === 5) {
    return true;
  }
};

// 批量导入按钮
export const getImportButton = ({ webOperateType, outsourceType }: ObjType) => {
  if (webOperateType === 0 || webOperateType === 1 || webOperateType === 2 && outsourceType === 1) {
    return true;
  }
};

// 添加和删除按钮
export const getAddDeleteButton = ({ webOperateType, outsourceType }: ObjType) => {
  if (webOperateType === 0 || webOperateType === 1 || webOperateType === 2 && outsourceType === 1 || webOperateType === 3) {
    return true;
  }
};

// 混样按钮
export const getMixedDisassemblyButton = ({ webOperateType }: ObjType) => {
  if (webOperateType === 0 || webOperateType === 1) {
    return true;
  }
};

// 获取混样时提示语
export const getMixedVerificate = ({
  webOperateType,
  proposalType,
  isRedo,
}: ObjType) => {
  if (webOperateType === 0 || webOperateType === 1) {
    if (isRedo) {
      return {
        fields: [
          "amp_area",
          "lib_name",
          "fragment_length",
          "seq_type",
          "require_data",
          "unit_data",
        ],
        tooltips: {
          amp_area: "样本的扩增区域不一致，不允许混样",
          lib_name: "样本的建库类型不一致，不允许混样",
          fragment_length: "样本的片段长度不一致，不允许混样",
          seq_type: "样本的序策略不一致，不允许混样",
          require_data: "样本的数据量要求不一致，不允许混样",
          unit_data: "样本的数据量单位不一致，不允许混样",
        },
      };
    } else {
      const verificateData: ObjType = {
        2: {
          fields: [
            "amp_area",
            "lib_name",
            "fragment_length",
            "seq_type",
            "require_data",
            "unit_data",
          ],
          tooltips: {
            amp_area: "样本的扩增区域不一致，不允许混样",
            lib_name: "样本的建库类型不一致，不允许混样",
            fragment_length: "样本的片段长度不一致，不允许混样",
            seq_type: "样本的序策略不一致，不允许混样",
            require_data: "样本的数据量要求不一致，不允许混样",
            unit_data: "样本的数据量单位不一致，不允许混样",
          },
        },
        1: {
          fields: ["lib_name"],
          tooltips: {
            lib_name: "样本的项目类型不一致，不允许混样",
          },
        },
        6: {
          fields: ["lib_name"],
          tooltips: {
            lib_name: "样本的项目类型不一致，不允许混样",
          },
        },
        5: {
          fields: ["lib_name", "seq_type", "require_data", "unit_data"],
          tooltips: {
            lib_name: "样本的建库类型不一致，不允许混样",
            seq_type: "样本的序策略不一致，不允许混样",
            require_data: "样本的数据量要求不一致，不允许混样",
            unit_data: "样本的数据量单位不一致，不允许混样",
          },
        },
        4: {
          fields: ["lib_name"],
          tooltips: {
            lib_name: "样本的建库类型不一致，不允许混样",
          },
        },
      };
      return verificateData[proposalType];
    }
  }
};

export const getValidatorFields = ({
  webOperateType,
  proposalType,
  isRedo,
  outsourceType,
}: ObjType) => {
  if (webOperateType === 0 && proposalType !== 7) {
    const proposalTypeMap: ObjType = {
      2: ["lib_name", "seq_type"],
      1: ["lib_name"],
      6: ["lib_name"],
      5: ["lib_name", "seq_type"],
      4: ["lib_name"],
    };
    return proposalTypeMap[proposalType] || [];
  } else if (webOperateType === 1 && proposalType !== 7) {
    if (isRedo) {
      return ["lib_name", "seq_type"];
    } else {
      const proposalTypeMap: ObjType = {
        2: ["lib_name", "seq_type"],
        1: ["lib_name"],
        6: ["lib_name"],
        5: ["lib_name", "seq_type"],
        4: ["lib_name"],
      };
      return proposalTypeMap[proposalType] || [];
    }
  } else if (webOperateType === 2 && outsourceType === 1) {
    return ["lib_name", "seq_type"];
  } else if (webOperateType === 3) {
    const proposalTypeMap: ObjType = {
      2: ["lib_name", "seq_type"],
      1: ["lib_name"],
      6: ["lib_name"],
      5: ["lib_name", "seq_type"],
      4: ["lib_name"],
      11: ["lib_name", "seq_type"],
      12: ["lib_name", "seq_type"],
      13: ["lib_name", "seq_type"],
    };
    return proposalTypeMap[proposalType] || [];
  }
  return [];
};

export const fieldsMap: ObjType = {
  is_risk: {
    1: "是",
    "-1": "否",
  },
};

export const validatorFieldTooltips: Record<string, string> = {
  lib_name: "样本列表中建库类型不一致，不允许开题",
  seq_type: "样本列表中测序策略不一致，不允许开题",
};

export const marginStyle = { marginRight: 16 };