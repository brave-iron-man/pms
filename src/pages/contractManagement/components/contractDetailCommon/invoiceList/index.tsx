import React, { useEffect, useState, useRef } from 'react';
import { Table, TableProps } from 'antd';
import { getColumnSearchProps } from '../utils';
import type { InputRef } from 'antd';
import '../styles/edittable.scss';

interface ListDataType {
    projects: ObjType[];
    invoices: ObjType[];
    writeOffs: ObjType[];
    proposalTasks: ObjType[];
    transferOrders: ObjType[];
}
interface IProps {
    resultList: ListDataType;
    setResultList: (data: ListDataType) => void;
}

type ColumnTypes = Exclude<TableProps<ObjType>['columns'], undefined>;
const Index: React.FC<IProps> = (props) => {
    const { resultList, setResultList } = props;
    const [dataSource, setDataSource] = useState<ObjType[]>([]);
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
        page: 1,
        size: 10,
    });

    const [searchData, setSearchData] = useState<any>({});
    const searchInputRef = useRef<InputRef>(null);

    useEffect(() => {
        let filteredInvoices = resultList.invoices;

        // 遍历searchData的每个字段
        Object.keys(searchData).forEach((key: string) => {
            const searchValue = searchData[key];

            if (searchValue && searchValue.trim() !== '') {
                filteredInvoices = filteredInvoices.filter((item) =>
                    String(item[key]).toLowerCase().includes(String(searchValue).toLowerCase()),
                );
            }
        });

        setDataSource(filteredInvoices);
    }, [resultList, searchData]);

    const defaultColumns: (ColumnTypes[number] & {
        editable?: boolean;
        dataIndex?: string;
    })[] = [
        {
            title: '序号',
            width: 50,
            align: 'center',
            fixed: 'left',
            render: (_: number, record: any, index: number) => pagesObj?.size! * (pagesObj?.page! - 1) + index + 1,
        },
        {
            title: '发票号',
            dataIndex: 'invoiceNumber',
            width: 140,
            align: 'center',
            fixed: 'left',
            ...getColumnSearchProps('invoiceNumber', searchData, setSearchData, searchInputRef),
        },
        {
            title: '申请日期',
            dataIndex: 'applyDate',
            width: 160,
            align: 'center',
        },
        {
            title: '发票申请人',
            dataIndex: 'applicant',
            width: 160,
            align: 'center',
        },
        {
            title: '发票所有人',
            dataIndex: 'invoiceOwner',
            // dataIndex: "recipientUnit",
            width: 140,
            align: 'center',
        },
        {
            title: '发票申请单号',
            dataIndex: 'applyOrderNumber',
            width: 140,
            align: 'center',
        },
        {
            title: '发票状态',
            dataIndex: 'invoiceStatus',
            width: 160,
            align: 'center',
        },
        {
            title: '发票账龄',
            dataIndex: 'agingDays',
            width: 140,
            align: 'center',
        },
        {
            title: '开票日期',
            dataIndex: 'issueDate',
            width: 160,
            align: 'center',
        },
        {
            title: '开票单位',
            dataIndex: 'issuingUnit',
            width: 150,
            align: 'center',
        },
        {
            title: '开票抬头',
            dataIndex: 'invoiceTitle',
            width: 150,
            align: 'center',
        },
        {
            title: '税率',
            dataIndex: 'taxRate',
            width: 140,
            align: 'center',
        },
        {
            title: '不含税金额',
            dataIndex: 'amountExcludingTax',
            width: 140,
            align: 'center',
        },
        {
            title: '税额',
            dataIndex: 'taxAmount',
            width: 150,
            align: 'center',
        },
        {
            title: '价税合计',
            dataIndex: 'totalAmount',
            width: 150,
            align: 'center',
        },
        {
            title: '已核销金额',
            dataIndex: 'writtenOffAmount',
            width: 150,
            align: 'center',
        },
        {
            title: '应收余额',
            dataIndex: 'outstandingAmount',
            width: 140,
            align: 'center',
        },
    ];

    const tableChange = (page: number, size: number) => {
        setPagesObj({ page, size });
    };

    useEffect(() => {
        setDataSource(resultList.invoices);
    }, [resultList]);

    return (
        <div style={{ padding: '16px' }}>
            <Table<ObjType>
                bordered
                dataSource={dataSource}
                scroll={{ x: 600 }}
                rowKey={'id'}
                columns={defaultColumns as ColumnTypes}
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
            />
        </div>
    );
};

export default Index;
