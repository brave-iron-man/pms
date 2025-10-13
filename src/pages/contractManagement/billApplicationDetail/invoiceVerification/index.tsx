import React, { useEffect, useMemo, useState } from 'react';
import { Table, TableProps } from 'antd';
import { BaseButton } from '@/uiComponents';
import { EditableRow, EditableCell } from '../editableModule';
import '../styles/edittable.scss';
import ButtonModalPool from '../buttonModalPool';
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
            title: '发票申请单号',
            dataIndex: 'apply_no',
            width: 120,
            editable: true,
        },
        {
            title: '发票申请人',
            dataIndex: 'apply_username',
            editable: true,
        },
        {
            title: '发票所有人',
            dataIndex: 'own_username',
            editable: true,
        },
        {
            title: '所属大区',
            dataIndex: 'customer_unit',
            editable: true,
        },
        {
            title: '所属区域',
            dataIndex: 'project_group',
            editable: true,
        },
        {
            title: '发票号',
            dataIndex: 'invoice_no',
            editable: true,
        },
        {
            title: '开票日期',
            dataIndex: 'invoice_date',
            editable: true,
        },
        {
            title: '开票抬头',
            dataIndex: 'header',
            editable: true,
        },
        {
            title: '发票类型',
            dataIndex: 'type',
            editable: true,
        },
        {
            title: '税率',
            dataIndex: 'tax_rate',
            editable: true,
        },
        {
            title: '价税合计',
            dataIndex: 'total_amount',
            editable: true,
        },
        {
            title: '红蓝子',
            dataIndex: 'red_blue_letter',
            editable: true,
        },
        {
            title: '发票状态',
            dataIndex: 'contract_amount',
            editable: true,
        },
        {
            title: '发票账龄',
            dataIndex: 'invoice_age',
            editable: true,
        },
        {
            title: '已核销金额',
            dataIndex: 'verification_amount',
            editable: true,
        },
        {
            title: '应收余额',
            dataIndex: 'rec_amount',
            editable: true,
        },
    ];

    const handleSave = (row: ObjType) => {
        const newData = [...dataSource];
        const index = newData.findIndex((item) => row.id === item.id);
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
        setDataSource(resultList.invoiceInfo);
    }, [resultList]);

    return (
        <div style={{ padding: '16px' }}>
            <ButtonModalPool restData={restRows} setVaule={setDataSource} defaultColumns={defaultColumns} />
            <BaseButton type="danger" icon={'icon-del1'} style={{ marginBottom: '16px' }} onClick={handleDelete}>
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
