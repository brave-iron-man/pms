import { EyeOutlined } from '@ant-design/icons';
import { columns as baseColumn } from '../outSourceOrderReview/data';

export const columns = (tab: string) => {
    const reviewedColumnsFromBase = baseColumn('2');

    const waitReviewColumn = [
        ...reviewedColumnsFromBase,
    ];

    const reviewedColumn = [
        ...waitReviewColumn.slice(0, 1),
        {
            title: '是否发送邮件',
            dataIndex: 'is_send',
            width: 150,
            props: {
                tableName: 'o_ordertask',
                checkboxOptions: [
                    {
                        value: '1',
                        label: '是',
                    },
                    {
                        value: '-1',
                        label: '否',
                    },
                ],
            },
            render: (num: string) => {
                const NUM_MAP: ObjType = {
                    '1': '是',
                    '-1': '否',
                };
                return NUM_MAP[num];
            },
        },
        {
            title: '质检结果',
            dataIndex: 'result',
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
            width: 170,
        },
        {
            title: '质检完成时间',
            dataIndex: 'operate_time',
            props: {
                tableName: 'pl_operaterecord',
                showTime: true,
            },
            width: 160,
        },
        {
            title: '委外合同号',
            dataIndex: 'out_contract_code',
            props: {
                tableName: 'o_ordertask',
                singleSearch: true,
            },
            width: 180,
        },

        ...waitReviewColumn.slice(1),
    ];

    const stopColumn = [
        ...waitReviewColumn.slice(0, 7),
        {
            title: '终止样本数量',
            dataIndex: 'finish_num',
            props: {
                tableName: 'l_sampleorder',
                singleSearch: true,
            },
            width: 160,
        },
        {
            title: '终止原因',
            dataIndex: 'operate_remark',
            width: 260,
            props: {
                tableName: 'pl_operaterecord',
                singleSearch: true,
            },
        },
        ...waitReviewColumn.slice(7),
    ];

    const COLUMN_MAP: ObjType = {
        '1': waitReviewColumn,
        '2': reviewedColumn,
        '3': stopColumn,
    };

    return COLUMN_MAP[tab] || waitReviewColumn;
};
