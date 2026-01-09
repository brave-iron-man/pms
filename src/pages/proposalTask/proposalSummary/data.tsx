import { Popover } from 'antd';
import { proposalManageStore, tabsStore } from '@/stores';
const { setProposalSummary } = proposalManageStore;
const { addTabKeys } = tabsStore;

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
            tableName: 'o_proposaltask',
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
        title: '开题样本数量',
        dataIndex: 'sample_num',
        props: {
            tableName: 'o_proposaltask',
            singleSearch: true,
        },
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
        title: '是否极速项目',
        dataIndex: 'is_topspeed',
        props: {
            tableName: 'o_proposaltask',
            checkboxOptions: [
                { value: '1', label: '是' },
                { value: '-1', label: '否' },
            ],
        },
        render: (text: string) => {
            return (
                <Popover content={text === '1' ? '是' : '否'}>
                    <div
                        style={{
                            width: 150,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        {text === '1' ? '是' : '否'}
                    </div>
                </Popover>
            );
        },
        width: 150,
    },
    {
        title: '项目状态',
        dataIndex: 'project_status',
        props: {
            tableName: 'o_proposaltask',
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
        dataIndex: 'seq_type',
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
        dataIndex: 'pms_proj_type',
        props: {
            tableName: 'm_project',
            singleSearch: true,
        },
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
            tableName: 'm_product',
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
];
