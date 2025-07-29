export const columns: any = [
    {
        title: '合同编号',
        dataIndex: 'contract_code',
        fixed: 'left',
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
        title: '合同状态',
        dataIndex: 'contract_status',
        width: 120,
        render: (data: ObjType) => data?.label || '-',
        props: {
            tableName: 'm_contract',
            checkboxOptions: [
                {
                    label: '测试',
                    value: 1,
                },
            ],
        },
    },
    {
        title: '返还状态',
        dataIndex: 'return_status',
        width: 120,
        render: (data: ObjType) => data?.label || '-',
        props: {
            tableName: 'm_contract',
            checkboxOptions: [
                {
                    label: '测试',
                    value: 1,
                },
            ],
        },
    },
    {
        title: '合同签署方式',
        dataIndex: 'sign_type',
        width: 180,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '合同名称',
        dataIndex: 'contractName',
        alias: 'name_cn',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '客户单位',
        dataIndex: 'customerName',
        alias: 'name_cn',
        width: 200,
        props: {
            tableName: 'm_customer',
            singleSearch: true,
        },
    },
    {
        title: '课题组',
        dataIndex: 'groupName',
        alias: 'name_cn',
        width: 150,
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
        title: '合同创建人',
        dataIndex: 'create_username',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '乙方联系人',
        dataIndex: 'sale_man',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '是否邮寄',
        dataIndex: 'post_date',
        width: 120,
        props: {
            tableName: 'm_contract',
            checkboxOptions: [
                {
                    label: '是',
                    value: 1,
                },
                {
                    label: '否',
                    value: 0,
                },
            ],
        },
    },
    {
        title: '邮寄日期',
        dataIndex: 'return_date',
        width: 180,
        props: {
            tableName: 'm_contract',
            showTime: true,
        },
    },
    {
        title: '摧返次数',
        dataIndex: 'urge_return_num',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '摧返时间',
        dataIndex: 'urge_return_time',
        width: 180,
        props: {
            tableName: 'm_contract',
            showTime: true,
        },
    },
    {
        title: '操作人员',
        dataIndex: 'update_username',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '备注',
        dataIndex: 'remark',
        width: 200,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '操作时间',
        dataIndex: 'update_time',
        width: 200,
        props: {
            tableName: 'm_contract',
            showTime: true,
        },
    },
];
export const returnedColumns: any = [
    {
        title: '合同编号',
        dataIndex: 'contract_code',
        fixed: 'left',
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
        title: '合同状态',
        dataIndex: 'contract_status',
        width: 120,
        render: (data: ObjType) => data?.label || '-',
        props: {
            tableName: 'm_contract',
            checkboxOptions: [
                {
                    label: '测试',
                    value: 1,
                },
            ],
        },
    },
    {
        title: '返还状态',
        dataIndex: 'return_status',
        width: 120,
        render: (data: ObjType) => data?.label || '-',
        props: {
            tableName: 'm_contract',
            checkboxOptions: [
                {
                    label: '测试',
                    value: 1,
                },
            ],
        },
    },
    {
        title: '合同签署方式',
        dataIndex: 'sign_type',
        width: 180,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '合同名称',
        dataIndex: 'contractName',
        alias: 'name_cn',
        width: 150,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '客户单位',
        dataIndex: 'customerName',
        alias: 'name_cn',
        width: 200,
        props: {
            tableName: 'm_customer',
            singleSearch: true,
        },
    },
    {
        title: '课题组',
        dataIndex: 'groupName',
        alias: 'name_cn',
        width: 150,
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
        title: '合同创建人',
        dataIndex: 'create_username',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '乙方联系人',
        dataIndex: 'sale_man',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '是否邮寄',
        dataIndex: 'post_date',
        width: 120,
        props: {
            tableName: 'm_contract',
            checkboxOptions: [
                {
                    label: '是',
                    value: 1,
                },
                {
                    label: '否',
                    value: 0,
                },
            ],
        },
    },
    {
        title: '邮寄日期',
        dataIndex: 'return_date',
        width: 180,
        props: {
            tableName: 'm_contract',
            showTime: true,
        },
    },
    {
        title: '摧返次数',
        dataIndex: 'urge_return_num',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
            searchValueType: 'number',
        },
    },
    {
        title: '摧返时间',
        dataIndex: 'urge_return_time',
        width: 180,
        props: {
            tableName: 'm_contract',
            showTime: true,
        },
    },
    {
        title: '操作人员',
        dataIndex: 'update_username',
        width: 120,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '返还备注',
        dataIndex: 'return_remark',
        width: 200,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '备注',
        dataIndex: 'remark',
        width: 200,
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
    },
    {
        title: '操作时间',
        dataIndex: 'update_time',
        width: 200,
        props: {
            tableName: 'm_contract',
            showTime: true,
        },
    },
];

export const fieldsMap: Record<string, string> = {
    contractName: 'name_cn',
    customerName: 'name_cn',
    groupName: 'name_cn',
    contactName: 'name_cn',
};