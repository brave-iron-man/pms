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
    const { resultList, setResultList } = props;
    const [dataSource, setDataSource] = useState<ObjType[]>([]);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
        page: 1,
        size: 10,
    });

    const defaultColumns: ObjType[] = [
        {
            title: '任务单状态',
            dataIndex: 'apply_no',
            width: 120,
        },
        {
            title: '子项目编号',
            dataIndex: 'sub_project_code',
        },
        {
            title: '开题单号',
            dataIndex: 'task_code',
        },
        {
            title: '开题单类型',
            dataIndex: 'customer_unit',
        },
        {
            title: '开题样本数量',
            dataIndex: 'project_group',
        },
        {
            title: '开题金额',
            dataIndex: 'proposal_amount',
        },
        {
            title: '测序平台',
            dataIndex: 'invoice_date',
        },
        {
            title: '入库单号',
            dataIndex: 'storage_codes',
        },
        {
            title: '收样日期',
            dataIndex: 'type',
        },
        {
            title: '开题日期',
            dataIndex: 'proposal_time',
        },
        {
            title: '结题日期',
            dataIndex: 'total_amount',
        },
        {
            title: '结题金额',
            dataIndex: 'proposal_amount',
        },
        {
            title: '结题核销金额',
            dataIndex: 'verify_amt',
        },
        {
            title: '结题应收金额',
            dataIndex: 'rec_amt',
        },
        {
            title: '应收账龄',
            dataIndex: 'first_payment_amount',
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
