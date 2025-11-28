export const columns = [
    {
        title: '合同编号',
        dataIndex: 'contract_code',
        width: 150,
        fixed: 'left',
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '合同生效日期',
        dataIndex: 'effective_date',
        width: 200,
        props: {
            tableName: 'm_contract',
            showTime: true,
        },
    },
    {
        title: '合同状态',
        dataIndex: 'contract_status',
        width: 120,
        render: (data: ObjType) => data?.label || '-',
        props: {
            tableName: 'm_contract',
            checkboxOptions: [
                {

                    label: "未启动",
                    value: 0
                },
                {

                    label: "进行中",
                    value: 1
                },
                {

                    label: "冻结",
                    value: 2
                },
                {

                    label: "关闭",
                    value: 3
                },
                {

                    label: "归档",
                    value: 4
                },
            ],
        },
    },
    {
        title: '可操作状态',
        dataIndex: 'pre_contract_status',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '合同类型',
        dataIndex: 'contract_type',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '增值活动类型',
        dataIndex: 'increment_type',
        width: 180,
        props: {
            tableName: 'm_contract',
            checkboxOptions: [
                {
                    label: '预付款增值10%',
                    value: '预付款增值10%',
                },
                {
                    label: '预付款增值8%',
                    value: '预付款增值8%',
                },
                {
                    label: '预付款增值5%',
                    value: '预付款增值5%',
                },
                {
                    label: '无',
                    value: '无',
                },
            ],
        },
    },
    {
        title: '增值比例',
        dataIndex: 'increment_ratio',
        width: 150,
        render: (text: number) => text || text === 0 ? `${text + '%'}` : text,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            serachValueType: 'number',
        },
    },
    {
        title: '增值状态',
        dataIndex: 'increment_status',
        width: 120,
        render: (data: ObjType) => data?.label,
        props: {
            tableName: 'm_contract',
            checkboxOptions: [
                {
                    label: '未启用',
                    value: -1,
                },
                {
                    label: '已启用',
                    value: 0,
                },
                {
                    label: '禁用',
                    value: 1,
                },
            ],
        },
    },
    {
        title: '合同名称',
        dataIndex: 'contractName',
        alias: 'name_cn',
        width: 300,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '客户单位',
        dataIndex: 'customerName',
        alias: 'name_cn',
        width: 300,
        props: {
            tableName: 'm_customer',
            singleSearch: true,
        },
    },
    {
        title: '客户单位类型',
        dataIndex: 'cus_type',
        width: 180,
        props: {
            tableName: 'm_customer',
            singleSearch: true,
        },
    },
    {
        title: '课题组负责人',
        dataIndex: 'group_director',
        width: 180,
        props: {
            tableName: 'm_group',
            singleSearch: true,
        },
    },
    {
        title: '客户姓名',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'm_contact',
            singleSearch: true,
        },
    },
    {
        title: '客户电话',
        dataIndex: 'mobile',
        width: 150,
        props: {
            tableName: 'm_contact',
            singleSearch: true,
        },
    },
    {
        title: '客户邮箱',
        dataIndex: 'email',
        width: 150,
        props: {
            tableName: 'm_contact',
            singleSearch: true,
        },
    },
    {
        title: '客户地址',
        dataIndex: 'address',
        width: 300,
        props: {
            tableName: 'm_contact',
            singleSearch: true,
        },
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
        title: '乙方联系人',
        dataIndex: 'sale_man',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '销售部门',
        dataIndex: 'sale_dept',
        width: 150,
        sorter: false,
        // props: {
        //     tableName: 'm_contract',
        //     singleSearch: true,
        // },
    },
    {
        title: '邮寄日期',
        dataIndex: 'post_date',
        width: 180,
        props: {
            tableName: 'm_contract',
            showTime: true,
        },
    },
    {
        title: '是否返还',
        dataIndex: 'is_return',
        width: 120,
        render: (text: number) => text === 1 ? '是' : '否',
        props: {
            tableName: 'm_contract',
            checkboxOptions: [
                {
                    label: '是',
                    value: 1,
                },
                {
                    label: '否',
                    value: -1,
                },
            ],
        },
    },
    {
        title: '合同返还日期',
        dataIndex: 'return_date',
        width: 180,
        props: {
            tableName: 'm_contract',
            showTime: true,
        },
    },
    {
        title: '合同创建人',
        dataIndex: 'insert_username',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '创建日期',
        dataIndex: 'insert_time',
        width: 180,
        props: {
            tableName: 'm_contract',
            showTime: true,
        },
    },
    {
        title: '合同签约人',
        dataIndex: 'sign_username',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '合同金额',
        dataIndex: 'total_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已开票金额',
        dataIndex: 'invoiced_amount',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已收款金额',
        dataIndex: 'collected_amount',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '转出金额',
        dataIndex: 'transfer_out_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '转入金额',
        dataIndex: 'transfer_in_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '总收款金额',
        dataIndex: 'total_collected_amount',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已开题金额',
        dataIndex: 'proposed_amount',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已结题金额',
        dataIndex: 'completed_amount',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '可开题金额',
        dataIndex: 'open_proposal_amount',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '开票应收金额',
        dataIndex: 'invoice_rec_amount',
        width: 200,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '开题应收金额',
        dataIndex: 'proposal_rec_amount',
        width: 200,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '结题应收金额',
        dataIndex: 'completed_rec_amount',
        width: 200,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '开题应开票金额',
        dataIndex: 'proposal_invoice_amount',
        width: 200,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '预收款金额',
        dataIndex: 'pre_rec_amount',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '增值金额',
        dataIndex: 'increment_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已用增值金额',
        dataIndex: 'incremented_amount',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '可用增值金额',
        dataIndex: 'open_increment_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '开题信用金额',
        dataIndex: 'proposal_credit_amount',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '分析结果释放信用金额',
        dataIndex: 'analysis_credit_amount',
        width: 200,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '原始数据释放信用金额',
        dataIndex: 'data_free_credit_amount',
        width: 200,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '垫款金额',
        dataIndex: 'make_advances_amount',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '付款方式',
        dataIndex: 'pay_method',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '付款周期',
        dataIndex: 'pay_cycle',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '首付比例',
        dataIndex: 'down_payment_ratio',
        width: 120,
        render: (text: number) => text || text === 0 ? `${text + '%'}` : text,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '尾款比例',
        dataIndex: 'final_payment_ratio',
        width: 120,
        render: (text: number) => text || text === 0 ? `${text + '%'}` : text,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '备注',
        dataIndex: 'crm_remark',
        width: 200,
        ellipsis: true,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
];

export const buttonData = [
    {
        code: "pms_business_contract_data_enable",
        icon: 'icon-enable',
        titleIcon: 'icon-green_enable',
        text: '启用',
        title: '确定要启用合同',
        type: 'success',
        buttonType: 'open',
    },
    {
        code: "pms_business_contract_data_freeze",
        icon: 'icon-freeze',
        titleIcon: 'icon-b_freeze',
        text: '冻结',
        title: '确定要冻结合同',
        type: 'danger',
        buttonType: 'freeze'
    },
    // {
    //     code: "pms_business_contract_data_close",
    //     icon: 'icon-abort',
    //     titleIcon: 'icon-o_terminate',
    //     text: '关闭',
    //     title: '确定要关闭合同',
    //     type: 'warning',
    //     buttonType: 'close'
    // },
    // {
    //     code: "pms_business_contract_data_archive",
    //     icon: 'icon-file',
    //     titleIcon: 'icon-blue_file',
    //     text: '归档',
    //     title: '确定要归档合同',
    //     type: 'cancel',
    //     buttonType: 'file',
    // },
];

export const fieldsMap: Record<string, string> = {
    contractName: 'name_cn',
    customerName: 'name_cn',
    contactName: 'name_cn',
};
