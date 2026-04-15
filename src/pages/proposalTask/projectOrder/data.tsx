import { EyeOutlined } from '@ant-design/icons';

export const columns = [
    {
        title: '入库单号',
        dataIndex: 'storage_code',
        width: 120,
        fixed: 'left',
        props: {
            tableName: 'l_sampleorder',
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
        title: '参考接收人',
        dataIndex: 'refer_receive_username',
        width: 150,
        props: {
            tableName: 'o_ordertask',
            batchSearch: true,
        },
    },
    {
        title: '是否已接收',
        dataIndex: 'is_receive',
        props: {
            tableName: 'o_ordertask',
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
        width: 150,
        render: (num: number) => {
            const NAME_MAP: ObjType = {
                '-1': '否',
                '1': '是',
            };
            return <a style={num === -1 ? { color: 'red' } : { color: '#4099ff' }}>{NAME_MAP[num]}</a>;
        },
    },
    {
        title: '接收方式',
        dataIndex: 'receive_type',
        props: {
            tableName: 'o_ordertask',
            singleSearch: true,
        },
        width: 120,
    },
    {
        title: '接收人',
        dataIndex: 'receive_username',
        width: 120,
        props: {
            tableName: 'o_ordertask',
            singleSearch: true,
        },
    },
    {
        title: '订单开题状态',
        dataIndex: 'proposal_status',
        props: {
            tableName: 'o_ordertask',
            singleSearch: true,
        },
        width: 160,
        render: (data: ObjType) => data?.label,
    },
    // {
    //   title: "订单编号",
    //   dataIndex: "cancel_invoice_no",
    //   props: {
    //     tableName: "p_cancelverification",
    //     singleSearch: true,
    //   },
    //   width: 120,
    // },
    {
        title: '合同编号',
        dataIndex: 'contract_code',
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
        width: 120,
    },
    {
        title: '合同名称',
        dataIndex: 'name_cn',
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
        width: 320,
    },
    {
        title: '子项目编号',
        dataIndex: 'project_code',
        props: {
            tableName: 'm_project',
            singleSearch: true,
        },
        width: 160,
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
        props: {
            tableName: 'l_sampleorder',
            singleSearch: true,
        },
        width: 170,
    },
    {
        title: '销售区域',
        dataIndex: 'sale_area',
        props: {
            tableName: 'l_sampleorder',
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
        width: 150,
    },
    {
        title: '质检样本数量',
        dataIndex: 'sample_num',
        props: {
            tableName: 'o_ordertask',
            singleSearch: true,
        },
        width: 150,
    },
    {
        title: '质检结果',
        dataIndex: 'result',
        props: {
            tableName: 'o_ordertask',
            singleSearch: true,
        },
        width: 150,
    },
    {
        title: '质检完成时间',
        dataIndex: 'insert_time',
        props: {
            tableName: 'o_ordertask',
            showTime: true,
        },
        width: 160,
    },
    // {
    //   title: "是否VIP客户",
    //   dataIndex: "operate_time",
    //   props: {
    //     tableName: "pl_operaterecord",
    //     showTime: true,
    //   },
    //   width: 150,
    // },
    {
        title: '是否极速项目',
        dataIndex: 'is_topspeed',
        props: {
            tableName: 'l_sampleorder',
            singleSearch: true,
        },
        width: 150,
        render: (num: number) => {
            const NAME_MAP: ObjType = {
                '-1': '否',
                '1': '是',
            };
            return NAME_MAP[num];
        },
    },
    {
        title: '产品名称',
        dataIndex: 'product_name', // name_cn
        props: {
            tableName: 'm_product',
            singleSearch: true,
        },
        width: 300,
    },
    {
        title: '产品线',
        dataIndex: 'productline_name', // name_cn
        props: {
            tableName: 'm_productline',
            singleSearch: true,
        },
        width: 150,
    },
    {
        title: '订单类型',
        dataIndex: 'order_type',
        props: {
            tableName: 'l_sampleorder',
            singleSearch: true,
        },
        width: 150,
        render: (data: ObjType) => data?.label,
    },
    {
        title: '实验平台',
        dataIndex: 'task_platform',
        props: {
            tableName: 'o_ordertask',
            singleSearch: true,
        },
        width: 150,
    },
    {
        title: '测序策略',
        dataIndex: 'seq_name',
        props: {
            tableName: 'o_ordertask',
            singleSearch: true,
        },
        width: 150,
    },
    {
        title: '建库类型/项目类型',
        dataIndex: 'pms_proj_type_dict',
        width: 190,
    },
    {
        title: '分析类型',
        dataIndex: 'analysis_type',
        props: {
            tableName: 'm_product_relation',
            singleSearch: true,
        },
        width: 150,
        render: (data: ObjType) => data?.label,
    },
    {
        title: '操作人员',
        dataIndex: 'update_username',
        props: {
            tableName: 'o_ordertask',
            singleSearch: true,
        },
        width: 150,
    },
    {
        title: '备注',
        dataIndex: 'remark',
        props: {
            tableName: 'o_ordertask',
            singleSearch: true,
        },
        width: 150,
    },
    {
        title: '操作时间',
        dataIndex: 'update_time',
        props: {
            tableName: 'o_ordertask',
            showTime: true,
        },
        width: 150,
    },
];
