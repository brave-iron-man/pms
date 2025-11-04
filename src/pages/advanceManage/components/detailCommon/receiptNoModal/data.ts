export const columns: ObjType[] = [
    {
        title: '序号',
        dataIndex: 'sort_num',
        width: 60,
        fixed: 'left',
        render: (text: any, record: ObjType, index: number) => index + 1,
    },
    {
        title: '收款单号',
        dataIndex: 'receipt_no',
        width: 150,
        fixed: 'left',
    },
    {
        // TODO：待定
        title: '认款单号',
        dataIndex: 'pay_no',
        width: 150,
    },
    {
        title: '收款金额',
        dataIndex: 'receipt_amount',
        width: 120,
    },
    {
        title: '未核销金额',
        dataIndex: 'un_verification_amount',
        width: 120,
    },
    {
        title: '付款日期',
        dataIndex: 'payment_date',
        width: 180,
    },
    {
        title: '收款单位',
        dataIndex: 'part_b_company',
        width: 180,
    },
    {
        title: '付款单位',
        dataIndex: 'customer_name',
        width: 180,
    },
    {
        title: '收款单备注',
        dataIndex: 'remark',
        width: 180,
    },
];