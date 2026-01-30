export const columns = (tab: '1' | '2') => {
    const waitReleaseColumn = [
        {
            title: '数据状态',
            dataIndex: 'status',
            props: {
                tableName: 'p_release',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '交付内容',
            dataIndex: 'content',
            props: {
                tableName: 'p_release',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '分析结果交付方式',
            dataIndex: 'result_type',
            props: {
                tableName: 'p_release',
                singleSearch: true,
            },
            width: 180,
        },
        {
            title: '原始数据交付方式',
            dataIndex: 'data_type',
            props: {
                tableName: 'p_release',
                singleSearch: true,
            },
            width: 180,
        },
        {
            title: '是否上云',
            dataIndex: 'is_cloud',
            props: {
                tableName: 'o_proposalanalysis',
                singleSearch: true,
            },
            width: 120,
            render: (text: string) => {
                const TEXT_MAP: ObjType = {
                    '1': '是',
                    '-1': '否',
                };
                return TEXT_MAP[text];
            },
        },
        {
            title: '交付结果路径',
            // dataIndex: "insert_username",
            // props: {
            //   tableName: "p_settlementchangetask",
            //   singleSearch: true,
            // },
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
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '销售区域',
            // dataIndex: "insert_time",
            // props: {
            //   tableName: "p_settlementchangetask",
            //   singleSearch: true,
            // },
            width: 120,
        },
        {
            title: '开题单号',
            dataIndex: 'task_code',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 120,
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
                multiSearch: true,
            },
            width: 120,
        },
        {
            title: '数据大小',
            // dataIndex: "insert_time",
            // props: {
            //   tableName: "p_settlementchangetask",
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
            // dataIndex: "insert_time",
            // props: {
            //   tableName: "p_settlementchangetask",
            //   singleSearch: true,
            // },
            width: 120,
        },
        {
            title: '结题应收',
            // dataIndex: "insert_time",
            // props: {
            //   tableName: "p_settlementchangetask",
            //   singleSearch: true,
            // },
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
            dataIndex: 'insert_time',
            props: {
                tableName: 'p_settlementchangetask',
                showTime: true,
            },
            width: 120,
        },
        {
            title: '结算时间',
            // dataIndex: "insert_time",
            // props: {
            //   tableName: "p_settlementchangetask",
            //   showTime: true,
            // },
            width: 120,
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

    const releasedColumn = [
        {
            title: '交付内容',
            dataIndex: 'content',
            props: {
                tableName: 'p_release',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '分析结果交付方式',
            dataIndex: 'result_type',
            props: {
                tableName: 'p_release',
                singleSearch: true,
            },
            width: 180,
        },
        {
            title: '原始数据交付方式',
            dataIndex: 'data_type',
            props: {
                tableName: 'p_release',
                singleSearch: true,
            },
            width: 180,
        },
        {
            title: '是否上云',
            dataIndex: 'is_cloud',
            props: {
                tableName: 'o_proposalanalysis',
                singleSearch: true,
            },
            width: 120,
            render: (text: string) => {
                const TEXT_MAP: ObjType = {
                    '1': '是',
                    '-1': '否',
                };
                return TEXT_MAP[text];
            },
        },
        {
            title: '交付结果路径',
            // dataIndex: "business_name",
            // props: {
            //   tableName: "p_settlementchangetask",
            //   singleSearch: true,
            // },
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
            title: '销售名字',
            dataIndex: 'sale_man',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '销售区域',
            // dataIndex: "insert_time",
            // props: {
            //   tableName: "p_settlementchangetask",
            //   singleSearch: true,
            // },
            width: 120,
        },
        {
            title: '开题单号',
            dataIndex: 'task_code',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '完结时间',
            // dataIndex: "insert_time",
            // props: {
            //   tableName: "p_settlementchangetask",
            //   showTime: true,
            // },
            width: 120,
        },
        {
            title: '入库单号',
            dataIndex: 'storage_codes',
            props: {
                tableName: 'o_proposaltask',
                multiSearch: true,
            },
            width: 120,
        },
        {
            title: '数据大小',
            // dataIndex: "insert_time",
            // props: {
            //   tableName: "p_settlementchangetask",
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
            // dataIndex: "insert_time",
            // props: {
            //   tableName: "p_settlementchangetask",
            //   singleSearch: true,
            // },
            width: 120,
        },
        {
            title: '结题应收',
            // dataIndex: "insert_time",
            // props: {
            //   tableName: "p_settlementchangetask",
            //   singleSearch: true,
            // },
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
            // dataIndex: "insert_time",
            // props: {
            //   tableName: "p_settlementchangetask",
            //   showTime: true,
            // },
            width: 120,
        },
        {
            title: '结算时间',
            // dataIndex: "insert_time",
            // props: {
            //   tableName: "p_settlementchangetask",
            //   showTime: true,
            // },
            width: 120,
        },
        {
            title: '释放方式',
            // dataIndex: "insert_time",
            // props: {
            //   tableName: "p_settlementchangetask",
            //   singleSearch: true,
            // },
            width: 120,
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

    const COLUMN_MAP: ObjType = {
        '1': waitReleaseColumn,
        '2': releasedColumn,
    };

    return COLUMN_MAP[tab] || waitReleaseColumn;
};
