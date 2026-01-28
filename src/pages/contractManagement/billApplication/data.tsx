import { tabsStore, contractManageStore } from '@/stores';
const { addTabKeys } = tabsStore;
const { setBillApplicationDetail } = contractManageStore;

export const columns = (tab: string, list?: () => void): any => {
    const waitApplyColumn = [
        {
            title: '合同编号',
            dataIndex: 'contract_code',
            width: 150,
            fixed: 'left',
            props: {
                tableName: 'm_contract',
                multiSearch: true,
            },
        },
        {
            title: '合同生效日期',
            dataIndex: 'effective_date',
            width: 150,
            props: {
                tableName: 'm_contract',
                showTime: true,
            },
        },
        {
            title: '合同名称',
            dataIndex: 'contract_name',
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 300,
        },
        {
            title: '客户单位',
            dataIndex: 'customer_name',
            props: {
                tableName: 'm_customer',
                singleSearch: true,
            },
            width: 300,
        },
        {
            title: '课题组',
            dataIndex: 'group_name', // name_cn
            props: {
                tableName: 'm_group',
                singleSearch: true,
            },
            width: 300,
        },
        {
            title: '课题组负责人',
            dataIndex: 'group_director',
            props: {
                tableName: 'm_group',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '客户姓名',
            dataIndex: 'name_cn',
            props: {
                tableName: 'm_contact',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '乙方单位名称',
            dataIndex: 'part_b_company',
            width: 300,
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
        },
        {
            title: '合同签约人',
            dataIndex: 'sign_username',
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '乙方联系人',
            dataIndex: 'sale_man',
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 140,
        },
        {
            title: '合同金额',
            dataIndex: 'total_amount',
            props: {
                tableName: 'm_contract',
                rangeSearch: true,
            },
            width: 120,
        },
        {
            title: '已开票金额',
            dataIndex: 'invoiced_amount',
            props: {
                tableName: 'm_contract',
                rangeSearch: true,
            },
            width: 150,
        },
        {
            title: '已收款金额',
            dataIndex: 'collected_amount',
            props: {
                tableName: 'm_contract',
                rangeSearch: true,
            },
            width: 140,
        },
        {
            title: '转出金额',
            dataIndex: 'transfer_out_amount',
            props: {
                tableName: 'm_contract',
                rangeSearch: true,
            },
            width: 120,
        },
        {
            title: '转入金额',
            dataIndex: 'transfer_in_amount',
            props: {
                tableName: 'm_contract',
                rangeSearch: true,
            },
            width: 120,
        },
        {
            title: '总收款金额',
            dataIndex: 'total_collected_amount',
            props: {
                tableName: 'm_contract',
                rangeSearch: true,
            },
            width: 140,
        },
        {
            title: '增值总金额',
            dataIndex: 'increment_amount',
            props: {
                tableName: 'm_contract',
                rangeSearch: true,
            },
            width: 140,
        },
        {
            title: '已用增值金额',
            dataIndex: 'incremented_amount',
            props: {
                tableName: 'm_contract',
                rangeSearch: true,
            },
            width: 150,
        },
        {
            title: '可用增值金额',
            dataIndex: 'open_increment_amount',
            props: {
                tableName: 'm_contract',
                rangeSearch: true,
            },
            width: 150,
        },
        {
            title: '已开题金额',
            dataIndex: 'proposed_amount',
            props: {
                tableName: 'm_contract',
                rangeSearch: true,
            },
            width: 150,
        },
        {
            title: '已结题金额',
            dataIndex: 'completed_amount',
            props: {
                tableName: 'm_contract',
                rangeSearch: true,
            },
            width: 150,
        },
        {
            title: '开票应收金额',
            dataIndex: 'invoice_rec_amount',
            props: {
                tableName: 'm_contract',
                rangeSearch: true,
            },
            width: 150,
        },
        {
            title: '开题应收金额',
            dataIndex: 'proposal_rec_amount',
            props: {
                tableName: 'm_contract',
                rangeSearch: true,
            },
            width: 150,
        },
        {
            title: '结题应收金额',
            dataIndex: 'completed_rec_amount',
            props: {
                tableName: 'm_contract',
                rangeSearch: true,
            },
            width: 150,
        },
        {
            title: '预收款金额',
            dataIndex: 'pre_rec_amount',
            props: {
                tableName: 'm_contract',
                rangeSearch: true,
            },
            width: 150,
        },
        {
            title: '备注',
            dataIndex: 'crm_remark',
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 120,
        },
    ];

    const waitSubmitColumn = [
        {
            title: '对账单编号',
            dataIndex: 'statement_code',
            width: 150,
            fixed: 'left',
            props: {
                tableName: 'p_statement',
                singleSearch: true,
            },
            render: (data: string, record: ObjType) => {
                return (
                    <a
                        onClick={(e) => {
                            e.preventDefault();
                            setBillApplicationDetail({
                                ids: [record.id],
                                type: 'edit',
                                workflow_node: 500,
                                list,
                            });
                            setTimeout(() => {
                                addTabKeys('billApplicationDetail');
                            });
                        }}
                    >
                        {data}
                    </a>
                );
            },
        },
        {
            title: '审核状态',
            dataIndex: 'approval_state',
            width: 120,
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
            render: (data: ObjType) => data?.label,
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
            width: 300,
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

    const submitedColumn = [
        {
            title: '对账单编号',
            dataIndex: 'statement_code',
            width: 150,
            fixed: 'left',
            props: {
                tableName: 'p_statement',
                singleSearch: true,
            },
            render: (data: string, record: ObjType) => {
                return (
                    <a
                        onClick={(e) => {
                            e.preventDefault();
                            setBillApplicationDetail({
                                ids: [record.id],
                                type: 'view',
                                workflow_node: 500,
                                list,
                            });
                            setTimeout(() => {
                                addTabKeys('billApplicationDetail');
                            });
                        }}
                    >
                        {data}
                    </a>
                );
            },
        },
        {
            title: '审核状态',
            dataIndex: 'approval_state',
            width: 120,
            props: {
                tableName: 'p_statement',
                singleSearch: true,
            },
            render: (data: ObjType) => data?.label,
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
            width: 300,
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
        {
            title: '操作时间',
            dataIndex: 'operate_time',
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
            fixed: 'left',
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
            width: 300,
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
            width: 120,
            props: {
                tableName: 'p_statereportrecord',
                singleSearch: true,
            },
        },
    ];
    const COLUMN_MAP: Record<string, any> = {
        '1': waitApplyColumn,
        '2': waitSubmitColumn,
        '3': submitedColumn,
        '4': sendColumn,
    };

    if (COLUMN_MAP[tab]) {
        return COLUMN_MAP[tab];
    }

    return waitApplyColumn;
};
