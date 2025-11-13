export const columns: ObjType[] = [
    {
        title: '序号',
        dataIndex: 'sort_num',
        width: 60,
        fixed: 'left',
        align: 'center',
        render: (text: any, record: ObjType, index: number) => index + 1,
    },
    {
        title: '发票号',
        dataIndex: 'invoice_no',
        width: 200,
        fixed: 'left',
        align: 'center',
    },
    {
        title: '开票日期',
        dataIndex: 'invoice_date',
        width: 180,
        align: 'center',
    },
    {
        title: '发票金额',
        dataIndex: 'total_amount',
        width: 150,
        align: 'center',
    },
    {
        title: '发票类型',
        dataIndex: 'type',
        width: 150,
        align: 'center',
    },
];