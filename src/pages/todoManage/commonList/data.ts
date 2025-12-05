const columnsHandle: ObjType[] = [
    {
        title: '单据编码',
        dataIndex: 'business_no',
        align: 'center',
    },
    {
        title: '流程名称',
        dataIndex: 'workflow_name',
        align: 'center',
    },
    {
        title: '主题',
        dataIndex: 'subject',
        align: 'center',
    },
    {
        title: '接收时间',
        dataIndex: 'create_order_time',
        align: 'center',
    },
];

const columnsHandled: ObjType[] = [
    {
        title: '单据编码',
        dataIndex: 'business_no',
        align: 'center',
    },
    {
        title: '流程名称',
        dataIndex: 'workflow_name',
        align: 'center',
    },
    {
        title: '主题',
        dataIndex: 'subject',
        align: 'center',
    },
    {
        title: '处理结果',
        dataIndex: 'node_state',
        align: 'center',
    },
    {
        title: '处理意见',
        dataIndex: 'suggestion_feedback',
        align: 'center',
    },
    {
        title: '接收时间',
        dataIndex: 'create_order_time',
        align: 'center',
    },
    {
        title: '完成时间',
        dataIndex: 'deal_time',
        align: 'center',
    },
];

export const columnsMap: ObjType = { todoHandle: columnsHandle, todoHandled: columnsHandled };