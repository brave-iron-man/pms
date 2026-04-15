import { EyeOutlined } from '@ant-design/icons';

export const columns = (tab: string) => {
    const waitReviewColumn = [
        {
            title: '入库单号',
            dataIndex: 'storage_code',
            width: 120,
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
            width: 150,
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
        },
        {
            title: '子项目编号',
            dataIndex: 'project_code',
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '客户姓名',
            dataIndex: 'customer_name',
            props: {
                tableName: 'l_sampleorder',
                singleSearch: true,
            },
            width: 170,
        },
        {
            title: '销售姓名',
            dataIndex: 'sale_name',
            width: 160,
            props: {
                tableName: 'l_sampleorder',
                singleSearch: true,
            },
        },
        {
            title: '销售区域',
            dataIndex: 'sale_dept',
            width: 120,
        },
        {
            title: '入库样本数量',
            dataIndex: 'total_num',
            props: {
                tableName: 'l_sampleorder',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '产品名称',
            dataIndex: 'name_cn',
            props: {
                tableName: 'm_product',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '寄送日期',
            dataIndex: 'out_send_time',
            props: {
                tableName: 'l_outorder',
                showTime: true,
            },
            width: 170,
        },
        {
            title: '物流单号',
            dataIndex: 'out_express_code',
            props: {
                tableName: 'l_outorder',
                singleSearch: true,
            },
            width: 170,
        },
        {
            title: '委外单位',
            dataIndex: 'outsource_unit', // name_cn
            props: {
                tableName: 'm_outsource',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '委外联系人',
            dataIndex: 'contact_name',
            props: {
                tableName: 'm_outsource',
                singleSearch: true,
            },
            width: 170,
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
            title: '操作时间',
            dataIndex: 'operate_time',
            props: {
                tableName: 'pl_operaterecord',
                showTime: true,
            },
            width: 120,
        },
    ];

    const reviewedColumn = [
        ...waitReviewColumn.slice(0, 1),
        {
            title: '是否发送邮件',
            dataIndex: 'is_send',
            width: 150,
            props: {
                tableName: 'o_ordertask',
                checkboxOptions: [
                    {
                        value: '1',
                        label: '是',
                    },
                    {
                        value: '-1',
                        label: '否',
                    },
                ],
            },
            render: (num: string) => {
                const NUM_MAP: ObjType = {
                    '1': '是',
                    '-1': '否',
                };
                return NUM_MAP[num];
            },
        },
        {
            title: '委外合同号',
            dataIndex: 'out_contract_code',
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
            width: 180,
        },
        ...waitReviewColumn.slice(1, 8),
        {
            title: '质检结果',
            dataIndex: 'result',
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
            width: 170,
        },
        ...waitReviewColumn.slice(8),
    ];

    const stopColumn = [
        ...waitReviewColumn.slice(0, 5),
        {
            title: '终止原因',
            dataIndex: 'operate_remark',
            width: 150,
            props: {
                tableName: 'pl_operaterecord',
                singleSearch: true,
            },
        },
        ...waitReviewColumn.slice(5),
    ];

    const COLUMN_MAP: ObjType = {
        '1': waitReviewColumn,
        '2': reviewedColumn,
        '3': stopColumn,
    };

    return COLUMN_MAP[tab] || waitReviewColumn;
};
