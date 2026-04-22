import { EyeOutlined } from '@ant-design/icons';

export const columns = (tab: string) => {
    const waitReviewColumn = [
        {
            title: '入库单号',
            dataIndex: 'storage_code',
            width: 160,
            props: {
                tableName: 'o_ordertask',
                batchSearch: true,
            },
            render: (text: any, record: any) => (
                <div style={{ whiteSpace: 'nowrap' }}>
                    <EyeOutlined
                        onClick={() => window.open(`/pms/orderPreview/${record.order_id}`)}
                        style={{
                            marginRight: 5,
                            color: '#1677ff',
                            cursor: 'pointer',
                            fontSize: 13,
                        }}
                    />
                    {text}
                </div>
            ),
        },
        {
            title: '合同编号',
            dataIndex: 'contract_code',
            width: 160,
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
        },
        {
            title: '子项目编号',
            dataIndex: 'project_code',
            props: {
                tableName: 'm_project',
                singleSearch: true,
            },
            width: 180,
        },
        {
            title: '客户姓名',
            dataIndex: 'customer_name',
            props: {
                tableName: 'm_contact',
                singleSearch: true,
            },
            width: 160,
        },
        {
            title: '销售姓名',
            dataIndex: 'sale_man',
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 160,
        },
        {
            title: '销售部门',
            dataIndex: 'sale_dept',
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 160,
        },
        {
            title: '入库样本数量',
            dataIndex: 'total_num',
            props: {
                tableName: 'l_sampleorder',
                singleSearch: true,
            },
            width: 160,
        },
        {
            title: '产品名称',
            dataIndex: 'product_name',
            props: {
                tableName: 'm_product',
                singleSearch: true,
            },
            width: 260,
        },
        {
            title: '操作人员',
            dataIndex: 'operate_user_name',
            props: {
                tableName: 'pl_operaterecord',
                singleSearch: true,
            },
            width: 160,
        },
        {
            title: '备注',
            dataIndex: 'operate_remark',
            props: {
                tableName: 'pl_operaterecord',
                singleSearch: true,
            },
            width: 160,
        },
        {
            title: '操作时间',
            dataIndex: 'operate_time',
            props: {
                tableName: 'pl_operaterecord',
                showTime: true,
            },
            width: 160,
        },
    ];

    const reviewedColumn = [
        ...waitReviewColumn.slice(0, 8),
        {
            title: '是否寄送',
            dataIndex: 'is_send',
            props: {
                tableName: 'l_outorder',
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
            width: 120,
            render: (num: number) => {
                return num === 1 ? '是' : '否';
            },
        },
        {
            title: '寄送日期',
            dataIndex: 'out_send_time',
            props: {
                tableName: 'l_outorder',
                showTime: true,
            },
            width: 180,
        },
        {
            title: '物流单号',
            dataIndex: 'out_express_code',
            props: {
                tableName: 'l_outorder',
                singleSearch: true,
            },
            width: 180,
        },
        {
            title: '委外单位',
            dataIndex: 'outsource_name',
            props: {
                tableName: 'm_outsource',
                singleSearch: true,
            },
            width: 260,
        },
        {
            title: '委外联系人',
            dataIndex: 'contact_name',
            props: {
                tableName: 'm_outsource',
                singleSearch: true,
            },
            width: 160,
        },
        ...waitReviewColumn.slice(8, 11),
    ];

    const deleteColumn = [
        ...waitReviewColumn.slice(0, 8),
        {
            title: '删除原因',
            dataIndex: 'operate_remark',
            width: 150,
            props: {
                tableName: 'pl_operaterecord',
                singleSearch: true,
            },
        },
        ...waitReviewColumn.slice(8),
    ];

    const COLUMN_MAP: ObjType = {
        '1': waitReviewColumn,
        '2': reviewedColumn,
        '3': deleteColumn,
    };

    return COLUMN_MAP[tab] || COLUMN_MAP[1];
};
