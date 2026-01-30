import { tabsStore } from '@/stores';

export const columns = (tab: '1' | '2' | '3') => {
    const waitCopyColumn = [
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

    const copyingColumn = [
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
            title: '交付结果路径',
            // dataIndex: "business_name",
            // props: {
            //   tableName: "p_settlementchangetask",
            //   singleSearch: true,
            // },
            width: 150,
        },
        {
            title: '硬盘编号',
            dataIndex: 'disk_code',
            props: {
                tableName: 'p_oasend',
                singleSearch: true,
            },
            width: 220,
        },
        {
            title: '硬盘类型',
            dataIndex: 'disk_type',
            props: {
                tableName: 'p_oasend',
                singleSearch: true,
            },
            width: 220,
        },
        {
            title: '派森诺硬盘编号',
            dataIndex: 'disk_psn_code',
            props: {
                tableName: 'p_oasend',
                singleSearch: true,
            },
            width: 180,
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
            title: '结算单号',
            // dataIndex: "insert_time",
            // props: {
            //   tableName: "p_settlementchangetask",
            //   singleSearch: true,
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
            title: '结题时间',
            // dataIndex: "insert_time",
            // props: {
            //   tableName: "p_settlementchangetask",
            //   singleSearch: true,
            // },
            width: 120,
        },
        {
            title: '结算时间',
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

    const copyedColumn = [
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
            title: '交付结果路径',
            // dataIndex: "business_name",
            // props: {
            //   tableName: "p_settlementchangetask",
            //   singleSearch: true,
            // },
            width: 150,
        },
        {
            title: '硬盘编号',
            dataIndex: 'disk_code',
            props: {
                tableName: 'p_oasend',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '硬盘类型',
            dataIndex: 'disk_type',
            props: {
                tableName: 'p_oasend',
                singleSearch: true,
            },
            width: 160,
        },
        {
            title: '派森诺硬盘编号',
            dataIndex: 'disk_psn_code',
            props: {
                tableName: 'p_oasend',
                singleSearch: true,
            },
            width: 180,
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
            title: '结算单号',
            // dataIndex: "insert_time",
            // props: {
            //   tableName: "p_settlementchangetask",
            //   singleSearch: true,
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
            title: '结题时间',
            // dataIndex: "insert_time",
            // props: {
            //   tableName: "p_settlementchangetask",
            //   singleSearch: true,
            // },
            width: 120,
        },
        {
            title: '结算时间',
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
        {
            title: '寄送单号',
            // dataIndex: "operate_time",
            // props: {
            //   tableName: "pl_operaterecord",
            //   singleSearch: true,
            // },
            width: 120,
        },
    ];

    const COLUMN_MAP: ObjType = {
        '1': waitCopyColumn,
        '2': copyingColumn,
        '3': copyedColumn,
    };

    return COLUMN_MAP[tab] || waitCopyColumn;
};
