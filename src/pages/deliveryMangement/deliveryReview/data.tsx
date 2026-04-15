export const columns = (tab: string) => {
    const settleProjectColumn = [
        {
            title: '交付类型',
            dataIndex: 'delivery_type',
            width: 120,
        },
        {
            title: '是否可以交付',
            dataIndex: 'deliverable',
            width: 150,
        },
        {
            title: '交付状态',
            dataIndex: 'status',
            width: 120,
            props: {
                tableName: 'p_delivery',
                singleSearch: true,
            },
        },
        {
            title: '交付方式',
            dataIndex: 'type',
            width: 120,
            props: {
                tableName: 'p_delivery',
                singleSearch: true,
            },
        },
        {
            title: '交付内容',
            dataIndex: 'content',
            props: {
                tableName: 'p_delivery',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '合同编号',
            dataIndex: 'contract_num',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '客户姓名',
            dataIndex: 'customer_name',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '销售姓名',
            dataIndex: 'sale_man',
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '销售区域',
            dataIndex: 'sale_area',
            width: 120,
        },
        {
            title: '开题单号',
            dataIndex: 'task_code',
            props: {
                tableName: 'o_proposaltask',
                batchSearch: true,
            },
            width: 120,
        },
        {
            title: '分析类型',
            dataIndex: 'analysis_type',
            props: {
                tableName: 'o_proposalanalysis',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '是否上云',
            dataIndex: 'is_cloud',
            props: {
                tableName: 'o_proposalanalysis',
                singleSearch: true,
            },
            width: 120,
            render: (num: string) => {
                const DATA_MAP: ObjType = {
                    '1': '是',
                    '-1': '否',
                };
                return DATA_MAP[num];
            },
        },
        {
            title: '结算单号',
            dataIndex: 'settlement_code',
            props: {
                tableName: 'p_settlement',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '入库单号',
            dataIndex: 'storage_codes',
            props: {
                tableName: 'o_proposaltask',
                batchSearch: true,
            },
            width: 120,
        },
        {
            title: '数据大小',
            // dataIndex: "operate_time",
            // props: {
            //   tableName: "pl_operaterecord",
            //   singleSearch: true,
            // },
            width: 120,
        },
        {
            title: '产品线',
            dataIndex: 'name_cn',
            props: {
                tableName: 'm_productline',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '结题时间',
            dataIndex: 'completion_time',
            props: {
                tableName: 'o_proposaltask',
                showTime: true,
            },
            width: 150,
        },
        {
            title: '结算时间',
            dataIndex: 'insert_time',
            props: {
                tableName: 'p_delivery',
                showTime: true,
            },
            width: 180,
        },
        {
            title: '结题金额',
            dataIndex: 'proposal_amount',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '结题应收',
            dataIndex: 'rec_amt',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '分析结果释放信用金额',
            dataIndex: 'analysis_credit_amount',
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 210,
        },
        {
            title: '原始数据释放信用金额',
            dataIndex: 'data_free_credit_amount',
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 210,
        },
        {
            title: '操作人',
            dataIndex: 'operate_user_name',
            props: {
                tableName: 'pl_operaterecord',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '操作时间',
            dataIndex: 'operate_time',
            props: {
                tableName: 'pl_operaterecord',
                showTime: true,
            },
            width: 180,
        },
    ];

    const deliverColumn = [
        {
            title: '交付类型',
            dataIndex: 'delivery_type',
            width: 120,
        },
        {
            title: '是否可以交付',
            dataIndex: 'deliverable',
            width: 150,
        },
        {
            title: '合同编号',
            dataIndex: 'contract_num',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '客户姓名',
            dataIndex: 'customer_name',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '销售姓名',
            dataIndex: 'sale_man',
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '销售区域',
            dataIndex: 'sale_area',
            width: 120,
        },
        {
            title: '开题单号',
            dataIndex: 'task_code',
            props: {
                tableName: 'o_proposaltask',
                batchSearch: true,
            },
            width: 120,
        },
        {
            title: '分析类型',
            dataIndex: 'analysis_type',
            props: {
                tableName: 'o_proposalanalysis',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '是否上云',
            dataIndex: 'is_cloud',
            props: {
                tableName: 'o_proposalanalysis',
                singleSearch: true,
            },
            width: 120,
            render: (num: string) => {
                const DATA_MAP: ObjType = {
                    '1': '是',
                    '-1': '否',
                };
                return DATA_MAP[num];
            },
        },
        {
            title: '结算单号',
            dataIndex: 'settlement_code',
            props: {
                tableName: 'p_settlement',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '入库单号',
            dataIndex: 'storage_codes',
            props: {
                tableName: 'o_proposaltask',
                batchSearch: true,
            },
            width: 120,
        },
        {
            title: '数据大小',
            // dataIndex: "operate_time",
            // props: {
            //   tableName: "pl_operaterecord",
            //   singleSearch: true,
            // },
            width: 120,
        },
        {
            title: '产品线',
            dataIndex: 'name_cn',
            props: {
                tableName: 'm_productline',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '结题金额',
            dataIndex: 'proposal_amount',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '结题应收',
            dataIndex: 'rec_amt',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '分析结果释放信用金额',
            dataIndex: 'analysis_credit_amount',
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 210,
        },
        {
            title: '原始数据释放信用金额',
            dataIndex: 'data_free_credit_amount',
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 210,
        },
        {
            title: '结题时间',
            dataIndex: 'completion_time',
            props: {
                tableName: 'o_proposaltask',
                showTime: true,
            },
            width: 180,
        },
        {
            title: '结算时间',
            dataIndex: 'insert_time',
            props: {
                tableName: 'p_delivery',
                showTime: true,
            },
            width: 180,
        },

        {
            title: '操作人',
            dataIndex: 'operate_user_name',
            props: {
                tableName: 'pl_operaterecord',
                singleSearch: true,
            },
            width: 120,
        },
    ];

    const COLUMN_MAP: ObjType = {
        '1': settleProjectColumn,
        '2': deliverColumn,
    };

    return COLUMN_MAP[tab] || settleProjectColumn;
};
