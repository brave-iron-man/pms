import { tabsStore, proposalManageStore } from '@/stores';
import { Popover } from 'antd';
const { addTabKeys } = tabsStore;
const { setProposalAgency } = proposalManageStore;

export const columns = (tab: string, refreshList?: () => void): any => {
    const waitSubmitColumn = [
        {
            title: '开题单号',
            dataIndex: 'task_code',
            width: 150,
            fixed: 'left',
            props: {
                tableName: 'o_proposaltask',
                batchSearch: true,
            },
            render: (text: string, record: ObjType) => {
                return (
                    <Popover content={text} trigger="hover">
                        <a
                            onClick={(e) => {
                                e.preventDefault();
                                setProposalAgency({
                                    list: refreshList,
                                    web_operate_type: 1,
                                    proposal_id: record.id,
                                    disabled: tab !== '1',
                                    // 重生产、重结算（重开题是正常的单子）
                                    // isRedo: record.exception_type === '重生产' || record.exception_type === '重结算',
                                });
                                setTimeout(() => addTabKeys('proposalAgencyDetail'));
                            }}
                        >
                            {text}
                        </a>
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
        },
        {
            title: '入库单号',
            dataIndex: 'storage_codes',
            width: 140,
            props: {
                tableName: 'o_proposaltask',
                batchSearch: true,
            },
        },
        {
            title: '异常类型',
            dataIndex: 'exception_type',
            width: 120,
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
        },
        {
            title: '合同编号',
            dataIndex: 'contract_num',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 170,
            // render: (text: string) => {
            //     return (
            //         <Popover content={text} trigger="hover">
            //             {text}
            //         </Popover>
            //     );
            // },
        },
        {
            title: '子项目编号',
            dataIndex: 'sub_project_code',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 170,
            // render: (text: string) => {
            //     return (
            //         <Popover content={text} trigger="hover">
            //             {text}
            //         </Popover>
            //     );
            // },
        },
        {
            title: '合同名称',
            dataIndex: 'name_cn',
            width: 260,
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            // render: (text: string) => {
            //     return (
            //         <Popover content={text} trigger="hover">
            //             {text}
            //         </Popover>
            //     );
            // },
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
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 160,
        },
        {
            title: '销售部门',
            dataIndex: 'sale_dept',
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 160,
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
        // {
        //   title: "是否VIP客户",
        //   dataIndex: "is_topspeed",
        //   props: {
        //     tableName: "o_proposaltask",
        //     singleSearch: true,
        //   },
        //   width: 170,
        // },
        // {
        //     title: '是否极速项目',
        //     dataIndex: 'is_topspeed',
        //     props: {
        //         tableName: 'o_proposaltask',
        //         singleSearch: true,
        //     },
        //     width: 170,
        //     render: (text: number) => {
        //         return text === 1 ? '是' : '否';
        //     },
        // },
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
            width: 170,
            render: (data: ObjType) => data?.label,
        },
        {
            title: '产品名称',
            dataIndex: 'product_name', // name_cn
            props: {
                tableName: 'm_project',
                singleSearch: true,
            },
            width: 260,
            // render: (text: string) => {
            //     return (
            //         <Popover content={text} trigger="hover">
            //             {text}
            //         </Popover>
            //     );
            // },
        },
        {
            title: '产品线',
            dataIndex: 'productline_name', // name_cn
            props: {
                tableName: 'm_productline',
                singleSearch: true,
            },
            width: 170,
            // render: (text: string) => {
            //     return (
            //         <Popover content={text} trigger="hover">
            //             {text}
            //         </Popover>
            //     );
            // },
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
            dataIndex: 'seq_name',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 150,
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
            width: 150,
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
            width: 150,
        },
        {
            title: '备注',
            dataIndex: 'operate_remark',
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
            width: 160,
        },
    ];

    return waitSubmitColumn;
};
