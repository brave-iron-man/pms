import { tabsStore, writeOffManageStore } from '@/stores';
export const columns = (tab: '1' | '2') => {
    const selfCreateColumn = [
        {
            title: '开题单号',
            dataIndex: 'task_code',
            width: 180,
            props: {
                tableName: 'o_proposaltask',
                batchSearch: true,
            },
        },
        {
            title: '入库单号',
            dataIndex: 'storage_codes',
            width: 180,
            props: {
                tableName: 'o_proposaltask',
                batchSearch: true,
            },
        },
        {
            title: '待办类型',
            dataIndex: 'pending_type',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 180,
        },
        {
            title: '是否需要分组表',
            dataIndex: 'need_group',
            props: {
                tableName: 'o_proposalanalysis',
                singleSearch: true,
            },
            width: 180,
            render: (num: number) => {
                const NAME_MAP: ObjType = {
                    '-1': '否',
                    '1': '是',
                };
                return NAME_MAP[num];
            },
        },
        {
            title: '分组信息是否审核',
            dataIndex: 'is_group_audit',
            props: {
                tableName: 'o_proposalanalysis',
                singleSearch: true,
            },
            width: 180,
            render: (num: number) => {
                const NAME_MAP: ObjType = {
                    '-1': '否',
                    '1': '是',
                };
                return NAME_MAP[num];
            },
        },
        {
            title: '合同编号',
            dataIndex: 'contract_num',
            width: 180,
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
        },
        {
            title: '客户姓名',
            dataIndex: 'customer_name',
            width: 180,
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
        },
        {
            title: '销售姓名',
            dataIndex: 'sale_man',
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 180,
        },
        {
            title: '销售部门',
            dataIndex: 'sale_dept',
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 180,
        },
        {
            title: '产品名称',
            dataIndex: 'name_cn',
            props: {
                tableName: 'm_product',
                singleSearch: true,
            },
            width: 260,
        },
        {
            title: '分析类型',
            dataIndex: 'analysis_type',
            props: {
                tableName: 'o_proposalanalysis',
                singleSearch: true,
            },
            width: 180,
        },
        {
            title: '操作人员',
            dataIndex: 'operate_user_name',
            props: {
                tableName: 'pl_operaterecord',
                singleSearch: true,
            },
            width: 180,
        },
        {
            title: '备注',
            dataIndex: 'operate_remark',
            props: {
                tableName: 'pl_operaterecord',
                singleSearch: true,
            },
            width: 180,
        },
        {
            title: '操作时间',
            dataIndex: 'operate_time',
            props: {
                tableName: 'pl_operaterecord',
                showTime: true,
            },
            width: 180,
        },
    ];

    const outSourceColumn = [
        ...selfCreateColumn.slice(0,1),
        {
            title: '委外单号',
            dataIndex: 'outsource_code',
            width: 180,
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
        },
        ...selfCreateColumn.slice(1),

    ];

    const COLUMN_MAP: ObjType = {
        '1': selfCreateColumn,
        '2': outSourceColumn,
    };

    return COLUMN_MAP[tab] || selfCreateColumn;
};
