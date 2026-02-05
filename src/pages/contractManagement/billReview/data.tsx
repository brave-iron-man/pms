import { tabsStore, contractManageStore } from '@/stores';

const { addTabKeys } = tabsStore;
const { setBillReviewDetail } = contractManageStore;

export const columns = (tab: string, list?: () => void): any => {
    const reviewedColumn = [
        {
            title: '对账单编号',
            dataIndex: 'statement_code',
            width: 150,
            props: {
                tableName: 'p_statement',
                singleSearch: true,
            },
            render: (text: string, record: ObjType) => {
                return (
                    <a
                        onClick={(e) => {
                            e.preventDefault();
                            setBillReviewDetail({
                                ids: [record.id],
                                type: tab === '1' ? 'edit' : 'view',
                                workflow_node: 500,
                                list,
                            });
                            setTimeout(() => {
                                addTabKeys('billReviewDetail');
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
            dataIndex: 'approval_state',
            width: 120,
            render: (data: ObjType) => data?.label,
            props: {
                tableName: 'p_statement',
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
        },
        {
            title: '生成日期',
            dataIndex: 'build_date',
            width: 130,
            props: {
                tableName: 'p_statement',
                showTime: true,
            },
        },
        {
            title: '对账维度',
            dataIndex: 'dimension',
            width: 120,
            props: {
                tableName: 'p_statement',
                singleSearch: true,
            },
            render: (data: ObjType) => data?.label || '-',
        },
        {
            title: '对账起始日期',
            dataIndex: 'reconcile_start',
            width: 150,
            props: {
                tableName: 'p_statement',
                showTime: true,
            },
        },
        {
            title: '对账截止日期',
            dataIndex: 'reconcile_end',
            width: 150,
            props: {
                tableName: 'p_statement',
                showTime: true,
            },
        },
        {
            title: '客户姓名',
            dataIndex: 'contact_name',
            width: 150,
            props: {
                tableName: 'p_statement',
                singleSearch: true,
            },
        },
        {
            title: '客户电话',
            dataIndex: 'contact_mobile',
            width: 150,
            props: {
                tableName: 'p_statement',
                singleSearch: true,
            },
        },
        {
            title: '客户邮箱',
            dataIndex: 'contact_email',
            width: 150,
            props: {
                tableName: 'p_statement',
                singleSearch: true,
            },
        },
        {
            title: '销售姓名',
            dataIndex: 'sale_name',
            width: 150,
            props: {
                tableName: 'p_statement',
                singleSearch: true,
            },
        },
        {
            title: '合同总金额',
            dataIndex: 'total_contract_money',
            width: 150,
            props: {
                tableName: 'p_statement',
                rangeSearch: true,
            },
        },
        {
            title: '开票总金额',
            dataIndex: 'total_invoice_money',
            width: 150,
            props: {
                tableName: 'p_statement',
                rangeSearch: true,
            },
        },
        {
            title: '收款总金额',
            dataIndex: 'total_receive_money',
            width: 150,
            props: {
                tableName: 'p_statement',
                rangeSearch: true,
            },
        },
        {
            title: '开题总金额',
            dataIndex: 'total_opening_money',
            width: 150,
            props: {
                tableName: 'p_statement',
                rangeSearch: true,
            },
        },
        {
            title: '开票应收总金额',
            dataIndex: 'receive_total_invoice_money',
            width: 170,
            props: {
                tableName: 'p_statement',
                rangeSearch: true,
            },
        },
        {
            title: '开题应收总金额',
            dataIndex: 'receive_total_opening_money',
            width: 170,
            props: {
                tableName: 'p_statement',
                rangeSearch: true,
            },
        },
        {
            title: '结题应收总金额',
            dataIndex: 'receive_total_closing_money',
            width: 170,
            props: {
                tableName: 'p_statement',
                rangeSearch: true,
            },
        },
        {
            title: '操作人员',
            dataIndex: 'operate_user_name',
            width: 150,
            props: {
                tableName: 'pl_operaterecord',
                singleSearch: true,
            },
        },
        {
            title: '备注',
            dataIndex: 'operate_remark',
            width: 120,
            props: {
                tableName: 'pl_operaterecord',
                singleSearch: true,
            },
        },
    ];

    const sendColumn = [
        {
            title: '对账单编号',
            dataIndex: 'statement_code',
            width: 150,
            props: {
                tableName: 'p_statereportrecord',
                singleSearch: true,
            },
        },
        {
            title: '生成日期',
            dataIndex: 'build_date',
            width: 130,
            props: {
                tableName: 'p_statereportrecord',
                showTime: true,
            },
        },
        {
            title: '对账维度',
            dataIndex: 'dimension',
            width: 120,
            props: {
                tableName: 'p_statereportrecord',
                singleSearch: true,
            },
            render: (data: ObjType) => data?.label || '-',
        },
        {
            title: '对账起始日期',
            dataIndex: 'reconcile_start',
            width: 150,
            props: {
                tableName: 'p_statereportrecord',
                showTime: true,
            },
        },
        {
            title: '对账截止日期',
            dataIndex: 'reconcile_end',
            width: 150,
            props: {
                tableName: 'p_statereportrecord',
                showTime: true,
            },
        },
        {
            title: '客户姓名',
            dataIndex: 'contact_name',
            width: 150,
            props: {
                tableName: 'p_statereportrecord',
                singleSearch: true,
            },
        },
        {
            title: '客户电话',
            dataIndex: 'contact_mobile',
            width: 150,
            props: {
                tableName: 'p_statereportrecord',
                singleSearch: true,
            },
        },
        {
            title: '客户邮箱',
            dataIndex: 'contact_email',
            width: 150,
            props: {
                tableName: 'p_statereportrecord',
                singleSearch: true,
            },
        },
        {
            title: '销售姓名',
            dataIndex: 'sale_name',
            width: 150,
            props: {
                tableName: 'p_statereportrecord',
                singleSearch: true,
            },
        },
        {
            title: '合同总金额',
            dataIndex: 'total_contract_money',
            width: 150,
            props: {
                tableName: 'p_statereportrecord',
                rangeSearch: true,
            },
        },
        {
            title: '开票总金额',
            dataIndex: 'total_invoice_money',
            width: 150,
            props: {
                tableName: 'p_statereportrecord',
                rangeSearch: true,
            },
        },
        {
            title: '收款总金额',
            dataIndex: 'total_receive_money',
            width: 150,
            props: {
                tableName: 'p_statereportrecord',
                rangeSearch: true,
            },
        },
        {
            title: '开题总金额',
            dataIndex: 'total_opening_money',
            width: 150,
            props: {
                tableName: 'p_statereportrecord',
                rangeSearch: true,
            },
        },
        {
            title: '开票应收总金额',
            dataIndex: 'receive_total_invoice_money',
            width: 170,
            props: {
                tableName: 'p_statereportrecord',
                rangeSearch: true,
            },
        },
        {
            title: '开题应收总金额',
            dataIndex: 'receive_total_opening_money',
            width: 170,
            props: {
                tableName: 'p_statereportrecord',
                rangeSearch: true,
            },
        },
        {
            title: '结题应收总金额',
            dataIndex: 'receive_total_closing_money',
            width: 170,
            props: {
                tableName: 'p_statereportrecord',
                rangeSearch: true,
            },
        },
        {
            title: '操作人员',
            dataIndex: 'insert_username',
            width: 150,
            props: {
                tableName: 'p_statereportrecord',
                singleSearch: true,
            },
        },
        {
            title: '备注',
            dataIndex: 'operate_remark',
            width: 120,
            props: {
                tableName: 'p_statereportrecord',
                singleSearch: true,
            },
        },
        {
            title: '操作时间',
            dataIndex: 'insert_time',
            width: 180,
            props: {
                tableName: 'p_statereportrecord',
                showTime: true,
            },
        },
    ];

    // const reviewColumn = reviewedColumn.filter((item) => item.dataIndex !== 'approval_state');

    const COLUMN_MAP: Record<string, any> = {
        '1': reviewedColumn,
        // '1': reviewColumn,
        '2': reviewedColumn,
        '3': sendColumn,
    };
    return COLUMN_MAP[tab];

    // if (COLUMN_MAP[tab]) {
    //     return COLUMN_MAP[tab];
    // }

    // return reviewColumn;
};
