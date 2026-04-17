import {Popover} from 'antd';
import {tabsStore, proposalManageStore} from '@/stores';

export const tagLevelMap: ObjType = {
    HIGH: 'red',
    MEDIUM: 'green',
    LOW: 'black',
};
export const columns = (tab: string): any => {
    const {addTabKeys} = tabsStore;
    const {setProposalAgency} = proposalManageStore;
    const waitProposalColumn = [
        {
            title: '标签',
            dataIndex: 'tag_content',
            width: 140,
            fixed: 'left',
            ellipsis: true,
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
        },
        {
            title: '入库单号',
            dataIndex: 'storage_code',
            width: 140,
            fixed: 'left',
            props: {
                tableName: 'o_ordertask',
                batchSearch: true,
            },
        },
        {
            title: '合同编号',
            dataIndex: 'contract_code',
            width: 140,
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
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
            title: '子项目编号',
            dataIndex: 'project_code',
            props: {
                tableName: 'l_sampleorder',
                singleSearch: true,
            },
            width: 140,
        },
        {
            title: '客户姓名',
            dataIndex: 'customer_name',
            props: {
                tableName: 'm_contact',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '销售姓名',
            dataIndex: 'sale_name',
            width: 120,
            props: {
                tableName: 'l_sampleorder',
                singleSearch: true,
            },
        },
        {
            title: '销售部门',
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
            width: 160,
        },
        {
            title: '质检样本数量',
            dataIndex: 'sample_num',
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
            width: 160,
        },
        {
            title: '质检结果',
            dataIndex: 'result',
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '质检完成时间',
            dataIndex: 'detection_time',
            props: {
                tableName: 'o_ordertask',
                showTime: true,
            },
            width: 160,
        },
        {
            title: '是否VIP客户',
            // dataIndex: "redo_customer_name", // name_cn
            // props: {
            //   tableName: "m_customer2",
            //   singleSearch: true,
            // },
            width: 130,
            render: () => '待定',
        },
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
                    '1': '是',
                    '-1': '否',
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
            width: 140,
        },
        {
            title: '产品线',
            dataIndex: 'productline_name', // name_cn
            props: {
                tableName: 'm_productline',
                singleSearch: true,
            },
            width: 140,
        },
        {
            title: '订单类型',
            dataIndex: 'order_type',
            props: {
                tableName: 'l_sampleorder',
                singleSearch: true,
            },
            width: 120,
            render: (data: ObjType) => data?.label,
        },
        {
            title: '实验平台',
            dataIndex: 'task_platform',
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '测序策略',
            dataIndex: 'seq_type',
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '建库类型/项目类型',
            dataIndex: 'pms_proj_type_dict',
            width: 190,
            render: (data: ObjType) => {
                return <Popover content={data?.label}>{data?.label}</Popover>;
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
            render: (data: ObjType) => data?.label,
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
            width: 160,
        },
    ];

    const partProposalColumn = [
        {
            title: '标签',
            dataIndex: 'tag_content',
            width: 140,
            fixed: 'left',
            ellipsis: true,
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
        },
        {
            title: '入库单号',
            dataIndex: 'storage_code',
            width: 120,
            fixed: 'left',
            props: {
                tableName: 'o_ordertask',
                batchSearch: true,
            },
        },
        {
            title: '开题单号',
            dataIndex: 'proposal_codes',
            width: 350,
            props: {
                tableName: 'o_ordertask',
                batchSearch: true,
            },
        },
        {
            title: '合同编号',
            dataIndex: 'contract_code',
            width: 120,
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
        },
        {
            title: '合同名称',
            dataIndex: 'name_cn',
            width: 140,
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
        },
        {
            title: '子项目编号',
            dataIndex: 'project_code',
            props: {
                tableName: 'l_sampleorder',
                singleSearch: true,
            },
            width: 140,
        },
        {
            title: '客户姓名',
            dataIndex: 'customer_name',
            props: {
                tableName: 'm_contact',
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
            title: '未启动样本数量',
            dataIndex: 'un_proposal_num',
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
            width: 170,
        },
        {
            title: '质检结果',
            dataIndex: 'result',
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '质检完成时间',
            dataIndex: 'insert_time',
            props: {
                tableName: 'detection_time',
                showTime: true,
            },
            width: 160,
        },
        {
            title: '是否VIP客户',
            width: 130,
            render: () => '待定',
        },
        {
            title: '是否极速项目',
            dataIndex: 'is_topspeed',
            props: {
                tableName: 'l_sampleorder',
                singleSearch: true,
            },
            width: 160,
            render: (num: number) => {
                const NAME_MAP: ObjType = {
                    '1': '是',
                    '-1': '否',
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
            width: 190,
        },
        {
            title: '产品线',
            dataIndex: 'productline_name', // name_cn
            props: {
                tableName: 'm_productline',
                singleSearch: true,
            },
            width: 190,
        },
        {
            title: '订单类型',
            dataIndex: 'order_type',
            props: {
                tableName: 'l_sampleorder',
                singleSearch: true,
            },
            width: 120,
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
            dataIndex: 'seq_type',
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
            render: (data: ObjType) => {
                return <Popover content={data?.label}>{data?.label}</Popover>;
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
            render: (data: ObjType) => data?.label,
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
            width: 160,
        },
    ];

    const preProposalColumn = [
        {
            title: '异常类型',
            dataIndex: 'exception_type',
            width: 120,
            fixed: 'left',
            props: {
                tableName: 'p_proposaltodo',
                batchSearch: true,
            },
        },
        {
            title: '合同编号',
            dataIndex: 'contract_num',
            width: 160,
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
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
            title: '入库单号',
            dataIndex: 'storage_codes',
            props: {
                tableName: 'o_proposaltask',
                batchSearch: true,
            },
            width: 160,
        },
        {
            title: '开题单号',
            dataIndex: 'task_code',
            props: {
                tableName: 'o_proposaltask',
                batchSearch: true,
            },
            width: 160,
            render: (text: string, record: ObjType) => {
                return (
                    <Popover content={text} trigger="hover">
                        <a
                            onClick={(e) => {
                                e.preventDefault();
                                setProposalAgency({
                                    list: () => {
                                    },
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
            props: {
                alias: 'name_cn',
                tableName: 'm_contact',
                singleSearch: true,
            },
            width: 150,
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
            title: '项目状态',
            dataIndex: 'project_status',
            width: 150,
        },
        {
            title: '产品名称',
            dataIndex: 'product_name',
            props: {
                tableName: 'm_product',
                alias: 'name_cn',
                singleSearch: true,
            },
            width: 260,
        },
        {
            title: '合同签署方式',
            dataIndex: 'sign_type',
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '返还状态',
            dataIndex: 'return_status',
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '合同金额',
            dataIndex: 'total_amount',
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '总收款金额',
            dataIndex: 'total_collected_amount',
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '子项目金额',
            dataIndex: 'project_price',
            props: {
                tableName: 'm_project',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '开题金额',
            dataIndex: 'proposal_amount',
            props: {
                tableName: 'o_proposaltask',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '开题信用金额',
            dataIndex: 'credit_amount',
            props: {
                tableName: 'o_proposaltask',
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
            width: 150,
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
            title: '处理时间',
            dataIndex: 'deal_time',
            props: {
                tableName: 'p_proposaltodo',
                showTime: true,
            },
            width: 150,
        },
    ];

    const proposaledColumn = [
        {
            title: '入库单号',
            dataIndex: 'storage_code',
            width: 120,
            fixed: 'left',
            props: {
                tableName: 'o_ordertask',
                batchSearch: true,
            },
        },
        {
            title: '开题单号',
            dataIndex: 'proposal_codes',
            width: 350,
            props: {
                tableName: 'o_ordertask',
                batchSearch: true,
            },
        },
        ...waitProposalColumn.slice(2, 10),
        {
            title: '开题样本数量',
            dataIndex: 'sample_num',
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
            width: 150,
        },
        ...waitProposalColumn.slice(10),
    ];

    const stopColumn = [
        ...waitProposalColumn.slice(1, 3),
        {
            title: '终止原因',
            dataIndex: 'operate_remark',
            props: {
                tableName: 'pl_operaterecord',
                singleSearch: true,
            },
            width: 140,
        },
        ...waitProposalColumn.slice(3, 4),
        {
            title: '终止环节',
            dataIndex: 'source_tab_status',
            props: {
                tableName: 'pl_operaterecord',
                checkboxOptions: [
                    {
                        label: '待开题',
                        value: 100,
                    },
                    {
                        label: '部分开题',
                        value: 101,
                    },
                ],
            },
            width: 120,
        },
        ...waitProposalColumn.slice(4, 10),
        {
            title: '终止样本数量',
            dataIndex: 'proposal_finish_num',
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
            width: 150,
        },
        ...waitProposalColumn.slice(10),
    ];

    const COLUMN_MAP: Record<string, any> = {
        '1': waitProposalColumn,
        '2': partProposalColumn,
        '3': preProposalColumn,
        '4': proposaledColumn,
        '5': stopColumn,
    };

    if (COLUMN_MAP[tab]) {
        return COLUMN_MAP[tab];
    }

    return waitProposalColumn;
};
