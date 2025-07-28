export const columns: ObjType[] = [
    {
        title: '序号',
        dataIndex: 'sort_num',
        fixed: 'left',
        width: 60,
        render: (text: any, record: ObjType, index: number) => index + 1,
    },
    {
        title: '合同编号',
        dataIndex: 'contract_code',
        width: 150,
        fixed: 'left',
    },
    {
        // TODO：待定
        title: '合同生效日期',
        dataIndex: 'effective_date',
        width: 150,
    },
    {
        title: '合同名称',
        dataIndex: 'contract_name',
        width: 180,
    },
    {
        title: '客户单位',
        dataIndex: 'customer_name',
        width: 180,
    },
    {
        title: '客户姓名',
        dataIndex: 'contact',
        width: 120,
    },
    {
        title: '课题组',
        dataIndex: 'group_name',
        width: 300,
    },
];