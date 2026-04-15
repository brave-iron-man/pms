
// 申请-待提交
export const applyColumns = [
    {
        title: '申请单号',
        dataIndex: 'application_code',
        fixed: 'left',
        width: 200,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '审核状态',
        dataIndex: 'status',
        width: 150,
        props: {
            tableName: 'p_baddebt',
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
        title: '申请坏账金额',
        dataIndex: 'bad_debt_amount',
        width: 150,
        props: {
            tableName: 'p_baddebt',
            rangeSearch: true,
        },
    },
    {
        title: '所属销售',
        dataIndex: 'sale_name',
        width: 180,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '所属部门',
        dataIndex: 'dept_name',
        width: 180,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '合同编号',
        dataIndex: 'contract_code',
        width: 250,
        props: {
            tableName: 'p_baddebt',
            batchSearch: true,
        },
    },
    {
        title: '申请原因',
        dataIndex: 'reason',
        width: 220,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '操作人员',
        dataIndex: 'operate_user_name',
        width: 120,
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
        width: 150,
        props: {
            tableName: 'pl_operaterecord',
            showTime: true,
        },
    },
];

// 申请-已提交
export const applyColumnsed = [
    {
        title: '申请单号',
        dataIndex: 'application_code',
        fixed: 'left',
        width: 200,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '审核状态',
        dataIndex: 'status',
        width: 150,
        props: {
            tableName: 'p_baddebt',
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
        title: '申请坏账金额',
        dataIndex: 'bad_debt_amount',
        width: 150,
        props: {
            tableName: 'p_baddebt',
            rangeSearch: true,
        },
    },
    {
        title: '所属销售',
        dataIndex: 'sale_name',
        width: 180,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '所属部门',
        dataIndex: 'dept_name',
        width: 180,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '合同编号',
        dataIndex: 'contract_code',
        width: 250,
        props: {
            tableName: 'p_baddebt',
            batchSearch: true,
        },
    },
    {
        title: '申请原因',
        dataIndex: 'reason',
        width: 220,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '操作人员',
        dataIndex: 'operate_user_name',
        width: 120,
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
        width: 150,
        props: {
            tableName: 'pl_operaterecord',
            showTime: true,
        },
    },
];


export const columnsMap: Record<string, any> = {
    apply: {
        0: applyColumns,
        1: applyColumnsed
    },
    review: {
        0: applyColumns,
        1: applyColumns,
    },
};

export const activeKeyMap: Record<string, any> = {
    apply: {
        0: 1,
        1: 2
    },
    review: {
        0: 3,
        1: 4
    }
};

export const labelMap: Record<string, any> = {
    apply: {
        submit: '待提交',
        submitted: '已提交'
    },
    review: {
        submit: '待审核',
        submitted: '已审核'
    }
};