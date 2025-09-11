import { tabsStore, writeOffManageStore, proposalManageStore } from '@/stores';

const { addTabKeys } = tabsStore;
const { setReverseWriteOffApplyDetail } = writeOffManageStore;
const { setProjectProposal } = proposalManageStore;

export const columns = (tab: string): any => {
    const waitProposalColumn = [
        {
            title: '入库单号',
            dataIndex: 'storage_code',
            width: 120,
            props: {
                tableName: 'l_sampleorder',
                singleSearch: true,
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
            width: 450,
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
                tableName: 'l_sampleorder',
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
            title: '销售区域',
            // dataIndex: "name_cn",
            // props: {
            //   tableName: "m_contact",
            //   singleSearch: true,
            // },
            width: 120,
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
            dataIndex: 'insert_time',
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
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
            width: 120,
        },
        {
            title: '产品线',
            dataIndex: 'productline_name', // name_cn
            props: {
                tableName: 'm_productline',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '订单类型',
            dataIndex: 'order_type',
            props: {
                tableName: 'l_sampleorder',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '实验平台',
            dataIndex: 'seq_machine',
            props: {
                tableName: 'm_product',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '测序策略',
            dataIndex: 'seq_type',
            props: {
                tableName: 'm_product',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '建库类型/项目类型',
            dataIndex: 'pms_proj_type',
            props: {
                tableName: 'm_product',
                singleSearch: true,
            },
            width: 190,
        },
        {
            title: '分析类型',
            dataIndex: 'analysis_type',
            props: {
                tableName: 'm_product',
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
                singleSearch: true,
            },
            width: 120,
        },
    ];

    const proposaledColumn = [
        {
            title: '入库单号',
            dataIndex: 'storage_code',
            width: 120,
            props: {
                tableName: 'l_sampleorder',
                singleSearch: true,
            },
            render: (text: string, record: ObjType) => {
                return (
                    <a
                        onClick={(e) => {
                            e.preventDefault();
                            setReverseWriteOffApplyDetail({
                                ids: [record.id],
                                type: tab === '1' ? 'edit' : 'view',
                            });
                            setTimeout(() => addTabKeys('reverseWriteOffApplyDetail'));
                        }}
                    >
                        {text}
                    </a>
                );
            },
        },
        {
            title: '开题单号',
            dataIndex: 'proposal_codes',
            width: 120,
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
            render: (text: string, record: ObjType) => {
                const codes = text?.split(';') || [];
                const ids = record.proposal_ids?.split(';') || [];
                return (
                    <>
                        {codes.map((item, i) => (
                            <>
                                <a
                                    key={item}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setProjectProposal({
                                            disabled: true,
                                            proposalId: ids[i],
                                        });
                                        setTimeout(() => addTabKeys('projectProposalDetail'));
                                    }}
                                >
                                    {item}
                                </a>
                                {codes.length - 1 === i ? '' : ';'}
                            </>
                        ))}
                    </>
                );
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
                tableName: 'l_sampleorder',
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
            title: '销售区域',
            // dataIndex: "name_cn",
            // props: {
            //   tableName: "m_contact",
            //   singleSearch: true,
            // },
            width: 120,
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
                tableName: 'o_ordertask',
                singleSearch: true,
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
            width: 170,
        },
        {
            title: '产品线',
            dataIndex: 'productline_name', // name_cn
            props: {
                tableName: 'm_productline',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '订单类型',
            dataIndex: 'order_type',
            props: {
                tableName: 'l_sampleorder',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '实验平台',
            dataIndex: 'seq_machine',
            props: {
                tableName: 'm_product',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '测序策略',
            dataIndex: 'seq_type',
            props: {
                tableName: 'm_product',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '建库类型/项目类型',
            dataIndex: 'pms_proj_type',
            props: {
                tableName: 'm_product',
                singleSearch: true,
            },
            width: 190,
        },
        {
            title: '分析类型',
            dataIndex: 'analysis_type',
            props: {
                tableName: 'm_product',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '操作人员',
            dataIndex: 'update_username',
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '备注',
            dataIndex: 'remark',
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '操作时间',
            dataIndex: 'update_time',
            props: {
                tableName: 'o_ordertask',
                showTime: true,
            },
            width: 120,
        },
    ];

    const COLUMN_MAP: Record<string, any> = {
        '1': waitProposalColumn,
        '2': proposaledColumn,
    };

    if (COLUMN_MAP[tab]) {
        return COLUMN_MAP[tab];
    }

    return waitProposalColumn;
};
