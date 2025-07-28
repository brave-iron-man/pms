export const applyColumns = [
    {
        title: '申请单号',
        dataIndex: 'application_code',
        fixed: 'left',
        width: 150,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '申请坏账金额',
        dataIndex: 'bad_debt_amount',
        width: 150,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
            searchValueType: 'number',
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
        title: '所属大区',
        dataIndex: 'customerName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '所属区域',
        dataIndex: 'name_cn',
        width: 150,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '合同编号',
        dataIndex: 'contract_code',
        width: 150,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '合同生效日期',
        dataIndex: 'group_director',
        width: 150,
        props: {
            tableName: 'p_baddebt',
            showTime: true,
        },
    },
    {
        title: '合同状态',
        dataIndex: 'group_director',
        width: 150,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '合同类型',
        dataIndex: 'group_director',
        width: 150,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '合同名称',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '增值活动类型',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '增值比例',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '增值状态',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '客户单位',
        dataIndex: 'sale_man',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '客户单位类型',
        dataIndex: 'sale_man',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '课题组负责人',
        dataIndex: 'sale_man',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '客户姓名',
        dataIndex: 'total_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: "客户电话",
        dataIndex: "collected_amount",
        width: 140,
        props: {
            tableName: "p_baddebt",
            singleSearch: true,
        },
    },
    {
        title: "客户邮箱",
        dataIndex: "collected_amount",
        width: 140,
        props: {
            tableName: "p_baddebt",
            singleSearch: true,
        },
    },
    {
        title: "客户地址",
        dataIndex: "collected_amount",
        width: 140,
        props: {
            tableName: "p_baddebt",
            singleSearch: true,
        },
    },
    {
        title: "乙方单位",
        dataIndex: "collected_amount",
        width: 140,
        props: {
            tableName: "p_baddebt",
            singleSearch: true,
        },
    },
    {
        title: "乙方联系人",
        dataIndex: "collected_amount",
        width: 140,
        props: {
            tableName: "p_baddebt",
            singleSearch: true,
        },
    },
    {
        title: '收款单号',
        dataIndex: 'proposed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '所属大区',
        dataIndex: 'proposed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '所属区域',
        dataIndex: 'proposed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '是否返还',
        dataIndex: 'proposed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '邮寄日期',
        dataIndex: 'proposed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            showTime: true,
        },
    },
    {
        title: '合同返还日期',
        dataIndex: 'proposed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            showTime: true,
        },
    },
    {
        title: '合同创建人',
        dataIndex: 'proposed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '创建日期',
        dataIndex: 'proposed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            showTime: true,
        },
    },
    {
        title: '收款单位',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '合同签约人',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '合同金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已开票金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已收款金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '转出金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '转入金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '总收款金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已开题金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已结题金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '可开题金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '开票应收金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '结题应收金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '坏账类型',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '发票坏账金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '项目坏账金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '结算坏账金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '申请原因',
        dataIndex: 'completed_amount',
        width: 120,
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

export const reviewColumns = [
    {
        title: '申请单号',
        dataIndex: 'application_code',
        fixed: 'left',
        width: 150,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '申请坏账金额',
        dataIndex: 'bad_debt_amount',
        width: 150,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '所属销售',
        dataIndex: 'sale_name',
        width: 120,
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
        title: '所属大区',
        dataIndex: 'customerName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '所属区域',
        dataIndex: 'name_cn',
        width: 150,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '合同编号',
        dataIndex: 'contract_code',
        width: 150,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '合同生效日期',
        dataIndex: 'group_director',
        width: 150,
        props: {
            tableName: 'p_baddebt',
            showTime: true,
        },
    },
    {
        title: '合同状态',
        dataIndex: 'group_director',
        width: 150,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '合同类型',
        dataIndex: 'group_director',
        width: 150,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '合同名称',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '增值活动类型',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '增值比例',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '增值状态',
        dataIndex: 'contactName',
        alias: 'name_cn',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '客户单位',
        dataIndex: 'sale_man',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '客户单位类型',
        dataIndex: 'sale_man',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '课题组负责人',
        dataIndex: 'sale_man',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '客户姓名',
        dataIndex: 'total_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: "客户电话",
        dataIndex: "collected_amount",
        width: 140,
        props: {
            tableName: "p_baddebt",
            singleSearch: true,
        },
    },
    {
        title: "客户邮箱",
        dataIndex: "collected_amount",
        width: 140,
        props: {
            tableName: "p_baddebt",
            singleSearch: true,
        },
    },
    {
        title: "客户地址",
        dataIndex: "collected_amount",
        width: 140,
        props: {
            tableName: "p_baddebt",
            singleSearch: true,
        },
    },
    {
        title: "乙方单位",
        dataIndex: "collected_amount",
        width: 140,
        props: {
            tableName: "p_baddebt",
            singleSearch: true,
        },
    },
    {
        title: "乙方联系人",
        dataIndex: "collected_amount",
        width: 140,
        props: {
            tableName: "p_baddebt",
            singleSearch: true,
        },
    },
    {
        title: '收款单号',
        dataIndex: 'proposed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '所属大区',
        dataIndex: 'proposed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '所属区域',
        dataIndex: 'proposed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '是否返还',
        dataIndex: 'proposed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '邮寄日期',
        dataIndex: 'proposed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            showTime: true,
        },
    },
    {
        title: '合同返还日期',
        dataIndex: 'proposed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            showTime: true,
        },
    },
    {
        title: '合同创建人',
        dataIndex: 'proposed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '创建日期',
        dataIndex: 'proposed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            showTime: true,
        },
    },
    {
        title: '收款单位',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '合同签约人',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '合同金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已开票金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已收款金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '转出金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '转入金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '总收款金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已开题金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '已结题金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '可开题金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '开票应收金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '结题应收金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '坏账类型',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
        },
    },
    {
        title: '发票坏账金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '项目坏账金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '结算坏账金额',
        dataIndex: 'completed_amount',
        width: 120,
        props: {
            tableName: 'p_baddebt',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '申请原因',
        dataIndex: 'completed_amount',
        width: 120,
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
    apply: applyColumns,
    review: reviewColumns,
};

export const activeKeyMap: Record<string, any> = {
    apply: {
        0: '-1',
        1: '1'
    },
    review: {
        0: '1',
        1: '0'
    }
};

export const labelMap: Record<string, any> = {
    apply: {
        submit: '待提交',
        submited: '已提交'
    },
    review: {
        submit: '待审核',
        submited: '已审核'
    }
};


export const codeStyle = {
    cursor: "pointer",
    color: "#4099ff",
};