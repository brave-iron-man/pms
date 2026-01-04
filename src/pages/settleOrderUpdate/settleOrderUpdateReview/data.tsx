import { tabsStore } from '@/stores';

export const columns = [
    {
        title: '申请单号',
        dataIndex: 'task_code',
        props: {
            tableName: 'p_settlementchangetask',
            singleSearch: true,
        },
        fixed: 'left',
        width: 120,
    },
    {
        title: '审核状态',
        dataIndex: 'status',
        props: {
            tableName: 'p_settlementchangetask',
            singleSearch: true,
        },
        width: 150,
        render: (data: ObjType) => data?.label,
    },
    {
        title: '结算变更类型',
        dataIndex: 'change_type',
        props: {
            tableName: 'p_settlementchangetask',
            singleSearch: true,
        },
        width: 150,
        render: (data: ObjType) => data?.label,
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
        title: '运营人员',
        dataIndex: 'business_name',
        props: {
            tableName: 'p_settlementchangetask',
            singleSearch: true,
        },
        width: 120,
    },
    {
        title: '申请人员',
        dataIndex: 'insert_username',
        props: {
            tableName: 'p_settlementchangetask',
            singleSearch: true,
        },
        width: 120,
    },
    {
        title: '备注',
        dataIndex: 'remark',
        props: {
            tableName: 'p_settlementchangetask',
            singleSearch: true,
        },
        width: 120,
    },
    {
        title: '申请时间',
        dataIndex: 'insert_time',
        props: {
            tableName: 'p_settlementchangetask',
            singleSearch: true,
        },
        width: 120,
    },
];
