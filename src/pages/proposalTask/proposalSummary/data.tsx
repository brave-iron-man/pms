import { Popover } from 'antd';
import { proposalManageStore, tabsStore } from '@/stores';
const { setProposalSummary } = proposalManageStore;
const { addTabKeys } = tabsStore;

export const columns: ObjType[] = [
    {
        title: '开题单号',
        dataIndex: 'task_code',
        width: 120,
        fixed: 'left',
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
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
        width: 150,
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
        width: 120,
        props: {
            tableName: 'o_proposaltask',
            multiSearch: true,
        },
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
        title: '子项目编号',
        dataIndex: 'sub_project_code',
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
        width: 150,
    },
    {
        title: '合同名称',
        dataIndex: 'name_cn',
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
        width: 120,
        render: (text: string) => {
            return (
                <Popover content={text}>
                    <div
                        style={{
                            width: 120,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        {text}
                    </div>
                </Popover>
            );
        },
    },
    {
        title: '开题金额',
        dataIndex: 'actual_total_proposal_amount',
        width: 150,
        props: {
            tableName: 'o_proposaltask',
            rangeSearch: true,
        },
    },
    {
        title: '客户名称',
        dataIndex: 'customer_name',
        width: 120,
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
        render: (text: string) => {
            return (
                <Popover content={text}>
                    <div
                        style={{
                            width: 120,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        {text}
                    </div>
                </Popover>
            );
        },
    },
    {
        title: '销售名称',
        dataIndex: 'sale_man',
        props: {
            tableName: 'm_contract',
            singleSearch: true,
        },
        width: 120,
        render: (text: string) => {
            return (
                <Popover content={text}>
                    <div
                        style={{
                            width: 120,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        {text}
                    </div>
                </Popover>
            );
        },
    },
    {
        title: '销售区域',
        dataIndex: 'sale_dept',
        width: 120,
    },
    {
        title: '开题样本数量',
        dataIndex: 'sample_num',
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
        width: 150,
        render: (text: string) => {
            return (
                <Popover content={text}>
                    <div
                        style={{
                            width: 140,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        {text}
                    </div>
                </Popover>
            );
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
        render: (text: string) => {
            return (
                <Popover content={text}>
                    <div
                        style={{
                            width: 150,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        {text}
                    </div>
                </Popover>
            );
        },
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
        width: 120,
        render: (data: ObjType) => {
            return (
                <Popover content={data?.label || ''}>
                    <div
                        style={{
                            width: 120,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        {data?.label || ''}
                    </div>
                </Popover>
            );
        },
    },
    {
        title: '产品名称',
        dataIndex: 'product_name', // name_cn
        props: {
            tableName: 'm_project',
            singleSearch: true,
        },
        width: 120,
        render: (text: string) => {
            return (
                <Popover content={text}>
                    <div
                        style={{
                            width: 120,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        {text}
                    </div>
                </Popover>
            );
        },
    },
    {
        title: '产品线',
        dataIndex: 'productline_name', // name_cn
        props: {
            tableName: 'm_productline',
            singleSearch: true,
        },
        width: 130,
        render: (text: string) => {
            return (
                <Popover content={text}>
                    <div
                        style={{
                            width: 120,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        {text}
                    </div>
                </Popover>
            );
        },
    },
    {
        title: '节点流向',
        dataIndex: 'node_flow',
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
        width: 120,
        render: (data: ObjType) => (
            <Popover content={data?.label || ''}>
                <div
                    style={{
                        width: 120,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                    }}
                >
                    {data?.label || ''}
                </div>
            </Popover>
        ),
    },
    {
        title: '测序策略',
        dataIndex: 'seq_name',
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
        width: 120,
        render: (text: string) => {
            return (
                <Popover content={text || ''}>
                    <div
                        style={{
                            width: 120,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        {text || ''}
                    </div>
                </Popover>
            );
        },
    },
    {
        title: '建库类型/项目类型',
        dataIndex: 'pms_proj_type_dict',
        width: 180,
        render: (text: string) => {
            return (
                <Popover content={text || ''}>
                    <div
                        style={{
                            width: 160,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        {text || ''}
                    </div>
                </Popover>
            );
        },
    },
    {
        title: '任务单类型',
        dataIndex: 'task_type',
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
        width: 140,
        render: (text: string) => {
            return (
                <Popover content={text || ''}>
                    <div
                        style={{
                            width: 120,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        {text || ''}
                    </div>
                </Popover>
            );
        },
    },
    {
        title: '分析类型',
        dataIndex: 'analysis_type',
        props: {
            tableName: 'm_product_relation',
            singleSearch: true,
        },
        width: 120,
        render: (data: ObjType) => {
            return (
                <Popover content={data?.label || ''}>
                    <div
                        style={{
                            width: 120,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        {data?.label || ''}
                    </div>
                </Popover>
            );
        },
    },
    {
        title: '操作人员',
        dataIndex: 'operate_user_name',
        props: {
            tableName: 'pl_operaterecord',
            singleSearch: true,
        },
        width: 120,
        render: (text: string) => {
            return (
                <Popover content={text}>
                    <div
                        style={{
                            width: 120,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        {text}
                    </div>
                </Popover>
            );
        },
    },
    {
        title: '备注',
        dataIndex: 'remark',
        props: {
            tableName: 'pl_operaterecord',
            singleSearch: true,
        },
        width: 120,
        render: (text: string) => {
            return (
                <Popover content={text}>
                    <div
                        style={{
                            width: 120,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        {text}
                    </div>
                </Popover>
            );
        },
    },
    {
        title: '操作时间',
        dataIndex: 'operate_time',
        fixed: 'right',
        props: {
            tableName: 'pl_operaterecord',
            showTime: true,
        },
        width: 140,
        render: (text: string) => {
            return (
                <Popover content={text}>
                    <div
                        style={{
                            width: 140,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        {text}
                    </div>
                </Popover>
            );
        },
    },
];
