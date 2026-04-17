import { tabsStore, exceptHandingStore } from '@/stores';
const { addTabKeys } = tabsStore;
const { setExperimentAbnormalExamine, setAnalyzeAbnormalExamine } = exceptHandingStore;
const pageMap: ObjType = {
    analyzeAbnormal: {
        detail: 'analyzeAbnormalExamineDetail',
        setState: setAnalyzeAbnormalExamine,
    },
    experimentAbnormal: {
        detail: 'experimentAbnormalExamineDetail',
        setState: setExperimentAbnormalExamine,
    },
};
export const getColumns = (page = 'experimentAbnormal') => {
    return [
        {
            title: '开题单号',
            dataIndex: 'task_code',
            width: 120,
            props: {
                tableName: 'o_proposaltask',
                batchSearch: true,
            },
            render: (text: string, record: ObjType) => {
                return (
                    <a
                        onClick={(e) => {
                            e.preventDefault();
                            pageMap[page].setState({
                                disabled: true,
                                proposal_id: record.id,
                            });
                            addTabKeys(pageMap[page].detail);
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
                batchSearch: true,
            },
        },
        {
            title: '异常提交人',
            dataIndex: 'exception_submit_username',
            props: {
                tableName: 'pl_operaterecordextend',
                singleSearch: true,
            },
            width: 170,
        },
        {
            title: '异常提交节点',
            dataIndex: 'exception_submit_node',
            props: {
                tableName: 'pl_operaterecordextend',
                singleSearch: true,
            },
            width: 170,
        },
        {
            title: '异常提交时间',
            dataIndex: 'exception_submit_time',
            width: 150,
            props: {
                tableName: 'pl_operaterecordextend',
                showTime: true,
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
                showTime: true,
            },
            width: 160,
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
            dataIndex: 'name_cn',
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '销售姓名',
            dataIndex: 'sale_man',
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '销售部门',
            dataIndex: 'sales_department',
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 120,
        },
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
            width: 180,
        },
    ];
};
