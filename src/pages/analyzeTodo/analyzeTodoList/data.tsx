import { tabsStore, writeOffManageStore } from '@/stores';
export const columns = (tab: '1' | '2') => {
    const selfCreateColumn = [
        {
            title: '开题单号',
            dataIndex: 'task_code',
            width: 120,
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
        },
        {
            title: '入库单号',
            dataIndex: 'storage_codes',
            width: 120,
            props: {
                tableName: 'o_proposaltask',
                multiSearch: true,
            },
        },
        {
            title: '待办类型',
            dataIndex: 'pending_type',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '合同编号',
            dataIndex: 'contract_num',
            width: 150,
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
        },
        {
            title: '产品类型',
            dataIndex: 'name_cn',
            props: {
                tableName: 'm_product',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '客户姓名',
            dataIndex: 'customer_name',
            width: 160,
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
        },
        {
            title: '销售姓名',
            dataIndex: 'sale_man',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '销售区域',
            // dataIndex: "total_num",
            // props: {
            //   tableName: "l_sampleorder",
            //   singleSearch: true,
            // },
            width: 120,
        },
        {
            title: '分析类型',
            dataIndex: 'analysis_type',
            props: {
                tableName: 'o_proposalanalysis',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '是否有分组表',
            // dataIndex: "productline_name",
            // props: {
            //   tableName: "m_productline",
            //   showTime: true,
            // },
            width: 170,
        },
        {
            title: '分组表审核状态',
            // dataIndex: "outsource_unit",
            // props: {
            //   tableName: "m_outsource",
            //   showTime: true,
            // },
            width: 160,
        },
        {
            title: '备注',
            dataIndex: 'operate_remark',
            props: {
                tableName: 'pl_operaterecord',
                singleSearch: true,
            },
            width: 120,
        },
    ];

    const outSourceColumn = [
        {
            title: '开题单号',
            dataIndex: 'task_code',
            width: 120,
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
        },
        {
            title: '外包单号',
            dataIndex: 'outsource_code',
            width: 120,
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
        },
        {
            title: '待办类型',
            dataIndex: 'pending_type',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '合同编号',
            dataIndex: 'contract_num',
            width: 150,
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
        },
        {
            title: '产品类型',
            dataIndex: 'name_cn',
            props: {
                tableName: 'm_product',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '客户姓名',
            dataIndex: 'customer_name',
            width: 160,
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
        },
        {
            title: '销售姓名',
            dataIndex: 'sale_man',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '销售区域',
            // dataIndex: "total_num",
            // props: {
            //   tableName: "l_sampleorder",
            //   singleSearch: true,
            // },
            width: 120,
        },
        {
            title: '分析类型',
            dataIndex: 'analysis_type',
            props: {
                tableName: 'o_proposalanalysis',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '操作人员',
            dataIndex: 'operate_user_name',
            props: {
                tableName: 'pl_operaterecord',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '备注',
            dataIndex: 'operate_remark',
            props: {
                tableName: 'pl_operaterecord',
                singleSearch: true,
            },
            width: 120,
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

    const COLUMN_MAP: ObjType = {
        '1': selfCreateColumn,
        '2': outSourceColumn,
    };

    return COLUMN_MAP[tab] || selfCreateColumn;
};
