import { tabsStore, writeOffManageStore } from '@/stores';

export const columns = [
    {
        title: '开题单号',
        dataIndex: 'task_code',
        width: 120,
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
    },
    {
        title: '委外单号',
        dataIndex: 'out_code',
        width: 150,
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
    },
    {
        title: '入库单号',
        dataIndex: 'storage_codes',
        props: {
            tableName: 'o_proposaltask',
            multiSearch: true,
        },
        width: 170,
    },
    {
        title: '合同编号',
        dataIndex: 'contract_num',
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
        width: 170,
    },
    {
        title: '子项目编号',
        dataIndex: 'sub_project_code',
        width: 160,
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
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
        width: 150,
    },
    {
        title: '销售区域',
        width: 120,
    },
    {
        title: '开题样本数量',
        dataIndex: 'sample_num',
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
        width: 120,
    },
    {
        title: '产品名称',
        dataIndex: 'name_cn',
        props: {
            tableName: 'm_project',
            singleSearch: true,
        },
        width: 120,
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
        title: '外包单位',
        dataIndex: 'outsource_unit', // name_cn
        props: {
            tableName: 'm_outsource',
            singleSearch: true,
        },
        width: 170,
    },
    {
        title: '委外数据返回时间',
        dataIndex: 'proposal_time',
        props: {
            tableName: 'o_proposaltask',
            showTime: true,
        },
        width: 160,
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
