import React, { useEffect, useMemo, useState } from 'react';
import { Table } from 'antd';
import '../styles/edittable.scss';

interface ListDataType {
    invoiceInfo: ObjType[];
    contractInfo: ObjType[];
    proposalTaskInfo: ObjType[];
}

interface IProps {
    resultList: ListDataType;
    setResultList: (data: ListDataType) => void;
}

const Index: React.FC<IProps> = (props) => {
    const { resultList } = props;
    const [dataSource, setDataSource] = useState<ObjType[]>([]);
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
        page: 1,
        size: 10,
    });

    const defaultColumns: ObjType[] = [
        {
            title: '开题单号',
            dataIndex: 'task_code',
            fixed: 'left',
            width: 160,
        },
        {
            title: '项目状态',
            dataIndex: 'project_status',
            width: 140,
            render: (data: ObjType) => {
                const NAME_MAP: ObjType = {
                    0: '入库中',
                    1: '预实验中',
                    2: '待启动',
                    3: '建库中',
                    4: '上机中',
                    5: '实验数据质控中',
                    6: '待提交分组表',
                    7: '分析中',
                    8: '分析审核中',
                    9: '已结题',
                    10: '待结算',
                    11: '待交付',
                    12: '待交付原始数据',
                    13: '已交付',
                    14: '已归档',
                };
                return NAME_MAP[data?.value];
            },
        },
        {
            title: '子项目编号',
            dataIndex: 'sub_project_code',
            width: 160,
        },

        {
            title: '开题单类型',
            dataIndex: 'proposal_type',
            width: 150,
        },
        {
            title: '开题样本数量',
            dataIndex: 'sample_num',
            width: 160,
        },
        {
            title: '开题金额',
            dataIndex: 'proposal_amount',
            width: 140,
        },
        {
            title: '测序平台',
            dataIndex: 'seq_machine',
            width: 140,
        },
        {
            title: '入库单号',
            dataIndex: 'storage_codes',
            width: 140,
        },
        {
            title: '收样日期',
            dataIndex: 'collect_date',
            width: 140,
        },
        {
            title: '开题日期',
            dataIndex: 'proposal_time',
            width: 140,
        },
        {
            title: '结题日期',
            dataIndex: 'completion_time',
            width: 140,
        },
        {
            title: '开题金额',
            dataIndex: 'total_proposal_amount',
            width: 140,
        },
        {
            title: '开题预核销金额',
            dataIndex: 'verify_amt',
            width: 160,
        },
        {
            title: '结题金额',
            dataIndex: 'closed_money',
            width: 140,
        },
        {
            title: '结题核销金额',
            dataIndex: 'written_closed_money',
            width: 160,
        },
        {
            title: '开题应收金额',
            dataIndex: 'rec_amt',
            width: 160,
        },
        {
            title: '结题应收金额',
            dataIndex: 'rec_closing_money',
            width: 160,
        },
        {
            title: '应收账龄',
            dataIndex: 'rec_age',
            width: 140,
        },
    ];

    const handleSave = (row: ObjType) => {
        const newData = [...dataSource];
        const index = newData.findIndex((item) => row.key === item.id);
        const item = newData[index];
        newData.splice(index, 1, {
            ...item,
            ...row,
        });
        setDataSource(newData);
    };

    const columns: any = useMemo(() => {
        const columnData = defaultColumns.map((col) => {
            if (!col.editable) {
                return col;
            }
            return {
                ...col,
                onCell: (record: ObjType) => ({
                    record,
                    editable: col.editable,
                    dataIndex: col.dataIndex,
                    title: col.title,
                    handleSave,
                }),
            };
        });
        columnData.unshift({
            title: '序号',
            width: 50,
            render: (_: number, record: any, index: number) => pagesObj?.size! * (pagesObj?.page! - 1) + index + 1,
        });
        return columnData;
    }, [pagesObj, defaultColumns]);

    const tableChange = (page: number, size: number) => {
        setPagesObj({ page, size });
    };

    useEffect(() => {
        setDataSource(resultList.proposalTaskInfo);
    }, [resultList]);

    return (
        <div style={{ padding: '16px' }}>
            <Table<ObjType>
                bordered
                dataSource={dataSource}
                scroll={{ x: 600 }}
                rowKey={'id'}
                pagination={{
                    total: dataSource.length,
                    showTotal: (total) => `共 ${total} 条`,
                    showSizeChanger: true,
                    showQuickJumper: true,
                    pageSizeOptions: ['10', '20', '50', '100'],
                    current: pagesObj.page,
                    pageSize: pagesObj.size,
                    onChange: tableChange,
                }}
                columns={columns}
            />
        </div>
    );
};

export default Index;
