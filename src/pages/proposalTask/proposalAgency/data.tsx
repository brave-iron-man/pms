import { tabsStore, proposalManageStore } from '@/stores';

const { addTabKeys } = tabsStore;
const { setProposalAgency } = proposalManageStore;

export const columns = (tab: string, refreshList?: () => void): any => {
    const waitSubmitColumn = [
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
                            setProposalAgency({
                                list: refreshList,
                                web_operate_type: 1,
                                proposalId: record.id,
                                disabled: tab !== '1',
                                isRedo: record.task_code.includes('-'),
                            });
                            setTimeout(() => addTabKeys('proposalAgencyDetail'));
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
                singleSearch: true,
            },
        },
        {
            title: '重开类型',
            dataIndex: 'dept_name',
            width: 120,
            // props: {
            //   tableName: "p_cancelverification",
            //   singleSearch: true,
            // },
        },
        {
            title: '合同编号',
            dataIndex: 'contract_num',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 170,
        },
        {
            title: '子项目编号',
            dataIndex: 'sub_project_code',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 170,
        },
        {
            title: '合同名称',
            dataIndex: 'name_cn',
            width: 150,
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
        },
        {
            title: '客户姓名',
            dataIndex: 'customer_name',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 170,
        },
        {
            title: '销售姓名',
            dataIndex: 'sale_man',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 160,
        },
        {
            title: '销售区域',
            // dataIndex: "cancel_amount",
            // props: {
            //   tableName: "p_cancelverification",
            //   singleSearch: true,
            // },
            width: 150,
        },
        {
            title: '开题样本数量',
            dataIndex: 'sample_num',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '是否VIP客户',
            // dataIndex: "is_topspeed",
            // props: {
            //   tableName: "o_proposaltask",
            //   singleSearch: true,
            // },
            width: 170,
        },
        {
            title: '是否极速项目',
            dataIndex: 'is_topspeed',
            render: (data: ObjType) => data?.label,
            props: {
                tableName: 'o_proposaltask',
                checkboxOptions: [
                    {
                        label: '是',
                        value: 1,
                    },
                    {
                        label: '否',
                        value: 0,
                    },
                ],
            },
            width: 170,
        },
        {
            title: '项目状态',
            dataIndex: 'project_status',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 170,
        },
        {
            title: '产品名称',
            dataIndex: 'product_name', // name_cn
            props: {
                tableName: 'm_project',
                singleSearch: true,
            },
            width: 160,
        },
        {
            title: '产品线',
            dataIndex: 'productline_name', // name_cn
            props: {
                tableName: 'm_productline',
                singleSearch: true,
            },
            width: 170,
        },
        {
            title: '节点流向',
            dataIndex: 'node_flow',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '测序策略',
            dataIndex: 'seq_type',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '建库类型/项目类型',
            dataIndex: 'pms_proj_type',
            props: {
                tableName: 'm_project',
                singleSearch: true,
            },
            width: 170,
        },
        {
            title: '任务单类型',
            dataIndex: 'task_type',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 150,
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
            title: '操作人员',
            dataIndex: 'operate_user_name',
            props: {
                tableName: 'pl_operaterecord',
                showTime: true,
            },
            width: 150,
        },
        {
            title: '备注',
            dataIndex: 'operate_remark',
            props: {
                tableName: 'pl_operaterecord',
                showTime: true,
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
            width: 150,
        },
    ];

    return waitSubmitColumn;
};
