import React, { useEffect, useMemo, useState } from 'react';
import { Table } from 'antd';
import { BaseButton } from '@/uiComponents';
import { EditableRow, EditableCell } from '../editableModule';
import ButtonModalPool from '../buttonModalPool';
import '../styles/edittable.scss';
import { TableRowSelection } from 'antd/es/table/interface';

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
    const [restRows, setRestRows] = useState<ObjType[]>([]);
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
        page: 1,
        size: 10,
    });

    const handleDelete = () => {
        const newData = dataSource.filter((item) => !selectedRowKeys.includes(item.id));
        const restData = dataSource.filter((item) => selectedRowKeys.includes(item.id));
        setDataSource(newData);
        setRestRows(restData);
    };

    const defaultColumns: ObjType[] = [
        {
            title: '任务单状态',
            dataIndex: 'apply_no',
            width: 120,
            editable: true,
        },
        {
            title: '子项目编号',
            dataIndex: 'sub_project_code',
            editable: true,
        },
        {
            title: '开题单号',
            dataIndex: 'task_code',
            editable: true,
        },
        {
            title: '开题单类型',
            dataIndex: 'customer_unit',
            editable: true,
        },
        {
            title: '开题样本数量',
            dataIndex: 'project_group',
            editable: true,
        },
        {
            title: '开题金额',
            dataIndex: 'proposal_amount',
            editable: true,
        },
        {
            title: '测序平台',
            dataIndex: 'invoice_date',
            editable: true,
        },
        {
            title: '入库单号',
            dataIndex: 'storage_codes',
            editable: true,
        },
        {
            title: '收样日期',
            dataIndex: 'type',
            editable: true,
        },
        {
            title: '开题日期',
            dataIndex: 'proposal_time',
            editable: true,
        },
        {
            title: '结题日期',
            dataIndex: 'total_amount',
            editable: true,
        },
        {
            title: '结题金额',
            dataIndex: 'proposal_amount',
            editable: true,
        },
        {
            title: '结题核销金额',
            dataIndex: 'verify_amt',
            editable: true,
        },
        {
            title: '结题应收金额',
            dataIndex: 'rec_amt',
            editable: true,
        },
        {
            title: '应收账龄',
            dataIndex: 'first_payment_amount',
            editable: true,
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

    const tableSelect: TableRowSelection<ObjType>['onChange'] = (newSelectedRowKeys) => {
        setSelectedRowKeys(newSelectedRowKeys);
    };

    const tableChange = (page: number, size: number) => {
        setPagesObj({ page, size });
    };

    useEffect(() => {
        setDataSource(resultList.proposalTaskInfo);
    }, [resultList]);

    return (
        <div style={{ padding: '16px' }}>
            <ButtonModalPool defaultColumns={defaultColumns} restData={restRows} setVaule={setDataSource} />
            <BaseButton type={'danger'} style={{ marginBottom: '16px' }} onClick={handleDelete}>
                删除
            </BaseButton>
            <Table<ObjType>
                components={{
                    body: {
                        row: EditableRow,
                        cell: EditableCell,
                    },
                }}
                rowClassName={() => 'editable-row'}
                bordered
                dataSource={dataSource}
                scroll={{ x: 600 }}
                rowKey={'id'}
                rowSelection={{
                    selectedRowKeys: selectedRowKeys,
                    onChange: tableSelect,
                }}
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
