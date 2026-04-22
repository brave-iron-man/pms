import {Popover} from 'antd';
import {proposalManageStore, tabsStore} from '@/stores';

const {setProposalSummary} = proposalManageStore;
const {addTabKeys} = tabsStore;

// 注意：此列表被 outsourceProposalSummary/data 文件引用，修改字段时请注意
export const columns: ObjType[] = [
    {
        title: '开题单号',
        dataIndex: 'task_code',
        width: 180,
        fixed: 'left',
        props: {
            tableName: 'o_proposaltask',
            batchSearch: true,
        },
        render: (text: string, record: ObjType) => {
            return (
                <a
                    onClick={(e) => {
                        e.preventDefault();
                        setProposalSummary({
                            disabled: true,
                            proposal_id: record.id,
                            // isRedo: ['重生产', '重结算'].includes(record.exception_type),
                        });
                        addTabKeys('proposalSummaryDetail');
                    }}
                >
                    {text}
                </a>
            );
        },
    },
    {
        title: '实际开题总金额',
        dataIndex: 'actual_total_proposal_amount',
        width: 180,
        props: {
            tableName: 'o_proposaltask',
            rangeSearch: true,
        },
    },
    {
        title: '开题时间',
        dataIndex: 'proposal_time',
        props: {
            tableName: 'o_proposaltask',
            showTime: true,
        },
        width: 180,
    },
    {
        // TODO：暂不支持搜索
        title: '项目整体周期',
        dataIndex: 'overall_project_cycle',
        width: 180,
        // props: {
        //     tableName: 'o_proposaltask',
        //     singleSearch: true,
        //     searchValueType: 'number',
        // },
    },
    {
        title: '项目截止时间',
        dataIndex: 'analysis_check_finish_time',
        width: 180,
        props: {
            tableName: 'o_proposalanalysis',
            showTime: true,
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
        title: '合同编号',
        dataIndex: 'contract_num',
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
        width: 180,
    },
    {
        title: '子项目编号',
        dataIndex: 'sub_project_code',
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
        width: 180,
    },
    {
        title: '合同名称',
        dataIndex: 'name_cn',
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
        width: 260,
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
        title: '开题样本数量',
        dataIndex: 'sample_num',
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
        width: 180,
    },
    {
        title: '任务单级别',
        dataIndex: 'task_level',
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
        width: 180,
    },
    {
        title: '项目状态',
        dataIndex: 'project_status',
        props: {
            tableName: 'o_proposaltask',
            checkboxOptions: [
                {
                    label: '入库中',
                    value: 0,
                },
                {
                    label: '预实验中',
                    value: 1,
                },
                {
                    label: '待启动',
                    value: 2,
                },
                {
                    label: '建库中',
                    value: 3,
                },
                {
                    label: '上机中',
                    value: 4,
                },
                {
                    label: '实验数据质控中',
                    value: 5,
                },
                {
                    label: '待提交分组表',
                    value: 6,
                },
                {
                    label: '分析中',
                    value: 7,
                },
                {
                    label: '分析审核中',
                    value: 8,
                },
                {
                    label: '已结题',
                    value: 9,
                },
                {
                    label: '待结算',
                    value: 10,
                },
                {
                    label: '待交付',
                    value: 11,
                },
                {
                    label: '待交付原始数据',
                    value: 12,
                },
                {
                    label: '已交付',
                    value: 13,
                },
                {
                    label: '已归档',
                    value: 14,
                },
            ],
        },
        width: 180,
    },
    {
        title: '产品名称',
        dataIndex: 'product_name', // name_cn
        props: {
            tableName: 'm_project',
            singleSearch: true,
        },
        width: 260,
    },
    {
        title: '产品线',
        dataIndex: 'productline_name', // name_cn
        props: {
            tableName: 'm_productline',
            singleSearch: true,
        },
        width: 180,
    },
    {
        title: '节点流向',
        dataIndex: 'node_flow',
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
        width: 180,
    },
    {
        title: '测序策略',
        dataIndex: 'seq_name',
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
        width: 180,
    },
    {
        title: '建库类型/项目类型',
        dataIndex: 'project_type',
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
        width: 190,
    },
    {
        title: '任务单类型',
        dataIndex: 'task_type',
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
        width: 180,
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
        dataIndex: 'remark',
        props: {
            tableName: 'pl_operaterecord',
            singleSearch: true,
        },
        width: 180,
    },
    {
        title: '操作时间',
        dataIndex: 'operate_time',
        fixed: 'right',
        props: {
            tableName: 'pl_operaterecord',
            showTime: true,
        },
        width: 180,
    },
];
