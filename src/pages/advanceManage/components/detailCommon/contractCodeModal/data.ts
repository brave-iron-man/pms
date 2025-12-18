export const columns: ObjType[] = [
    {
        title: '序号',
        dataIndex: 'sort_num',
        fixed: 'left',
        width: 60,
        align: 'center',
        render: (text: any, record: ObjType, index: number) => index + 1,
    },
    {
        title: '合同编号',
        dataIndex: 'contract_code',
        width: 150,
        fixed: 'left',
        align: 'center',
    },
    {
        title: '合同生效日期',
        dataIndex: 'effective_date',
        width: 180,
        align: 'center',
    },
    {
        title: '合同名称',
        dataIndex: 'contract_name',
        width: 450,
        align: 'center',
    },
    {
        title: '客户单位',
        dataIndex: 'customer_name',
        width: 400,
        align: 'center',
    },
    // TODO：客户姓名和课题组无值-等少杰同步合同编号
    {
        title: '客户姓名',
        dataIndex: 'contact',
        width: 120,
        align: 'center',
    },
    {
        title: '课题组',
        dataIndex: 'group_name',
        width: 200,
        align: 'center',
    },
];