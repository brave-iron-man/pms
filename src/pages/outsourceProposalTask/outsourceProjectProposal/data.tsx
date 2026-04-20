import { columns as baseColumns } from '../../proposalTask/projectProposal/data';

export const columns = (tab: string): any => {

    const baseWaitColumn = baseColumns('1');
    const basePreColumn = baseColumns('3');


    const waitProposalColumn = [

        {
            title: '接收人',
            dataIndex: 'receive_username',
            width: 180,
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
        },
        ...baseWaitColumn.slice(0, 17),
        {
            title: '委外单位',
            dataIndex: 'outsource_unit', // name_cn
            props: {
                tableName: 'm_outsource',
                singleSearch: true,
            },
            width: 220,
        },
        ...baseWaitColumn.slice(-3)  // 取最后3个元素
    ];

    const partProposalColumn = [
            ...waitProposalColumn.slice(0, 3),
            {
                title: '开题单号',
                dataIndex: 'proposal_codes',
                width: 260,
                props: {
                    tableName: 'o_ordertask',
                    batchSearch: true,
                },
            },
            ...waitProposalColumn.slice(3, 11),
            {
                title: '未启动样本数量',
                dataIndex: 'un_proposal_num',
                props: {
                    tableName: 'o_ordertask',
                    singleSearch: true,
                },
                width: 180,
            },
            ...waitProposalColumn.slice(11),
        ]
    ;

    const proposaledColumn = [
        ...partProposalColumn.slice(2, 4),
        ...waitProposalColumn.slice(3, 11),
        {
            title: '开题样本数量',
            dataIndex: 'sample_num',
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
            width: 150,
        },
        ...waitProposalColumn.slice(11),
    ];

    const preProposalColumn = [
        ...basePreColumn.slice(),
    ];

    const stopColumn = [
        ...partProposalColumn.slice(2, 4),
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
