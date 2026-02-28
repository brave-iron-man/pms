import { tabsStore } from '@/stores';

export const columns: ObjType[] = [
    {
        title: '入库单号',
        dataIndex: 'storage_code',
        width: 150,
        props: {
            tableName: 'o_ordertask',
            multiSearch: true,
        },
    },
    {
        title: '终止节点',
        dataIndex: 'exception_submit_node',
        props: {
            tableName: 'pl_operaterecordextend',
            checkboxOptions: [
                {
                    label: '项目开题',
                    value: 1102,
                },
                {
                    label: '委外订单质检',
                    value: 1111,
                },
                {
                    label: '委外开题任务',
                    value: 1112,
                },
            ],
        },
        width: 120,
    },
    {
        title: '提交终止时间',
        dataIndex: 'operate_time',
        props: {
            tableName: 'proposalOperate',
            showTime: true,
        },
        width: 200,
    },
    {
        title: '合同编号',
        dataIndex: 'contract_code',
        props: {
            tableName: 'o_ordertask',
            singleSearch: true,
        },
        width: 140,
    },
    {
        title: '子项目编号',
        dataIndex: 'project_code',
        props: {
            tableName: 'o_ordertask',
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
        width: 140,
    },
    {
        title: '销售区域',
        dataIndex: 'department_name', // name_cn
        props: {
            tableName: 'm_department',
            singleSearch: true,
        },
        width: 150,
    },
    {
        title: '终止样本数量',
        dataIndex: 'proposal_finish_num',
        props: {
            tableName: 'o_ordertask',
            singleSearch: true,
        },
        width: 170,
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
        dataIndex: 'remark', // operate_remark
        props: {
            tableName: 'pl_operaterecord',
            singleSearch: true,
        },
        width: 120,
    },
    {
        title: '操作时间',
        dataIndex: 'time', // operate_time
        props: {
            tableName: 'pl_operaterecord',
            showTime: true,
        },
        width: 180,
    },
];

export const columnsed: ObjType[] = [
    {
        title: '入库单号',
        dataIndex: 'storage_code',
        width: 150,
        props: {
            tableName: 'o_ordertask',
            multiSearch: true,
        },
    },
    {
        title: '开题单号',
        dataIndex: 'proposal_codes',
        props: {
            tableName: 'o_ordertask',
            singleSearch: true,
        },
        width: 150,
        ellipsis: true,
    },
    {
        title: '终止节点',
        dataIndex: 'exception_submit_node',
        props: {
            tableName: 'pl_operaterecordextend',
            checkboxOptions: [
                {
                    label: '项目开题',
                    value: 1102,
                },
                {
                    label: '委外订单质检',
                    value: 1111,
                },
                {
                    label: '委外开题任务',
                    value: 1112,
                },
            ],
        },
        width: 120,
    },
    {
        title: '提交终止时间',
        dataIndex: 'operate_time',
        props: {
            tableName: 'proposalOperate',
            showTime: true,
        },
        width: 200,
    },
    {
        title: '终止备注',
        dataIndex: 'operate_remark',
        props: {
            tableName: 'proposalOperate',
            singleSearch: true,
        },
        width: 140,
    },
    {
        title: '合同编号',
        dataIndex: 'contract_code',
        props: {
            tableName: 'o_ordertask',
            singleSearch: true,
        },
        width: 140,
    },
    {
        title: '子项目编号',
        dataIndex: 'project_code',
        props: {
            tableName: 'o_ordertask',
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
        width: 140,
    },
    {
        title: '销售区域',
        dataIndex: 'department_name', // name_cn
        props: {
            tableName: 'm_department',
            singleSearch: true,
        },
        width: 150,
    },
    {
        title: '开题样本数量',
        dataIndex: 'proposal_finish_num',
        props: {
            tableName: 'o_ordertask',
            singleSearch: true,
        },
        width: 170,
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
        dataIndex: 'remark', // operate_remark
        props: {
            tableName: 'pl_operaterecord',
            singleSearch: true,
        },
        width: 120,
    },
    {
        title: '操作时间',
        dataIndex: 'time', // operate_time
        props: {
            tableName: 'pl_operaterecord',
            showTime: true,
        },
        width: 180,
    },
];
