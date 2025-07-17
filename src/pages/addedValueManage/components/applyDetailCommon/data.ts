export const contractColumns: ObjType[] = [
    {
        title: "序号",
        dataIndex: "sort_num",
        with: 80,
        fixed: "left",
        render: (text: any, record: any, index: number) => index + 1
    },
    {
        title: '合同编号',
        dataIndex: 'contract_code',
        fixed: "left",
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '合同生效日期',
        dataIndex: 'effective_date',
        width: 180,
        props: {
            tableName: 'm_contract',
            showTime: true,
        },
    },
    {
        title: '客户单位',
        dataIndex: 'customerName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_customer',
            singleSeach: true,
        },
    },
    {
        title: '课题组',
        dataIndex: 'groupName',
        alias: 'name_cn',
        width: 150,
        props: {
            tableName: 'm_group',
            singleSeach: true,
        },
    },
    {
        title: '课题组负责人',
        dataIndex: 'group_director',
        width: 150,
        props: {
            tableName: 'm_group',
            singleSeach: true,
        },
    },
    {
        title: '客户姓名',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSeach: true,
        },
    },
    {
        title: '增值活动类型',
        dataIndex: 'increment_type',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '增值比例',
        dataIndex: 'increment_ratio',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '增值金额',
        dataIndex: 'increment_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '合同金额',
        dataIndex: 'total_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: "已开票金额",
        dataIndex: "invoiced_amount",
        width: 140,
        props: {
            tableName: "m_contract",
            singleSearch: true,
        },
    },
    {
        title: "已收款金额",
        dataIndex: "collected_amount",
        width: 140,
        props: {
            tableName: "m_contract",
            singleSearch: true,
        },
    },
    {
        title: '转出金额',
        dataIndex: 'transfer_out_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '转入金额',
        dataIndex: 'transfer_in_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '总收款金额',
        dataIndex: 'total_collected_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已开题金额',
        dataIndex: 'proposed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已结题金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSeach: true,
            searchValueType: 'number',
        },
    },
];

export const writeOffColumns: ObjType[] = [
    {
        title: "序号",
        dataIndex: "sort_num",
        with: 80,
        fixed: "left",
        render: (text: any, record: any, index: number) => index + 1
    },
    {
        title: "发票申请人",
        dataIndex: "apply_username",
        fixed: "left",
        width: 120,
        props: {
            tableName: "m_invoice",
            singleSearch: true,
        },
    },
    {
        title: "发票所有人",
        dataIndex: "own_username",
        width: 120,
        props: {
            tableName: "m_invoice",
            singleSearch: true,
        },
    },
    {
        title: "发票申请单号",
        dataIndex: "apply_no",
        width: 120,
        props: {
            tableName: "m_invoice",
            singleSearch: true,
        },
    },
    {
        title: "发票号",
        dataIndex: "invoice_no",
        width: 120,
        props: {
            tableName: "m_invoice",
            singleSearch: true,
        },
    },
    {
        title: "发票状态",
        dataIndex: "invoice_no",
        width: 120,
        props: {
            tableName: "m_invoice",
            singleSearch: true,
        },
    },
    {
        title: "开票日期",
        dataIndex: "invoice_date",
        width: 120,
        props: {
            tableName: "m_invoice",
            singleSearch: true,
        },
    },
    {
        title: "发票类型",
        dataIndex: "type",
        width: 120,
        props: {
            tableName: "m_invoice",
            singleSearch: true,
        },
    },
    {
        title: "税率",
        dataIndex: "tax_rate",
        width: 120,
        props: {
            tableName: "m_invoice",
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: "不含税金额",
        dataIndex: "tax_rate",
        width: 120,
        props: {
            tableName: "m_invoice",
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: "税额",
        dataIndex: "tax_rate",
        width: 120,
        props: {
            tableName: "m_invoice",
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: "价税合计",
        dataIndex: "total_amount",
        width: 120,
        props: {
            tableName: "m_invoice",
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: "核销日期",
        dataIndex: "first_payment_amount",
        width: 120,
        props: {
            tableName: "m_invoice",
            showTime: true,
        },
    },
    {
        title: "已核销金额",
        dataIndex: "first_payment_amount",
        width: 120,
        props: {
            tableName: "m_invoice",
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: "未核销金额",
        dataIndex: "rec_amount",
        width: 120,
        props: {
            tableName: "m_invoice",
            singleSearch: true,
            searchValueType: 'number',
        },
    },
];

export const proposalColumns: ObjType[] = [
    {
        title: "序号",
        dataIndex: "sort_num",
        with: 80,
        fixed: "left",
        render: (text: any, record: any, index: number) => index + 1
    },
    {
        title: "开题单号",
        dataIndex: "task_code",
        fixed: "left",
        width: 120,
        props: {
            tableName: "m_invoice",
            singleSearch: true,
        },
    },
    {
        title: "任务单状态",
        dataIndex: "apply_no",
        width: 120,
        props: {
            tableName: "m_invoice",
            singleSearch: true,
        },
    },
    {
        title: "子项目编号",
        dataIndex: "sub_project_code",
        width: 120,
        props: {
            tableName: "m_invoice",
            singleSearch: true,
        },
    },
    {
        title: "开题日期",
        dataIndex: "proposal_time",
        width: 120,
        props: {
            tableName: "m_invoice",
            showTime: true,
        },
    },
    {
        title: "开题单类型",
        dataIndex: "customer_unit",
        props: {
            tableName: "m_invoice",
            singleSearch: true,
        },
    },
    {
        title: "开题样本数量",
        dataIndex: "project_group",
        width: 120,
        props: {
            tableName: "m_invoice",
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: "开题金额",
        dataIndex: "project_group_leader",
        width: 120,
        props: {
            tableName: "m_invoice",
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: "提成比例",
        dataIndex: "project_group_leader",
        width: 120,
        props: {
            tableName: "m_invoice",
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: "测序平台",
        dataIndex: "invoice_date",
        width: 120,
        props: {
            tableName: "m_invoice",
            singleSearch: true,
        },
    },
    {
        title: "入库单号",
        dataIndex: "storage_codes",
        width: 120,
        props: {
            tableName: "m_invoice",
            singleSearch: true,
        },
    },
    {
        title: "收样日期",
        dataIndex: "type",
        width: 120,
        props: {
            tableName: "m_invoice",
            showTime: true,
        },
    },

    {
        title: "结题日期",
        dataIndex: "total_amount",
        width: 120,
        props: {
            tableName: "m_invoice",
            showTime: true,
        },
    },
    {
        title: "结题金额",
        dataIndex: "red_blue_letter",
        width: 120,
        props: {
            tableName: "m_invoice",
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: "已核销金额",
        dataIndex: "contract_amount",
        width: 120,
        props: {
            tableName: "m_invoice",
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: "未核销金额",
        dataIndex: "invoice_age",
        width: 120,
        props: {
            tableName: "m_invoice",
            singleSearch: true,
            searchValueType: 'number',
        },
    },
];

export const fieldsMap: Record<string, string> = {
    customerName: 'name_cn',
    groupName: 'name_cn',
    contactName: 'name_cn',
};