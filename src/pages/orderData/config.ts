export const metabolismInfoOrder = {
    title: "代谢信息单",
    modules: [
        {
            moduleTitle: "合同信息",
            options: [
                {
                    label: "极速项目",
                    name: "is_topspeed",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "项目名称",
                    name: "project_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "合同编号",
                    name: "contract_code",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "子项目编号",
                    name: "project_code",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "子项目名称",
                    name: "sub_project_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "客户姓名",
                    name: "customer_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "客户电话",
                    name: "customer_phone",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "客户单位",
                    name: "customer_company",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "销售姓名",
                    name: "sale_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "销售电话",
                    name: "sale_phone",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "销售邮箱",
                    name: "sale_email",
                    tableName: "sampleOrderInfo",
                },
            ],
        },
        {
            moduleTitle: "物流信息",
            options: [
                {
                    label: "寄送地址",
                    name: "sample_centre",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "是否历史样品",
                    name: "is_his",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "快递单位",
                    name: "express_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "快递单号",
                    name: "express_code",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "运输条件",
                    name: "transport",
                    tableName: "sampleOrderInfo",
                },
            ],
        },
        {
            moduleTitle: "返样信息",
            options: [
                {
                    label: "结题后样品处理方式",
                    name: "return_type",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "返样类型",
                    name: "return_type",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "返样联系人",
                    name: "return_contact",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "返样电话",
                    name: "return_phone",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "返样地址",
                    name: "return_address",
                    tableName: "sampleOrderInfo",
                },
            ],
        },
        {
            moduleTitle: "实验信息",
            options: [
                {
                    label: "实验平台",
                    name: "lib_type",
                    tableName: "metOrderInfo",
                },
                {
                    label: "项目类型",
                    name: "project_type",
                    tableName: "metOrderInfo",
                },
                {
                    label: "其他备注",
                    name: "remark",
                    tableName: "sampleOrderInfo",
                },
            ],
        },
        {
            moduleTitle: "样本信息",
            options: [
                {
                    label: "保存方式",
                    name: "save_type",
                    tableName: "metOrderInfo",
                },
                {
                    label: "样本类型",
                    name: "sample_type",
                    tableName: "metOrderInfo",
                },
                {
                    label: "样本特性",
                    name: "sample_character",
                    tableName: "metOrderInfo",
                },
                {
                    label: "有无感染性",
                    name: "is_infect",
                    tableName: "metOrderInfo",
                },
                {
                    label: "物种中文名称",
                    name: "name_cn",
                    tableName: "metOrderInfo",
                },
                {
                    label: "物种拉丁名称",
                    name: "name_ld",
                    tableName: "metOrderInfo",
                },
                {
                    label: "样品状态",
                    name: "sample_status",
                    tableName: "metOrderInfo",
                },
                {
                    label: "血液样本溶血是否实验",
                    name: "is_hemolysis",
                    tableName: "metOrderInfo",
                },
            ],
        },
    ],
    tables: [
        {
            tableTitle: "样本列表",
            tableName: "metDetailList",
            columns: [
                {
                    title: "样品混拆类型",
                    dataIndex: "mix_type",
                    render: (data: ObjType) => data?.label || "",
                    align: "center",
                },
                {
                    title: "是否备用样品",
                    dataIndex: "is_standby",
                    align: "center",
                    render: (data: string) => {
                        const DATAMAP: ObjType = {
                            "-1": "否",
                            1: "是",
                        };
                        return DATAMAP[data];
                    },
                },
                {
                    title: "样品名称",
                    dataIndex: "name_cn",
                    align: "center",
                },
                {
                    title: "样品来源",
                    dataIndex: "sample_source",
                    align: "center",
                },
                {
                    title: "样品类型",
                    dataIndex: "sample_type",
                    align: "center",
                },
                {
                    title: "送达管数",
                    dataIndex: "tube_num",
                    align: "center",
                },
                {
                    title: "项目类型",
                    dataIndex: "project_name",
                    align: "center",
                },
                {
                    title: "其他项目类型",
                    dataIndex: "sub_project_type",
                    align: "center",
                },
                {
                    title: "样品浓度",
                    dataIndex: "concentration",
                    align: "center",
                },
                {
                    title: "样品体积",
                    dataIndex: "volume",
                    align: "center",
                },
                {
                    title: "分组名称",
                    dataIndex: "group_name",
                    align: "center",
                },
                {
                    title: "管标名称",
                    dataIndex: "name_tube",
                    align: "center",
                },
                {
                    title: "是否参与实验",
                    dataIndex: "is_exp",
                    align: "center",
                    render: (data: string) => {
                        const DATAMAP: ObjType = {
                            "-1": "否",
                            1: "是",
                        };
                        return DATAMAP[data];
                    },
                },
                {
                    title: "备注",
                    dataIndex: "remark",
                    align: "center",
                },
            ],
        },
        {
            tableTitle: "混样/拆样策略",
            tableName: "metDetailList",
            columns: [
                {
                    title: "混拆类型",
                    dataIndex: "mix_type",
                    align: "center",
                    render: (data: ObjType) => data?.label || "",
                },
                {
                    title: "混样/拆样后样品名称",
                    dataIndex: "name_cn",
                    align: "center",
                },
                // {
                //   title: "原样品名称",
                //   dataIndex: "name_cn",
                // },
                {
                    title: "混样方式",
                    dataIndex: "mix_meth",
                    align: "center",
                    render: (data: ObjType) => data?.label || "",
                },
                {
                    title: "其他备注",
                    dataIndex: "remark",
                    align: "center",
                },
                {
                    title: "项目类型",
                    dataIndex: "project_name",
                    align: "center",
                },
                {
                    title: "其他项目类型",
                    dataIndex: "sub_project_type",
                    align: "center",
                },
                {
                    title: "分组名称",
                    dataIndex: "group_name",
                    align: "center",
                },
                {
                    title: "原管标名称",
                    dataIndex: "name_tube",
                    align: "center",
                },
            ],
        },
    ],
};

export const originalInfoOrder = {
    title: "NGS原样信息单",
    modules: [
        {
            moduleTitle: "合同信息",
            options: [
                {
                    label: "极速项目",
                    name: "is_topspeed",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "项目名称",
                    name: "project_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "合同编号",
                    name: "contract_code",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "子项目编号",
                    name: "project_code",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "子项目名称",
                    name: "sub_project_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "客户姓名",
                    name: "customer_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "客户电话",
                    name: "customer_phone",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "客户单位",
                    name: "customer_company",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "销售姓名",
                    name: "sale_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "销售电话",
                    name: "sale_phone",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "销售邮箱",
                    name: "sale_email",
                    tableName: "sampleOrderInfo",
                },
            ],
        },
        {
            moduleTitle: "物流信息",
            options: [
                {
                    label: "寄送地址",
                    name: "sample_centre",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "是否历史样品",
                    name: "is_his",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "快递单位",
                    name: "express_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "快递单号",
                    name: "express_code",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "运输条件",
                    name: "transport",
                    tableName: "sampleOrderInfo",
                },
            ],
        },
        {
            moduleTitle: "返样信息",
            options: [
                {
                    label: "结题后样品处理方式",
                    name: "return_type",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "返样联系人",
                    name: "return_contact",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "返样电话",
                    name: "return_phone",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "返样地址",
                    name: "return_address",
                    tableName: "sampleOrderInfo",
                },
            ],
        },
        {
            moduleTitle: "实验信息",
            options: [
                {
                    label: "实验平台",
                    name: "lib_type",
                    tableName: "oriOrderInfo",
                },
                {
                    label: "建库类型",
                    name: "lib_name",
                    tableName: "oriOrderInfo",
                },
                {
                    label: "片段大小/bp",
                    name: "fragment_size",
                    tableName: "oriOrderInfo",
                },
                {
                    label: "测序策略",
                    name: "seq_name",
                    tableName: "oriOrderInfo",
                },
                {
                    label: "菌株鉴定类型",
                    name: "strain_identify",
                    tableName: "oriOrderInfo",
                },
                {
                    label: "其他备注",
                    name: "remark",
                    tableName: "sampleOrderInfo",
                },
            ],
        },
        {
            moduleTitle: "样本信息",
            options: [
                {
                    label: "保存方式",
                    name: "save_type",
                    tableName: "oriOrderInfo",
                },
                {
                    label: "样品类型",
                    name: "sample_type",
                    tableName: "oriOrderInfo",
                },
                {
                    label: "物种中文名",
                    name: "name_cn",
                    tableName: "oriOrderInfo",
                },
                {
                    label: "物种拉丁名",
                    name: "name_ld",
                    tableName: "oriOrderInfo",
                },
                {
                    label: "样本能否用完",
                    name: "run_out",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "有无感染性",
                    name: "is_infect",
                    tableName: "oriOrderInfo",
                },
            ],
        },
    ],
    tables: [
        {
            tableTitle: "扩增区域",
            tableName: "samplePrimerInfo",
            columns: [
                {
                    title: "引物编号",
                    dataIndex: "primers_code",
                    align: "center",
                },
                {
                    title: "轮次",
                    dataIndex: "cycle",
                    align: "center",
                    render: (data: any) => (Number(data) === 1 ? "第一轮" : Number(data) === 2 ? "第二轮" : ""),
                },
                {
                    title: "扩增区域名称",
                    dataIndex: "amp_area_name",
                    align: "center",
                },
                {
                    title: "目的片段长度/bp",
                    dataIndex: "fragment_size",
                    align: "center",
                },
                {
                    title: "上游引物名称",
                    dataIndex: "before_name",
                    align: "center",
                },
                {
                    title: "上游引物序列",
                    dataIndex: "before_index",
                    align: "center",
                },
                {
                    title: "下游引物名称",
                    dataIndex: "later_name",
                    align: "center",
                },
                {
                    title: "下游引物序列",
                    dataIndex: "later_index",
                    align: "center",
                },
            ],
        },
        {
            tableTitle: "样本列表",
            tableName: "oriDetailList",
            columns: [
                {
                    title: "样品混拆类型",
                    dataIndex: "mix_type",
                    align: "center",
                    render: (data: ObjType) => data?.label || "",
                },
                {
                    title: "是否备用样品",
                    dataIndex: "is_standby",
                    align: "center",
                    render: (data: string) => {
                        const DATAMAP: ObjType = {
                            "-1": "否",
                            1: "是",
                        };
                        return DATAMAP[data];
                    },
                },
                {
                    title: "样品名称",
                    dataIndex: "name_cn",
                    align: "center",
                },
                {
                    title: "样品来源",
                    dataIndex: "sample_source",
                    align: "center",
                },
                {
                    title: "样品类型",
                    dataIndex: "sample_type",
                    align: "center",
                },
                {
                    title: "送样管数",
                    dataIndex: "tube_num",
                    align: "center",
                },
                {
                    title: "建库类型",
                    dataIndex: "lib_name",
                    align: "center",
                },
                {
                    title: "其他建库类型",
                    dataIndex: "lib_remark",
                    align: "center",
                },
                {
                    title: "样品浓度",
                    dataIndex: "concentration",
                    align: "center",
                },
                {
                    title: "样品体积",
                    dataIndex: "volume",
                    align: "center",
                },
                {
                    title: "分组名称",
                    dataIndex: "group_name",
                    align: "center",
                },
                {
                    title: "管标名称",
                    dataIndex: "name_tube",
                    align: "center",
                },
                {
                    title: "是否参与实验",
                    dataIndex: "is_exp",
                    align: "center",
                    render: (data: string) => {
                        const DATAMAP: ObjType = {
                            "-1": "否",
                            1: "是",
                        };
                        return DATAMAP[data];
                    },
                },
                {
                    title: "备注",
                    dataIndex: "remark",
                    align: "center",
                },
            ],
        },
        {
            tableTitle: "混样/拆样策略",
            tableName: "oriDetailList",
            columns: [
                {
                    title: "混拆类型",
                    dataIndex: "mix_type",
                    align: "center",
                    render: (data: ObjType) => data?.label || "",
                },
                {
                    title: "混样/拆样后样品名称",
                    dataIndex: "name_cn",
                    align: "center",
                },
                // {
                //   title: "原样品名称",
                //   dataIndex: "name_cn",
                // },
                {
                    title: "混样方式",
                    dataIndex: "mix_meth",
                    align: "center",
                    render: (data: ObjType) => data?.label || "",
                },
                {
                    title: "其他备注",
                    dataIndex: "remark",
                    align: "center",
                },
                {
                    title: "建库类型",
                    dataIndex: "lib_name",
                    align: "center",
                },
                {
                    title: "其他建库类型",
                    dataIndex: "lib_remark",
                    align: "center",
                },
                {
                    title: "分组名称",
                    dataIndex: "group_name",
                    align: "center",
                },
                {
                    title: "原管标名称",
                    dataIndex: "name_tube",
                    align: "center",
                },
            ],
        },
    ],
};

export const nucleinInfoOrder = {
    title: "NGS核酸信息单",
    modules: [
        {
            moduleTitle: "合同信息",
            options: [
                {
                    label: "极速项目",
                    name: "is_topspeed",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "项目名称",
                    name: "project_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "合同编号",
                    name: "contract_code",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "子项目编号",
                    name: "project_code",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "子项目名称",
                    name: "sub_project_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "客户姓名",
                    name: "customer_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "客户电话",
                    name: "customer_phone",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "客户单位",
                    name: "customer_company",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "销售姓名",
                    name: "sale_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "销售电话",
                    name: "sale_phone",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "销售邮箱",
                    name: "sale_email",
                    tableName: "sampleOrderInfo",
                },
            ],
        },
        {
            moduleTitle: "物流信息",
            options: [
                {
                    label: "寄送地址",
                    name: "sample_centre",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "是否历史样品",
                    name: "is_his",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "快递单位",
                    name: "express_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "快递单号",
                    name: "express_code",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "运输条件",
                    name: "transport",
                    tableName: "sampleOrderInfo",
                },
            ],
        },
        {
            moduleTitle: "返样信息",
            options: [
                {
                    label: "结题后样品处理方式",
                    name: "return_type",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "返样联系人",
                    name: "return_contact",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "返样电话",
                    name: "return_phone",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "返样地址",
                    name: "return_address",
                    tableName: "sampleOrderInfo",
                },
            ],
        },
        {
            moduleTitle: "实验信息",
            options: [
                {
                    label: "实验平台",
                    name: "lib_type",
                    tableName: "nucOrderInfo",
                },
                {
                    label: "建库类型",
                    name: "lib_name",
                    tableName: "nucOrderInfo",
                },
                {
                    label: "片段大小/bp",
                    name: "fragment_size",
                    tableName: "nucOrderInfo",
                },
                {
                    label: "测序策略",
                    name: "seq_name",
                    tableName: "nucOrderInfo",
                },
                {
                    label: "菌株鉴定类型",
                    name: "strain_identify",
                    tableName: "nucOrderInfo",
                },
                {
                    label: "其他备注",
                    name: "remark",
                    tableName: "sampleOrderInfo",
                },
            ],
        },
        {
            moduleTitle: "样本信息",
            options: [
                {
                    label: "保存方式",
                    name: "save_type",
                    tableName: "nucOrderInfo",
                },
                {
                    label: "样品类型",
                    name: "sample_type",
                    tableName: "nucOrderInfo",
                },
                {
                    label: "样品特性",
                    name: "sample_character",
                    tableName: "nucOrderInfo",
                },
                {
                    label: "物种中文名",
                    name: "name_cn",
                    tableName: "nucOrderInfo",
                },
                {
                    label: "物种拉丁名",
                    name: "name_ld",
                    tableName: "nucOrderInfo",
                },
                {
                    label: "样本能否用完",
                    name: "run_out",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "有无感染性",
                    name: "is_infect",
                    tableName: "nucOrderInfo",
                },
            ],
        },
    ],
    tables: [
        {
            tableTitle: "扩增区域",
            tableName: "samplePrimerInfo",
            columns: [
                {
                    title: "引物编号",
                    dataIndex: "primers_code",
                    align: "center",
                },
                {
                    title: "轮次",
                    dataIndex: "cycle",
                    align: "center",
                    render: (data: any) => (Number(data) === 1 ? "第一轮" : Number(data) === 2 ? "第二轮" : ""),
                },
                {
                    title: "扩增区域名称",
                    dataIndex: "amp_area_name",
                    align: "center",
                },
                {
                    title: "目的片段长度/bp",
                    dataIndex: "fragment_size",
                    align: "center",
                },
                {
                    title: "上游引物名称",
                    dataIndex: "before_name",
                    align: "center",
                },
                {
                    title: "上游引物序列",
                    dataIndex: "before_index",
                    align: "center",
                },
                {
                    title: "下游引物名称",
                    dataIndex: "later_name",
                    align: "center",
                },
                {
                    title: "下游引物序列",
                    dataIndex: "later_index",
                    align: "center",
                },
            ],
        },
        {
            tableTitle: "样本列表",
            tableName: "nucDetailList",
            columns: [
                {
                    title: "样品混拆类型",
                    dataIndex: "mix_type",
                    align: "center",
                    render: (data: ObjType) => data?.label || "",
                },
                {
                    title: "是否备用样品",
                    dataIndex: "is_standby",
                    align: "center",
                    render: (data: string) => {
                        const DATAMAP: ObjType = {
                            "-1": "否",
                            1: "是",
                        };
                        return DATAMAP[data];
                    },
                },
                {
                    title: "样品名称",
                    dataIndex: "name_cn",
                    align: "center",
                },
                {
                    title: "样品来源",
                    dataIndex: "sample_source",
                    align: "center",
                },
                {
                    title: "样品类型",
                    dataIndex: "sample_type",
                    align: "center",
                },
                {
                    title: "送样管数",
                    dataIndex: "tube_num",
                    align: "center",
                },
                {
                    title: "建库类型",
                    dataIndex: "lib_name",
                    align: "center",
                },
                {
                    title: "其他建库类型",
                    dataIndex: "lib_remark",
                    align: "center",
                },
                {
                    title: "样品浓度",
                    dataIndex: "concentration",
                    align: "center",
                },
                {
                    title: "样品体积",
                    dataIndex: "volume",
                    align: "center",
                },
                {
                    title: "分组名称",
                    dataIndex: "group_name",
                    align: "center",
                },
                {
                    title: "管标名称",
                    dataIndex: "name_tube",
                    align: "center",
                },
                {
                    title: "是否参与实验",
                    dataIndex: "is_exp",
                    align: "center",
                    render: (data: string) => {
                        const DATAMAP: ObjType = {
                            "-1": "否",
                            1: "是",
                        };
                        return DATAMAP[data];
                    },
                },
                {
                    title: "备注",
                    dataIndex: "remark",
                    align: "center",
                },
            ],
        },
        {
            tableTitle: "混样/拆样策略",
            tableName: "nucDetailList",
            columns: [
                {
                    title: "混拆类型",
                    dataIndex: "mix_type",
                    align: "center",
                    render: (data: ObjType) => data?.label || "",
                },
                {
                    title: "混样/拆样后样品名称",
                    dataIndex: "name_cn",
                    align: "center",
                },
                // {
                //   title: "原样品名称",
                //   dataIndex: "name_cn",
                // },
                {
                    title: "混样方式",
                    dataIndex: "mix_meth",
                    align: "center",
                    render: (data: ObjType) => data?.label || "",
                },
                {
                    title: "其他备注",
                    dataIndex: "remark",
                    align: "center",
                },
                {
                    title: "建库类型",
                    dataIndex: "lib_name",
                    align: "center",
                },
                {
                    title: "其他建库类型",
                    dataIndex: "lib_remark",
                    align: "center",
                },
                {
                    title: "分组名称",
                    dataIndex: "group_name",
                    align: "center",
                },
                {
                    title: "原管标名称",
                    dataIndex: "name_tube",
                    align: "center",
                },
            ],
        },
    ],
};

export const libraryInfoOrder = {
    title: "文库信息单",
    modules: [
        {
            moduleTitle: "合同信息",
            options: [
                {
                    label: "极速项目",
                    name: "is_topspeed",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "项目名称",
                    name: "project_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "合同编号",
                    name: "contract_code",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "子项目编号",
                    name: "project_code",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "子项目名称",
                    name: "sub_project_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "客户姓名",
                    name: "customer_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "客户电话",
                    name: "customer_phone",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "客户单位",
                    name: "customer_company",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "销售姓名",
                    name: "sale_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "销售电话",
                    name: "sale_phone",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "销售邮箱",
                    name: "sale_email",
                    tableName: "sampleOrderInfo",
                },
            ],
        },
        {
            moduleTitle: "物流信息",
            options: [
                {
                    label: "寄送地址",
                    name: "sample_centre",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "是否历史样品",
                    name: "is_his",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "快递单位",
                    name: "express_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "快递单号",
                    name: "express_code",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "运输条件",
                    name: "transport",
                    tableName: "sampleOrderInfo",
                },
            ],
        },
        {
            moduleTitle: "返样信息",
            options: [
                {
                    label: "结题后样品处理方式",
                    name: "return_type",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "返样联系人",
                    name: "return_contact",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "返样电话",
                    name: "return_phone",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "返样地址",
                    name: "return_address",
                    tableName: "sampleOrderInfo",
                },
            ],
        },
        {
            moduleTitle: "实验信息",
            options: [
                {
                    label: "文库类型",
                    name: "lib_type",
                    tableName: "libOrderInfo",
                },
                {
                    label: "文库名称",
                    name: "lib_name",
                    tableName: "libOrderInfo",
                },
                {
                    label: "文库长度",
                    name: "fragment_size",
                    tableName: "libOrderInfo",
                },
                {
                    label: "测序策略",
                    name: "seq_name",
                    tableName: "libOrderInfo",
                },
                {
                    label: "测序要求",
                    name: "seq_demand",
                    tableName: "libOrderInfo",
                },
                {
                    label: "文库结构",
                    name: "lib_structure",
                    tableName: "libOrderInfo",
                },
                {
                    label: "判断为风险的文库是否需要客户确认后再上机",
                    name: "run_risk",
                    tableName: "libOrderInfo",
                },
                {
                    label: "判断为合格的文库派森诺是否可以直接安排上机",
                    name: "run_good",
                    tableName: "libOrderInfo",
                },
                {
                    label: "对于包lane或包run测序文库,上机前是否要添加phix",
                    name: "add_phix",
                    tableName: "sampleOrderInfo",
                },
            ],
        },
        {
            moduleTitle: "样本信息",
            options: [
                {
                    label: "保存方式",
                    name: "save_type",
                    tableName: "libOrderInfo",
                },
                {
                    label: "样本能否用完",
                    name: "run_out",
                    tableName: "sampleOrderInfo",
                },
            ],
        },
    ],
    tables: [
        {
            tableTitle: "样本列表",
            tableName: "libDetailList",
            columns: [
                {
                    title: "是否备用样品",
                    dataIndex: "is_standby",
                    align: "center",
                    render: (data: string) => {
                        const DATAMAP: ObjType = {
                            "-1": "否",
                            1: "是",
                        };
                        return DATAMAP[data];
                    },
                },
                {
                    title: "文库名",
                    dataIndex: "lib_name",
                    align: "center",
                },
                {
                    title: "文库类型",
                    dataIndex: "lib_type",
                    align: "center",
                },
                {
                    title: "qubit浓度",
                    dataIndex: "concentration",
                    align: "center",
                },
                {
                    title: "文库体积",
                    dataIndex: "volume",
                    align: "center",
                },
                {
                    title: "qPCR浓度",
                    dataIndex: "value_qpcr",
                    align: "center",
                },
                {
                    title: "测序数据量",
                    dataIndex: "seq_data",
                    align: "center",
                },
                {
                    title: "数据量单位",
                    dataIndex: "data_unit",
                    align: "center",
                },
                {
                    title: "管标名称",
                    dataIndex: "name_tube",
                    align: "center",
                },
                {
                    title: "备注",
                    dataIndex: "remark",
                    align: "center",
                },
            ],
        },
        {
            tableTitle: "子文库Index列表",
            tableName: "libIndexDetailList",
            columns: [
                {
                    title: "总文库名称",
                    dataIndex: "lib_name",
                    align: "center",
                },
                {
                    title: "子文库名称",
                    dataIndex: "sub_lib_name",
                    align: "center",
                },
                {
                    title: "Index序列(i7)",
                    dataIndex: "index_i7",
                    align: "center",
                },
                {
                    title: "Index序列(i5)",
                    dataIndex: "index_i5",
                    align: "center",
                },
            ],
        },
    ],
};

export const geneticInfoOrder = {
    title: "基因工程信息单",
    modules: [
        {
            moduleTitle: "合同信息",
            options: [
                {
                    label: "极速项目",
                    name: "is_topspeed",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "项目名称",
                    name: "project_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "合同编号",
                    name: "contract_code",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "子项目编号",
                    name: "project_code",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "子项目名称",
                    name: "sub_project_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "客户姓名",
                    name: "customer_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "客户电话",
                    name: "customer_phone",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "客户单位",
                    name: "customer_company",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "销售姓名",
                    name: "sale_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "销售电话",
                    name: "sale_phone",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "销售邮箱",
                    name: "sale_email",
                    tableName: "sampleOrderInfo",
                },
            ],
        },
        {
            moduleTitle: "物流信息",
            options: [
                {
                    label: "寄送地址",
                    name: "sample_centre",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "是否历史样品",
                    name: "is_his",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "快递单位",
                    name: "express_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "快递单号",
                    name: "express_code",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "运输条件",
                    name: "transport",
                    tableName: "sampleOrderInfo",
                },
            ],
        },
        {
            moduleTitle: "返样信息",
            options: [
                {
                    label: "结题后样品处理方式",
                    name: "return_type",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "返样联系人",
                    name: "return_contact",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "返样电话",
                    name: "return_phone",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "返样地址",
                    name: "return_address",
                    tableName: "sampleOrderInfo",
                },
            ],
        },
        {
            moduleTitle: "实验信息",
            options: [
                {
                    label: "项目类型",
                    name: "project_type",
                    tableName: "genOrderInfo",
                },
                {
                    label: "实验类型",
                    name: "sub_project_type",
                    tableName: "genOrderInfo",
                },
                {
                    label: "其他备注",
                    name: "remark",
                    tableName: "sampleOrderInfo",
                },
            ],
        },
        {
            moduleTitle: "样本信息",
            options: [
                {
                    label: "保存方式",
                    name: "save_type",
                    tableName: "genOrderInfo",
                },
                {
                    label: "样品类型",
                    name: "sample_type",
                    tableName: "genOrderInfo",
                },
                {
                    label: "样品特性",
                    name: "sample_character",
                    tableName: "genOrderInfo",
                },
                {
                    label: "样本能否用完",
                    name: "run_out",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "有无感染性",
                    name: "is_infect",
                    tableName: "genOrderInfo",
                },
            ],
        },
    ],
    tables: [
        {
            tableTitle: "样本列表",
            tableName: "genDetailList",
            columns: [
                {
                    title: "样品混拆类型",
                    dataIndex: "mix_type",
                    align: "center",
                    render: (data: ObjType) => data?.label || "",
                },
                {
                    title: "是否备用样品",
                    dataIndex: "is_standby",
                    align: "center",
                    render: (data: string) => {
                        const DATAMAP: ObjType = {
                            "-1": "否",
                            1: "是",
                        };
                        return DATAMAP[data];
                    },
                },
                {
                    title: "样品名称",
                    dataIndex: "name_cn",
                    align: "center",
                },
                {
                    title: "样品来源",
                    dataIndex: "sample_source",
                    align: "center",
                },
                {
                    title: "样品类型",
                    dataIndex: "sample_type",
                    align: "center",
                },
                {
                    title: "送样管数",
                    dataIndex: "tube_num",
                    align: "center",
                },
                {
                    title: "项目类型",
                    dataIndex: "project_type",
                    align: "center",
                },
                {
                    title: "其他项目类型",
                    dataIndex: "sub_project_type",
                    align: "center",
                },
                {
                    title: "物种中文名",
                    dataIndex: "name_wz",
                    align: "center",
                },
                {
                    title: "物种拉丁名",
                    dataIndex: "name_ld",
                    align: "center",
                },
                {
                    title: "目的基因",
                    dataIndex: "purpose_gene",
                    align: "center",
                },
                {
                    title: "片段长度/bp",
                    dataIndex: "fragment_size",
                    align: "center",
                },
                {
                    title: "管标名称",
                    dataIndex: "name_tube",
                    align: "center",
                },
                {
                    title: "是否参与实验",
                    dataIndex: "is_exp",
                    align: "center",
                    render: (data: string) => {
                        const DATAMAP: ObjType = {
                            "-1": "否",
                            1: "是",
                        };
                        return DATAMAP[data];
                    },
                },
                {
                    title: "备注",
                    dataIndex: "remark",
                    align: "center",
                },
            ],
        },
        {
            tableTitle: "混样/拆样策略",
            tableName: "genDetailList",
            columns: [
                {
                    title: "混拆类型",
                    dataIndex: "mix_type",
                    align: "center",
                    render: (data: ObjType) => data?.label || "",
                },
                {
                    title: "混样/拆样后样品名称",
                    dataIndex: "name_cn",
                    align: "center",
                },
                // {
                //   title: "原样品名称",
                //   dataIndex: "name_cn",
                // },
                {
                    title: "混样方式",
                    dataIndex: "mix_meth",
                    align: "center",
                    render: (data: ObjType) => data?.label || "",
                },
                {
                    title: "其他备注",
                    dataIndex: "remark",
                    align: "center",
                },
                {
                    title: "项目类型",
                    dataIndex: "project_type",
                    align: "center",
                },
                {
                    title: "其他项目类型",
                    dataIndex: "sub_project_type",
                    align: "center",
                },
                {
                    title: "原管标名称",
                    dataIndex: "name_tube",
                    align: "center",
                },
            ],
        },
    ],
};

export const proteinInfoOrder = {
    title: "蛋白信息单",
    modules: [
        {
            moduleTitle: "合同信息",
            options: [
                {
                    label: "极速项目",
                    name: "is_topspeed",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "项目名称",
                    name: "project_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "合同编号",
                    name: "contract_code",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "子项目编号",
                    name: "project_code",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "子项目名称",
                    name: "sub_project_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "客户姓名",
                    name: "customer_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "客户电话",
                    name: "customer_phone",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "客户单位",
                    name: "customer_company",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "销售姓名",
                    name: "sale_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "销售电话",
                    name: "sale_phone",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "销售邮箱",
                    name: "sale_email",
                    tableName: "sampleOrderInfo",
                },
            ],
        },
        {
            moduleTitle: "物流信息",
            options: [
                {
                    label: "寄送地址",
                    name: "sample_centre",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "是否历史样品",
                    name: "is_his",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "快递单位",
                    name: "express_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "快递单号",
                    name: "express_code",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "运输条件",
                    name: "transport",
                    tableName: "sampleOrderInfo",
                },
            ],
        },
        {
            moduleTitle: "返样信息",
            options: [
                {
                    label: "结题后样品处理方式",
                    name: "return_type",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "返样联系人",
                    name: "return_contact",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "返样电话",
                    name: "return_phone",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "返样地址",
                    name: "return_address",
                    tableName: "sampleOrderInfo",
                },
            ],
        },
        {
            moduleTitle: "实验信息",
            options: [
                {
                    label: "项目类型",
                    name: "project_type",
                    tableName: "albOrderInfo",
                },
                {
                    label: "其他备注",
                    name: "remark",
                    tableName: "sampleOrderInfo",
                },
            ],
        },
        {
            moduleTitle: "样本信息",
            options: [
                {
                    label: "保存方式",
                    name: "save_type",
                    tableName: "albOrderInfo",
                },
                {
                    label: "样品类型",
                    name: "sample_type",
                    tableName: "albOrderInfo",
                },
                {
                    label: "样品特性",
                    name: "sample_character",
                    tableName: "albOrderInfo",
                },
                {
                    label: "物种中文名",
                    name: "name_cn",
                    tableName: "albOrderInfo",
                },
                {
                    label: "物种拉丁名",
                    name: "name_ld",
                    tableName: "albOrderInfo",
                },
                {
                    label: "样本能否用完",
                    name: "run_out",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "有无感染性",
                    name: "is_infect",
                    tableName: "albOrderInfo",
                },
                {
                    label: "样品状态",
                    name: "sample_status",
                    tableName: "albOrderInfo",
                },
                {
                    label: "血液样本溶血是否实验",
                    name: "is_hemolysis",
                    tableName: "albOrderInfo",
                },
            ],
        },
    ],
    tables: [
        {
            tableTitle: "样本列表",
            tableName: "albDetailList",
            columns: [
                {
                    title: "样品混拆类型",
                    dataIndex: "mix_type",
                    align: "center",
                    render: (data: ObjType) => data?.label || "",
                },
                {
                    title: "是否备用样品",
                    dataIndex: "is_standby",
                    align: "center",
                    render: (data: string) => {
                        const DATAMAP: ObjType = {
                            "-1": "否",
                            1: "是",
                        };
                        return DATAMAP[data];
                    },
                },
                {
                    title: "样品名称",
                    dataIndex: "name_cn",
                    align: "center",
                },
                {
                    title: "样品来源",
                    dataIndex: "sample_source",
                    align: "center",
                },
                {
                    title: "样品类型",
                    dataIndex: "sample_type",
                    align: "center",
                },
                {
                    title: "送样管数",
                    dataIndex: "tube_num",
                    align: "center",
                },
                {
                    title: "项目类型",
                    dataIndex: "project_type",
                    align: "center",
                },
                {
                    title: "其他项目类型",
                    dataIndex: "sub_project_type",
                    align: "center",
                },
                {
                    title: "样品浓度",
                    dataIndex: "concentration",
                    align: "center",
                },
                {
                    title: "样品体积",
                    dataIndex: "volume",
                    align: "center",
                },
                {
                    title: "分组名称",
                    dataIndex: "group_name",
                    align: "center",
                },
                {
                    title: "管标名称",
                    dataIndex: "name_tube",
                    align: "center",
                },
                {
                    title: "是否参与实验",
                    dataIndex: "is_exp",
                    align: "center",
                    render: (data: string) => {
                        const DATAMAP: ObjType = {
                            "-1": "否",
                            1: "是",
                        };
                        return DATAMAP[data];
                    },
                },
                {
                    title: "备注",
                    dataIndex: "remark",
                    align: "center",
                },
            ],
        },
        {
            tableTitle: "混样/拆样策略",
            tableName: "albDetailList",
            columns: [
                {
                    title: "混拆类型",
                    dataIndex: "mix_type",
                    align: "center",
                    render: (data: ObjType) => data?.label || "",
                },
                {
                    title: "混样/拆样后样品名称",
                    dataIndex: "name_cn",
                    align: "center",
                },
                // {
                //   title: "原样品名称",
                //   dataIndex: "name_cn",
                // },
                {
                    title: "混样方式",
                    dataIndex: "mix_meth",
                    align: "center",
                    render: (data: ObjType) => data?.label || "",
                },
                {
                    title: "其他备注",
                    dataIndex: "remark",
                    align: "center",
                },
                {
                    title: "项目类型",
                    dataIndex: "project_type",
                    align: "center",
                },
                {
                    title: "其他项目类型",
                    dataIndex: "sub_project_type",
                    align: "center",
                },
                {
                    title: "分组名称",
                    dataIndex: "group_name",
                    align: "center",
                },
                {
                    title: "原管标名称",
                    dataIndex: "name_tube",
                    align: "center",
                },
            ],
        },
    ],
};

export const singleCellInfoOrder = {
    title: "单细胞信息单",
    modules: [
        {
            moduleTitle: "合同信息",
            options: [
                {
                    label: "极速项目",
                    name: "is_topspeed",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "项目名称",
                    name: "project_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "合同编号",
                    name: "contract_code",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "子项目编号",
                    name: "project_code",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "子项目名称",
                    name: "sub_project_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "客户姓名",
                    name: "customer_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "客户电话",
                    name: "customer_phone",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "客户单位",
                    name: "customer_company",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "销售姓名",
                    name: "sale_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "销售电话",
                    name: "sale_phone",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "销售邮箱",
                    name: "sale_email",
                    tableName: "sampleOrderInfo",
                },
            ],
        },
        {
            moduleTitle: "物流信息",
            options: [
                {
                    label: "寄送地址",
                    name: "sample_centre",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "是否历史样品",
                    name: "is_his",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "快递单位",
                    name: "express_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "快递单号",
                    name: "express_code",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "运输条件",
                    name: "transport",
                    tableName: "sampleOrderInfo",
                },
            ],
        },
        {
            moduleTitle: "返样信息",
            options: [
                {
                    label: "结题后样品处理方式",
                    name: "return_type",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "返样联系人",
                    name: "return_contact",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "返样电话",
                    name: "return_phone",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "返样地址",
                    name: "return_address",
                    tableName: "sampleOrderInfo",
                },
            ],
        },
        {
            moduleTitle: "实验信息",
            options: [
                {
                    label: "实验平台",
                    name: "lib_name",
                    tableName: "monOrderInfo",
                },
                {
                    label: "建库类型",
                    name: "project_type",
                    tableName: "monOrderInfo",
                },
                {
                    label: "制备类型",
                    name: "run_sample_type",
                    tableName: "monOrderInfo",
                },
                {
                    label: "测序策略",
                    name: "seq_name",
                    tableName: "monOrderInfo",
                },
                {
                    label: "本样品分析",
                    name: "sample_analysis",
                    tableName: "monOrderInfo",
                },
                {
                    label: "如果消化成功，是否需要上机",
                    name: "is_com",
                    tableName: "monOrderInfo",
                },

                {
                    label: "是否试测",
                    name: "is_test",
                    tableName: "monOrderInfo",
                },
                {
                    label: "数据量",
                    name: "data_volume",
                    tableName: "monOrderInfo",
                },
                {
                    label: "是否有病毒感染",
                    name: "is_infect",
                    tableName: "monOrderInfo",
                },
                {
                    label: "病毒名称",
                    name: "virus_name",
                    tableName: "monOrderInfo",
                },
                {
                    label: "其他备注",
                    name: "remark",
                    tableName: "sampleOrderInfo",
                },
            ],
        },
        {
            moduleTitle: "样本信息",
            options: [
                {
                    label: "保存方式",
                    name: "save_type",
                    tableName: "monOrderInfo",
                },
                {
                    label: "物种中文名",
                    name: "name_cn",
                    tableName: "monOrderInfo",
                },
                {
                    label: "物种拉丁名",
                    name: "name_ld",
                    tableName: "monOrderInfo",
                },
                {
                    label: "样本能否用完",
                    name: "run_out",
                    tableName: "sampleOrderInfo",
                },
            ],
        },
    ],
    tables: [
        {
            tableTitle: "样本列表",
            tableName: "monDetailList",
            columns: [
                {
                    title: "样品混拆类型",
                    dataIndex: "mix_type",
                    align: "center",
                    render: (data: ObjType) => data?.label || "",
                },
                {
                    title: "是否备用样品",
                    dataIndex: "is_standby",
                    align: "center",
                    render: (data: string) => {
                        const DATAMAP: ObjType = {
                            "-1": "否",
                            1: "是",
                        };
                        return DATAMAP[data];
                    },
                },
                {
                    title: "样品名称",
                    dataIndex: "name_cn",
                    align: "center",
                },
                {
                    title: "样品来源",
                    dataIndex: "sample_source",
                    align: "center",
                },
                {
                    title: "样品类型",
                    dataIndex: "sample_type",
                    align: "center",
                },
                {
                    title: "送样管数",
                    dataIndex: "tube_num",
                    align: "center",
                },
                {
                    title: "建库类型",
                    dataIndex: "lib_name",
                    align: "center",
                },
                {
                    title: "其他建库类型",
                    dataIndex: "lib_remark",
                    align: "center",
                },
                {
                    title: "加保护液时间",
                    dataIndex: "protect_time",
                    align: "center",
                },
                {
                    title: "目标捕获数",
                    dataIndex: "target_num",
                    align: "center",
                },
                {
                    title: "分组名称",
                    dataIndex: "group_name",
                    align: "center",
                },
                {
                    title: "管标名称",
                    dataIndex: "name_tube",
                    align: "center",
                },
                {
                    title: "是否参与实验",
                    dataIndex: "is_exp",
                    align: "center",
                    render: (data: string) => {
                        const DATAMAP: ObjType = {
                            "-1": "否",
                            1: "是",
                        };
                        return DATAMAP[data];
                    },
                },
                {
                    title: "备注",
                    dataIndex: "remark",
                    align: "center",
                },
            ],
        },
        {
            tableTitle: "混样/拆样策略",
            tableName: "monDetailList",
            columns: [
                {
                    title: "混拆类型",
                    dataIndex: "mix_type",
                    align: "center",
                    render: (data: ObjType) => data?.label || "",
                },
                {
                    title: "混样/拆样后样品名称",
                    dataIndex: "name_cn",
                    align: "center",
                },
                // {
                //   title: "原样品名称",
                //   dataIndex: "name_cn",
                // },
                {
                    title: "混样方式",
                    dataIndex: "mix_meth",
                    align: "center",
                    render: (data: ObjType) => data?.label || "",
                },
                {
                    title: "其他备注",
                    dataIndex: "remark",
                    align: "center",
                },
                {
                    title: "建库类型",
                    dataIndex: "lib_name",
                    align: "center",
                },
                {
                    title: "其他建库类型",
                    dataIndex: "lib_remark",
                    align: "center",
                },
                {
                    title: "加保护液时间",
                    dataIndex: "protect_time",
                    align: "center",
                },
                {
                    title: "目标捕获数",
                    dataIndex: "target_num",
                    align: "center",
                },
                {
                    title: "分组名称",
                    dataIndex: "group_name",
                    align: "center",
                },
                {
                    title: "原管标名称",
                    dataIndex: "name_tube",
                    align: "center",
                },
            ],
        },
    ],
};

export const analysisOnlyInfoOrder = {
    title: "仅分析信息单",
    modules: [
        {
            moduleTitle: "合同信息",
            options: [
                {
                    label: "极速项目",
                    name: "is_topspeed",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "项目名称",
                    name: "project_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "合同编号",
                    name: "contract_code",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "子项目编号",
                    name: "project_code",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "子项目名称",
                    name: "sub_project_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "客户姓名",
                    name: "customer_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "客户电话",
                    name: "customer_phone",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "客户单位",
                    name: "customer_company",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "销售姓名",
                    name: "sale_name",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "销售电话",
                    name: "sale_phone",
                    tableName: "sampleOrderInfo",
                },
                {
                    label: "销售邮箱",
                    name: "sale_email",
                    tableName: "sampleOrderInfo",
                },
            ],
        },
        {
            moduleTitle: "项目信息",
            options: [
                {
                    label: "产品线",
                    name: "product_line",
                    tableName: "anaOrderInfo",
                },
                {
                    label: "产品类型",
                    name: "product_typ",
                    tableName: "anaOrderInfo",
                },
                {
                    label: "是否上云",
                    name: "is_cloud",
                    tableName: "anaOrderInfo",
                },
                {
                    label: "云平台昵称",
                    name: "cloud_name",
                    tableName: "anaOrderInfo",
                },
                {
                    label: "是否是我司测过的数据",
                    name: "is_data",
                    tableName: "anaOrderInfo",
                },
                {
                    label: "历史开题单号",
                    name: "hisProposal_num",
                    tableName: "anaOrderInfo",
                },
                {
                    label: "外源数据链接",
                    name: "data_link",
                    tableName: "anaOrderInfo",
                },
            ],
        },
        {
            moduleTitle: "样本信息",
            options: [
                {
                    label: "物种中文名",
                    name: "specie_name",
                    tableName: "anaOrderInfo",
                },
                {
                    label: "物种拉丁名",
                    name: "specie_ld",
                    tableName: "anaOrderInfo",
                },
            ],
        },
        {
            moduleTitle: "分析信息",
            options: [
                {
                    label: "是否需要分组表",
                    name: "is_group",
                    tableName: "anaOrderInfo",
                },
                {
                    label: "分析要求",
                    name: "ana_require",
                    tableName: "anaOrderInfo",
                },
            ],
        },
    ],
    tables: [
        {
            tableTitle: "样本列表",
            tableName: "anaDetailList",
            columns: [
                {
                    title: "样品名称",
                    dataIndex: "name_cn",
                    align: "center",
                },
                {
                    title: "样品来源",
                    dataIndex: "sample_source",
                    align: "center",
                },
                {
                    title: "结题报告中的样品名称",
                    dataIndex: "rep_samName",
                    align: "center",
                },
                {
                    title: "备注",
                    dataIndex: "remark",
                    align: "center",
                },
            ],
        },
    ],
};

export const listConfig: ObjType = {
    "0": originalInfoOrder,
    "1": nucleinInfoOrder,
    "2": libraryInfoOrder,
    "3": geneticInfoOrder,
    "4": proteinInfoOrder,
    "5": metabolismInfoOrder,
    "6": singleCellInfoOrder,
    "7": analysisOnlyInfoOrder,
};
