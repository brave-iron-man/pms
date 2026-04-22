import {Popover} from 'antd';
import {tabsStore, proposalManageStore} from '@/stores';
import {EyeOutlined} from "@ant-design/icons";

export const tagLevelMap: ObjType = {
    HIGH: 'red',
    MEDIUM: 'green',
    LOW: 'black',
};

// 注意：此列表被 outsourceProjectProposal/data 文件引用，修改字段时请注意
export const columns = (tab: string): any => {
    const {addTabKeys} = tabsStore;
    const {setProposalAgency} = proposalManageStore;
    const waitProposalColumn = [
        {
            title: '标签',
            dataIndex: 'tag_content',
            width: 180,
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
            width: 180,
            fixed: 'left',
            props: {
                tableName: 'o_ordertask',
                batchSearch: true,
            },
            render: (text: any, record: any) => (
                <div style={{ whiteSpace: 'nowrap' }}>
                    <EyeOutlined
                        onClick={() => window.open(`/pms/orderPreview/${record.order_id}`)}
                        style={{
                            marginRight: 5,
                            color: '#1677ff',
                            cursor: 'pointer',
                            fontSize: 13,
                        }}
                    />
                    {text}
                </div>
            ),
        },
        {
            title: '合同编号',
            dataIndex: 'contract_code',
            width: 180,
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
        },
        {
            title: '合同名称',
            dataIndex: 'name_cn',
            width: 260,
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
        },
        {
            title: '子项目编号',
            dataIndex: 'project_code',
            props: {
                tableName: 'm_project',
                singleSearch: true,
            },
            width: 180,
        },
        {
            title: '客户姓名',
            dataIndex: 'customer_name',
            props: {
                tableName: 'm_contact',
                singleSearch: true,
            },
            width: 180,
        },
        {
            title: '销售姓名',
            dataIndex: 'sale_man',
            width: 180,
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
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
            title: '入库样本数量',
            dataIndex: 'total_num',
            props: {
                tableName: 'l_sampleorder',
                singleSearch: true,
            },
            width: 180,
        },
        {
            title: '质检样本数量',
            dataIndex: 'sample_num',
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
            width: 180,
        },
        {
            title: '质检结果',
            dataIndex: 'result',
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
            width: 180,
        },
        {
            title: '质检完成时间',
            dataIndex: 'detection_time',
            props: {
                tableName: 'o_ordertask',
                showTime: true,
            },
            width: 180,
        },
        {
            title: '是否VIP客户',
            // dataIndex: "redo_customer_name", // name_cn
            // props: {
            //   tableName: "m_customer2",
            //   singleSearch: true,
            // },
            width: 150,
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
            width: 260,
        },
        {
            title: '产品线',
            dataIndex: 'productline_name', // name_cn
            props: {
                tableName: 'm_productline',
                singleSearch: true,
            },
            width: 200,
        },
        {
            title: '订单类型',
            dataIndex: 'order_type',
            props: {
                tableName: 'l_sampleorder',
                singleSearch: true,
            },
            width: 180,
            render: (data: ObjType) => data?.label,
        },
        {
            title: '实验平台',
            dataIndex: 'task_platform',
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
            width: 180,
        },
        {
            title: '测序策略',
            dataIndex: 'seq_type',
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
            width: 180,
        },
        {
            title: '建库类型/项目类型',
            dataIndex: 'pms_proj_type_dict',
            width: 200,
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
            width: 180,
            render: (data: ObjType) => data?.label,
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

    const partProposalColumn = [
            ...waitProposalColumn.slice(0, 2),
            {
                title: '开题单号',
                dataIndex: 'proposal_codes',
                width: 260,
                props: {
                    tableName: 'o_ordertask',
                    batchSearch: true,
                },
            },
            ...waitProposalColumn.slice(2, 10),
            {
                title: '未启动样本数量',
                dataIndex: 'un_proposal_num',
                props: {
                    tableName: 'o_ordertask',
                    singleSearch: true,
                },
                width: 180,
            },
        ...waitProposalColumn.slice(10),
        ]
    ;

    const preProposalColumn = [
        {
            title: '异常类型',
            dataIndex: 'exception_type',
            width: 180,
            fixed: 'left',
            props: {
                tableName: 'p_proposaltodo',
                batchSearch: true,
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
            width: 180,
        },
        {
            title: '开题单号',
            dataIndex: 'task_code',
            props: {
                tableName: 'o_proposaltask',
                batchSearch: true,
            },
            width: 180,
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
            width: 180,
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
            width: 180,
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
            width: 180,
        },
        {
            title: '返还状态',
            dataIndex: 'return_status',
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
            width: 180,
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
            title: '处理时间',
            dataIndex: 'deal_time',
            props: {
                tableName: 'p_proposaltodo',
                showTime: true,
            },
            width: 180,
        },
    ];

    const proposaledColumn = [
        ...partProposalColumn.slice(1, 3),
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
        ...partProposalColumn.slice(1, 3),
        {
            title: '终止样本数量',
            dataIndex: 'proposal_finish_num',
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
            width: 150,
        },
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
            width: 180,
        },
        {
            title: '终止原因',
            dataIndex: 'operate_remark',
            props: {
                tableName: 'pl_operaterecord',
                singleSearch: true,
            },
            width: 260,
        },
        ...proposaledColumn.slice(2),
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
