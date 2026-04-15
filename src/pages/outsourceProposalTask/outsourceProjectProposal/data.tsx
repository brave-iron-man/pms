export const columns = (tab: string): any => {
    const waitProposalColumn = [
        {
            title: '标签',
            dataIndex: 'tag_content',
            width: 140,
            fixed: 'left',
            ellipsis: true,
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
        },
        {
            title: '入库单号',
            dataIndex: 'storage_code',
            width: 120,
            props: {
                tableName: 'l_sampleorder',
                batchSearch: true,
            },
        },
        {
            title: '合同编号',
            dataIndex: 'contract_code',
            width: 120,
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
        },
        {
            title: '合同名称',
            dataIndex: 'name_cn',
            width: 450,
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
        },
        {
            title: '子项目编号',
            dataIndex: 'project_code',
            props: {
                tableName: 'l_sampleorder',
                singleSearch: true,
            },
            width: 140,
        },
        {
            title: '客户姓名',
            dataIndex: 'customer_name',
            props: {
                tableName: 'l_sampleorder',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '销售姓名',
            dataIndex: 'sale_name',
            width: 120,
            props: {
                tableName: 'l_sampleorder',
                singleSearch: true,
            },
        },
        {
            title: '接收人',
            dataIndex: 'receive_username',
            width: 120,
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
        },
        {
            title: '销售区域',
            dataIndex: 'sale_dept',
            // props: {
            //   tableName: "m_contact",
            //   singleSearch: true,
            // },
            width: 120,
            // render: () => '待定',
        },
        {
            title: '入库样本数量',
            dataIndex: 'total_num',
            props: {
                tableName: 'l_sampleorder',
                singleSearch: true,
            },
            width: 160,
        },
        {
            title: '质检结果',
            dataIndex: 'result',
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '质检完成时间',
            dataIndex: 'detection_time',
            props: {
                tableName: 'o_ordertask',
                showTime: true,
            },
            width: 180,
        },
        {
            title: '是否VIP客户',
            // dataIndex: "redo_customer_name", // name_cn
            // props: {
            //   tableName: "m_customer2",
            //   singleSearch: true,
            // },
            width: 130,
        },
        {
            title: '是否极速项目',
            dataIndex: 'is_topspeed',
            props: {
                tableName: 'l_sampleorder',
                singleSearch: true,
            },
            width: 150,
            render: (num: number) => {
                const NAME_MAP: ObjType = {
                    '1': '是',
                    '-1': '否',
                };
                return NAME_MAP[num];
            },
        },
        {
            title: '产品名称',
            dataIndex: 'product_name', // name_cn
            props: {
                tableName: 'm_product',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '产品线',
            dataIndex: 'productline_name', // name_cn
            props: {
                tableName: 'm_productline',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '订单类型',
            dataIndex: 'order_type',
            props: {
                tableName: 'l_sampleorder',
                singleSearch: true,
            },
            width: 120,
            render: (data: ObjType) => data?.label,
        },
        {
            title: '外包单位',
            dataIndex: 'outsource_unit', // name_cn
            props: {
                tableName: 'm_outsource',
                singleSearch: true,
            },
            width: 220,
        },
        {
            title: '操作人员',
            dataIndex: 'operate_user_name',
            props: {
                tableName: 'pl_operaterecord',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '备注',
            dataIndex: 'operate_remark',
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

    const proposaledColumn = [
        {
            title: '标签',
            dataIndex: 'tag_content',
            width: 140,
            fixed: 'left',
            ellipsis: true,
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
        },
        {
            title: '入库单号',
            dataIndex: 'storage_code',
            width: 120,
            props: {
                tableName: 'l_sampleorder',
                batchSearch: true,
            },
        },
        {
            title: '开题单号',
            dataIndex: 'proposal_codes',
            width: 140,
            ellipsis: true,
            props: {
                tableName: 'o_ordertask',
                batchSearch: true,
            },
            render: (text: string) => text,
        },
        {
            title: '合同编号',
            dataIndex: 'contract_code',
            width: 120,
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
        },
        {
            title: '合同名称',
            dataIndex: 'name_cn',
            width: 140,
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
        },
        {
            title: '子项目编号',
            dataIndex: 'project_code',
            props: {
                tableName: 'l_sampleorder',
                singleSearch: true,
            },
            width: 140,
        },
        {
            title: '客户姓名',
            dataIndex: 'customer_name',
            props: {
                tableName: 'l_sampleorder',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '销售姓名',
            dataIndex: 'sale_name',
            width: 120,
            props: {
                tableName: 'l_sampleorder',
                singleSearch: true,
            },
        },
        {
            title: '销售区域',
            dataIndex: 'sale_dept',
            // props: {
            //   tableName: "m_contact",
            //   singleSearch: true,
            // },
            width: 120,
        },
        {
            title: '入库样本数量',
            dataIndex: 'total_num',
            props: {
                tableName: 'l_sampleorder',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '未启动样本数量',
            dataIndex: 'un_proposal_num',
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
            width: 170,
        },
        {
            title: '质检结果',
            dataIndex: 'result',
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '质检完成时间',
            dataIndex: 'detection_time',
            props: {
                tableName: 'o_ordertask',
                showTime: true,
            },
            width: 180,
        },
        {
            title: '是否VIP客户',
            // dataIndex: "redo_customer_name", // name_cn
            // props: {
            //   tableName: "m_customer2",
            //   singleSearch: true,
            // },
            width: 130,
        },
        {
            title: '是否极速项目',
            dataIndex: 'is_topspeed',
            props: {
                tableName: 'l_sampleorder',
                singleSearch: true,
            },
            width: 160,
            render: (num: number) => {
                const NAME_MAP: ObjType = {
                    '1': '是',
                    '-1': '否',
                };
                return NAME_MAP[num];
            },
        },
        {
            title: '产品名称',
            dataIndex: 'product_name', // name_cn
            props: {
                tableName: 'm_product',
                singleSearch: true,
            },
            width: 170,
        },
        {
            title: '产品线',
            dataIndex: 'productline_name', // name_cn
            props: {
                tableName: 'm_productline',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '订单类型',
            dataIndex: 'order_type',
            props: {
                tableName: 'l_sampleorder',
                singleSearch: true,
            },
            width: 120,
            render: (data: ObjType) => data?.label,
        },
        {
            title: '外包单位',
            dataIndex: 'outsource_unit',
            props: {
                tableName: 'm_outsource',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '操作人员',
            dataIndex: 'operate_user_name',
            props: {
                tableName: 'pl_operaterecord',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '备注',
            dataIndex: 'operate_remark',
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

    const preProposalColumn = [
        {
            title: '异常类型',
            dataIndex: 'exception_type',
            width: 120,
            fixed: 'left',
            props: {
                tableName: 'p_proposaltodo',
                batchSearch: true,
            },
        },
        {
            title: '合同编号',
            dataIndex: 'contract_num',
            width: 350,
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
        },
        {
            title: '子项目编号',
            dataIndex: 'sub_project_code',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '入库单号',
            dataIndex: 'storage_codes',
            props: {
                tableName: 'o_proposaltask',
                batchSearch: true,
            },
            width: 150,
        },
        {
            title: '开题单号',
            dataIndex: 'task_code',
            props: {
                tableName: 'o_proposaltask',
                batchSearch: true,
            },
            width: 150,
        },
        {
            title: '合同名称',
            dataIndex: 'name_cn',
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '客户名称',
            dataIndex: 'customer_name',
            props: {
                alias: 'name_cn',
                tableName: 'm_contact',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '销售姓名',
            dataIndex: 'sale_man',
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '开题样本数量',
            dataIndex: 'sample_num',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '任务单级别',
            dataIndex: 'task_level',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '项目状态',
            dataIndex: 'project_status',
            width: 150,
        },
        {
            title: '产品名称',
            dataIndex: 'product_name',
            props: {
                tableName: 'm_product',
                alias: 'name_cn',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '合同签署方式',
            dataIndex: 'sign_type',
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '返还状态',
            dataIndex: 'return_status',
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '合同金额',
            dataIndex: 'total_amount',
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '总收款金额',
            dataIndex: 'total_collected_amount',
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '子项目金额',
            dataIndex: 'project_price',
            props: {
                tableName: 'm_project',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '开题金额',
            dataIndex: 'proposal_amount',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '开题信用金额',
            dataIndex: 'credit_amount',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '操作时间',
            dataIndex: 'operate_time',
            props: {
                tableName: 'pl_operaterecord',
                showTime: true,
            },
            width: 150,
        },
        {
            title: '操作人员',
            dataIndex: 'operate_user_name',
            props: {
                tableName: 'pl_operaterecord',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '处理时间',
            dataIndex: 'deal_time',
            props: {
                tableName: 'p_proposaltodo',
                showTime: true,
            },
            width: 150,
        },
    ];

    const COLUMN_MAP: Record<string, any> = {
        '1': waitProposalColumn,
        '2': proposaledColumn,
        '5': preProposalColumn,
    };

    if (COLUMN_MAP[tab]) {
        return COLUMN_MAP[tab];
    }

    return waitProposalColumn;
};
