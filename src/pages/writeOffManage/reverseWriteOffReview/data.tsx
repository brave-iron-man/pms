import { tabsStore, writeOffManageStore, saleWriteOffManageStore } from '@/stores';

const { addTabKeys } = tabsStore;

const pageMap: ObjType = {
    reverseWriteOffReview: {
        detail: 'reverseWriteOffReviewDetail',
        setData: writeOffManageStore.setReverseWriteOffReviewDetail,
    },
    saleReverseWriteOffReview: {
        detail: 'saleReverseWriteOffReviewDetail',
        setData: saleWriteOffManageStore.setSaleReverseWriteOffReviewDetail,
    },
};

export const columns = (tab: string, page: string): any => {
    const reviewColumn = [
        {
            title: '申请单号',
            dataIndex: 'application_code',
            width: 120,
            props: {
                tableName: 'p_cancelverification',
                singleSearch: true,
            },
            render: (text: string, record: ObjType) => {
                return (
                    <a
                        onClick={(e) => {
                            e.preventDefault();
                            pageMap[page].setData({
                                ids: [record.id],
                                workflow_node: 1700,
                            });
                            setTimeout(() => {
                                addTabKeys(pageMap[page].detail);
                            });
                        }}
                    >
                        {text}
                    </a>
                );
            },
        },
        {
            title: '审核状态',
            dataIndex: 'status',
            width: 150,
            props: {
                tableName: 'p_cancelverification',
                checkboxOptions: [
                    {
                        label: '待提交',
                        value: -1,
                    },
                    {
                        label: '审批中',
                        value: 0,
                    },
                    {
                        label: '审批通过',
                        value: 1,
                    },
                    {
                        label: '审批驳回',
                        value: 2,
                    },
                ],
            },
            render: (data: ObjType) => data?.label,
        },
        {
            title: '所属销售',
            dataIndex: 'sale_name',
            width: 150,
            props: {
                tableName: 'p_cancelverification',
                singleSearch: true,
            },
        },
        {
            title: '反核销合同编号',
            dataIndex: 'cancel_contract_code',
            props: {
                tableName: 'p_cancelverification',
                multiSearch: true,
            },
            width: 170,
        },
        {
            title: '反核销客户单位',
            dataIndex: 'cancel_customer_name',
            props: {
                tableName: 'p_cancelverification',
                singleSearch: true,
            },
            width: 170,
        },
        {
            title: '反核销客户姓名',
            dataIndex: 'cancel_contact_name',
            props: {
                tableName: 'p_cancelverification',
                singleSearch: true,
            },
            width: 170,
        },
        {
            title: '反核销发票号',
            dataIndex: 'cancel_invoice_no',
            props: {
                tableName: 'p_cancelverification',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '反核销金额',
            dataIndex: 'cancel_amount',
            props: {
                tableName: 'p_cancelverification',
                rangeSearch: true,
            },
            width: 150,
        },
        {
            title: '是否再次核销',
            dataIndex: 'is_redo',
            props: {
                tableName: 'p_cancelverification',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '再核销合同编号',
            dataIndex: 'redo_contract_code',
            props: {
                tableName: 'p_cancelverification',
                multiSearch: true,
            },
            width: 170,
        },
        {
            title: '再核销客户单位',
            dataIndex: 'redo_customer_name',
            props: {
                tableName: 'p_cancelverification',
                singleSearch: true,
            },
            width: 170,
        },
        {
            title: '再核销客户姓名',
            dataIndex: 'redo_contact_name',
            props: {
                tableName: 'p_cancelverification',
                singleSearch: true,
            },
            width: 170,
        },
        {
            title: '再核销发票号',
            dataIndex: 'redo_invoice_no',
            props: {
                tableName: 'p_cancelverification',
                singleSearch: true,
            },
            width: 160,
        },
        {
            title: '再核销金额',
            dataIndex: 'redo_amount',
            props: {
                tableName: 'p_cancelverification',
                rangeSearch: true,
            },
            width: 150,
        },
        {
            title: '申请原因',
            dataIndex: 'reason',
            props: {
                tableName: 'p_cancelverification',
                singleSearch: true,
            },
            width: 150,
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
            dataIndex: 'remark',
            props: {
                tableName: 'p_cancelverification',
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

    const waitReviewColumn = reviewColumn.filter((item) => item.dataIndex !== 'process_state');

    const COLUMN_MAP: Record<string, any> = {
        '1': waitReviewColumn,
        '2': reviewColumn,
    };

    if (COLUMN_MAP[tab]) {
        return COLUMN_MAP[tab];
    }

    return waitReviewColumn;
};
