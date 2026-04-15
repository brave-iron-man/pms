import { Popover } from 'antd';
export const columns = (tab: string) => {
    const waitSettleColumn = [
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
            title: '开题样本数量',
            dataIndex: 'sample_num',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '开题总金额',
            dataIndex: 'total_proposal_amount',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 140,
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
            title: '项目状态',
            dataIndex: 'project_completion_status',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 150,
            render: (data: ObjType) => data?.label,
        },
        {
            title: '已开票金额',
            dataIndex: 'invoiced_amount',
            props: {
                tableName: 'm_contract',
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
            title: '子项目编号',
            dataIndex: 'sub_project_code',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '客户姓名',
            dataIndex: 'name_cn',
            props: {
                tableName: 'm_contact',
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
            dataIndex: 'sale_dept',
            width: 140,
        },
        {
            title: '产品名称',
            dataIndex: 'product_name', // name_cn
            props: {
                tableName: 'm_product',
                singleSearch: true,
            },
            width: 320,
            ellipsis: true,
            // render: (text: string) => {
            //     return <Popover content={text}>{text}</Popover>;
            // },
        },
        {
            title: '产品线',
            dataIndex: 'productline_name', // name_cn
            props: {
                tableName: 'm_productline',
                singleSearch: true,
            },
            width: 320,
            ellipsis: true,
            // render: (text: string) => {
            //     return <Popover content={text}>{text}</Popover>;
            // },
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
            ellipsis: true,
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

    const preSettleColumn = [
        {
            title: '结算单号',
            dataIndex: 'settlement_code',
            width: 120,
            props: {
                tableName: 'p_settlement',
                singleSearch: true,
            },
        },
        {
            title: '结算单状态',
            dataIndex: 'status',
            width: 150,
            props: {
                tableName: 'p_settlement',
                singleSearch: true,
            },
            render: (data: ObjType) => data?.label,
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
            title: '结算单样本数量',
            dataIndex: 'settle_num',
            props: {
                tableName: 'p_settlement',
                singleSearch: true,
            },
            width: 170,
        },
        {
            title: '结算金额',
            dataIndex: 'settle_amount',
            width: 120,
            props: {
                tableName: 'p_settlement',
                singleSearch: true,
            },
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
            title: '合同编号',
            dataIndex: 'contract_code',
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 120,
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
            title: '项目状态',
            dataIndex: 'project_completion_status',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 150,
            render: (data: ObjType) => data?.label,
        },
        {
            title: '已开票金额',
            dataIndex: 'invoiced_amount',
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 150,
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
            title: '客户姓名',
            dataIndex: 'name_cn', // name_cn
            props: {
                tableName: 'm_contact',
                singleSearch: true,
            },
            width: 170,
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
            dataIndex: 'sale_dept',
            width: 140,
        },
        {
            title: '产品名称',
            dataIndex: 'product_name', // name_cn
            props: {
                tableName: 'm_product',
                singleSearch: true,
            },
            width: 320,
            ellipsis: true,
            // render: (text: string) => {
            //     return <Popover content={text}>{text}</Popover>;
            // },
        },
        {
            title: '产品线',
            dataIndex: 'productline_name', // name_cn
            props: {
                tableName: 'm_productline',
                singleSearch: true,
            },
            width: 320,
            ellipsis: true,
            // render: (text: string) => {
            //     return <Popover content={text}>{text}</Popover>;
            // },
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
            title: '备注',
            dataIndex: 'operate_remark',
            props: {
                tableName: 'pl_operaterecord',
                singleSearch: true,
            },
            ellipsis: true,
            width: 120,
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
    ];

    const settledColumn = [
        {
            title: '结算单号',
            dataIndex: 'settlement_code',
            width: 120,
            props: {
                tableName: 'p_settlement',
                singleSearch: true,
            },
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
            title: '结算单样本数量',
            dataIndex: 'settle_num',
            width: 180,
            props: {
                tableName: 'p_settlement',
                singleSearch: true,
            },
        },
        {
            title: '结算金额',
            dataIndex: 'settle_amount',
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
            title: '合同编号',
            dataIndex: 'contract_code',
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 120,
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
            title: '子项目编号',
            dataIndex: 'sub_project_code',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '客户姓名',
            dataIndex: 'name_cn',
            props: {
                tableName: 'm_contact',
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
            dataIndex: 'sale_dept',
            width: 140,
        },
        {
            title: '产品名称',
            dataIndex: 'product_name', // name_cn
            props: {
                tableName: 'm_product',
                singleSearch: true,
            },
            ellipsis: true,
            width: 220,
        },
        {
            title: '产品线',
            dataIndex: 'productline_name', // name_cn
            props: {
                tableName: 'm_productline',
                singleSearch: true,
            },
            ellipsis: true,
            width: 320,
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
            ellipsis: true,
            width: 120,
        },
        {
            title: '操作时间',
            dataIndex: 'operate_time',
            props: {
                tableName: 'pl_operaterecord',
                showTime: true,
            },
            width: 120,
        },
    ];

    const COLUMN_MAP: ObjType = {
        '1': waitSettleColumn,
        '2': preSettleColumn,
        '3': settledColumn,
    };

    return COLUMN_MAP[tab] || waitSettleColumn;
};
