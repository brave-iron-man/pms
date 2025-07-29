export const columns: ObjType[] = [
    {
        title: '序号',
        dataIndex: 'sort_num',
        width: 60,
        render: (text: any, record: ObjType, index: number) => index + 1,
    },
    {
        title: '发票号',
        dataIndex: 'invoice_no',
        width: 150,
        fixed: 'left',
    },
    {
        title: '开票日期',
        dataIndex: 'invoice_date',
        width: 150,
    },
    {
        title: '发票金额',
        dataIndex: 'total_amount',
        width: 120,
    },
    {
        title: '发票类型',
        dataIndex: 'type',
        width: 120,
    },
];