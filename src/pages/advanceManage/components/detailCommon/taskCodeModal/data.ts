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
        title: '开题单号',
        dataIndex: 'task_code',
        width: 150,
        fixed: 'left',
        align: 'center',
    },
    {
        title: '开题金额',
        dataIndex: 'proposal_amount',
        width: 150,
        align: 'center',
    },
    {
        title: '合同编号',
        dataIndex: 'contract_num',
        width: 150,
        align: 'center',
    },
    {
        title: '子项目编号',
        dataIndex: 'sub_project_code',
        width: 180,
        align: 'center',
    },
    {
        title: '客户单位',
        dataIndex: 'customer',
        width: 350,
        align: 'center',
    },
    {
        title: '客户姓名',
        dataIndex: 'contact',
        width: 120,
        align: 'center',
    },
    {
        title: '销售姓名',
        dataIndex: 'sale_man',
        width: 120,
        align: 'center',
    },
    {
        title: '备注',
        dataIndex: 'remark',
        width: 180,
        align: 'center',
    },
];