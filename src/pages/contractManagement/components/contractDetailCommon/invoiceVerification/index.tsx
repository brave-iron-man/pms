import React, { useEffect, useMemo, useState, useRef } from 'react';
import { Table } from 'antd';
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
        setDataSource(resultList.writeOffs);
    }, [resultList]);

    useEffect(() => {
        let filteredInvoices = resultList.writeOffs;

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

    const defaultColumns: ObjType[] = [
        {
            title: '核销单号',
            dataIndex: 'writeOffOrderNumber',
            width: 120,
            align: 'center',
            fixed: 'left',
            ...getColumnSearchProps('writeOffOrderNumber', searchData, setSearchData, searchInputRef),
        },
        {
            title: '合同编号',
            dataIndex: 'contractCode',
            width: 140,
            align: 'center',
        },
        {
            title: '合同生效日期',
            dataIndex: 'effectiveDate',
            width: 140,
            align: 'center',
        },
        {
            title: '合同状态',
            dataIndex: 'contractStatus',
            width: 140,
            align: 'center',
        },
        {
            title: '合同类型',
            dataIndex: 'contractType',
            width: 140,
            align: 'center',
        },
        {
            title: '客户单位名称',
            dataIndex: 'customerUnit',
            width: 140,
            align: 'center',
        },
        {
            title: '客户单位类型',
            dataIndex: 'customerUnitType',
            width: 140,
            align: 'center',
        },
        {
            title: '课题组负责人',
            dataIndex: 'researchGroupLeader',
            width: 140,
            align: 'center',
        },
        {
            title: '客户姓名',
            dataIndex: 'customerName',
            width: 140,
            align: 'center',
        },
        {
            title: '客户电话',
            dataIndex: 'customerPhone',
            width: 140,
            align: 'center',
        },
        {
            title: '客户邮箱',
            dataIndex: 'customerEmail',
            width: 140,
            align: 'center',
        },
        {
            title: '销售部门',
            dataIndex: 'salesDepartment',
            width: 140,
            align: 'center',
        },
        {
            title: '发票所有人',
            dataIndex: 'invoiceOwner',
            width: 140,
            align: 'center',
        },
        {
            title: '发票号',
            dataIndex: 'invoiceNumber',
            width: 140,
            align: 'center',
        },
        {
            title: '开票日期',
            dataIndex: 'invoiceDate',
            width: 140,
            align: 'center',
        },
        {
            title: '开票单位',
            dataIndex: 'issuingUnit',
            width: 140,
            align: 'center',
        },
        {
            title: '开票抬头',
            dataIndex: 'invoiceTitle',
            width: 140,
            align: 'center',
        },
        {
            title: '核销所有人',
            dataIndex: 'writeOffOwner',
            width: 140,
            align: 'center',
        },
        {
            title: '核销日期',
            dataIndex: 'writeOffDate',
            width: 140,
            align: 'center',
        },
        {
            title: '发票金额',
            dataIndex: 'invoiceAmount',
            width: 140,
            align: 'center',
        },
        {
            title: '核销金额',
            dataIndex: 'writeOffAmount',
            width: 140,
            align: 'center',
        },
    ];

    const columns: any = useMemo(() => {
        defaultColumns.unshift({
            title: '序号',
            width: 50,
            align: 'center',
            fixed: 'left',
            render: (_: number, record: any, index: number) => pagesObj?.size! * (pagesObj?.page! - 1) + index + 1,
        });
        return defaultColumns;
    }, [pagesObj, defaultColumns]);

    const tableChange = (page: number, size: number) => {
        setPagesObj({ page, size });
    };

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
