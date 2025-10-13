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
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
        page: 1,
        size: 10,
    });

    const defaultColumns: ObjType[] = [
        {
            title: '发票申请单号',
            dataIndex: 'apply_no',
            width: 120,
        },
        {
            title: '发票申请人',
            dataIndex: 'apply_username',
        },
        {
            title: '发票所有人',
            dataIndex: 'own_username',
        },
        {
            title: '所属大区',
            dataIndex: 'customer_unit',
        },
        {
            title: '所属区域',
            dataIndex: 'project_group',
        },
        {
            title: '发票号',
            dataIndex: 'invoice_no',
        },
        {
            title: '开票日期',
            dataIndex: 'invoice_date',
        },
        {
            title: '开票抬头',
            dataIndex: 'header',
        },
        {
            title: '发票类型',
            dataIndex: 'type',
        },
        {
            title: '税率',
            dataIndex: 'tax_rate',
        },
        {
            title: '价税合计',
            dataIndex: 'total_amount',
        },
        {
            title: '红蓝子',
            dataIndex: 'red_blue_letter',
        },
        {
            title: '发票状态',
            dataIndex: 'contract_amount',
        },
        {
            title: '发票账龄',
            dataIndex: 'invoice_age',
        },
        {
            title: '已核销金额',
            dataIndex: 'verification_amount',
        },
        {
            title: '应收余额',
            dataIndex: 'rec_amount',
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

    const tableChange = (page: number, size: number) => {
        setPagesObj({ page, size });
    };

    useEffect(() => {
        setDataSource(resultList.invoiceInfo);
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
