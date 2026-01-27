import { tabsStore, exceptHandingStore } from '@/stores';
const { addTabKeys } = tabsStore;
const { setAnalyzeAbnormalExamine } = exceptHandingStore;
export const columns: ObjType[] = [
    {
        title: '开题单号',
        dataIndex: 'task_code',
        width: 120,
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
        render: (text: string, record: ObjType) => {
            return (
                <a
                    onClick={(e) => {
                        e.preventDefault();
                        setAnalyzeAbnormalExamine({
                            disabled: true,
                            proposal_id: record.id,
                        });
                        addTabKeys('analyzeAbnormalExamineDetail');
                    }}
                >
                    {text}
                </a>
            );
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
        title: '异常提交人',
        dataIndex: '',
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
        width: 170,
    },
    {
        title: '异常提交节点',
        dataIndex: '',
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
        width: 170,
    },
    {
        title: '异常提交时间',
        dataIndex: '',
        width: 150,
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
    },
    {
        title: '任务单级别',
        dataIndex: 'task_level',
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
        width: 150,
    },
    {
        title: '分析截止日期',
        dataIndex: 'analysis_finish_time',
        props: {
            tableName: 'o_proposalanalysis',
            singleSearch: true,
        },
        width: 160,
    },
    {
        title: '分析类型',
        dataIndex: 'analysis_type',
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
        width: 120,
    },
    {
        title: '合同编号',
        dataIndex: 'contract_num',
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
        width: 120,
    },
    {
        title: '客户姓名',
        dataIndex: 'customer_name',
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
        width: 120,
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
    // {
    //   title: "销售区域",
    //   dataIndex: "node_flow",
    //   props: {
    //     tableName: "o_proposaltask",
    //     singleSearch: true,
    //   },
    //   width: 120,
    // },
    {
        title: '产品名称',
        dataIndex: 'name_cn',
        props: {
            tableName: 'm_product',
            singleSearch: true,
        },
        width: 120,
    },
    {
        title: '技术支持',
        dataIndex: 'support_man',
        props: {
            tableName: 'o_proposaltask',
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
