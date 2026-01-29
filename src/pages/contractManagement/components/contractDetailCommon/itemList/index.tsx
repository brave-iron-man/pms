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
    const { resultList } = props;
    const [dataSource, setDataSource] = useState<ObjType[]>([]);
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
        page: 1,
        size: 10,
    });

    const [searchData, setSearchData] = useState<any>({});
    const searchInputRef = useRef<InputRef>(null);
    const IndexRef = useRef<number>(0);

    useEffect(() => {
        setDataSource(resultList.projects);
    }, [resultList]);

    useEffect(() => {
        let filteredInvoices = resultList.projects;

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
            title: '子项目编号',
            dataIndex: 'subProjectCode',
            width: 160,
            ...getColumnSearchProps('subProjectCode', searchData, setSearchData, searchInputRef),
        },

        {
            title: '创建日期',
            dataIndex: 'createDate',
            width: 150,
        },
        {
            title: '产品名称',
            dataIndex: 'productName',
            width: 160,
        },
        {
            title: '产品类型',
            dataIndex: 'productType',
            width: 140,
        },
        {
            title: '产品线名称',
            dataIndex: 'productLineName',
            width: 140,
        },
        {
            title: '价格区间',
            dataIndex: 'priceSection',
            width: 140,
        },
        {
            title: '提成系数',
            dataIndex: 'commissionRate',
            width: 140,
        },
        {
            title: '样本单价',
            dataIndex: 'samplePrice',
            width: 140,
        },
        {
            title: '样本个数',
            dataIndex: 'sampleCount',
            width: 140,
        },
        {
            title: '子项目金额',
            dataIndex: 'subProjectAmount',
            width: 140,
        },
        {
            title: '合同编号',
            dataIndex: 'contractCode',
            width: 160,
        },
        {
            title: '合同生效日期',
            dataIndex: 'effectiveDate',
            width: 140,
        },
        {
            title: '合同类型',
            dataIndex: 'contractType',
            width: 160,
        },
        {
            title: '客户单位',
            dataIndex: 'customerUnit',
            width: 160,
        },
        {
            title: '客户单位类型',
            dataIndex: 'customerUnitType',
            width: 160,
        },
        {
            title: '课题组负责人',
            dataIndex: 'researchGroupLeader',
            width: 140,
        },
        {
            title: '客户姓名',
            dataIndex: 'customerName',
            width: 150,
        },
        {
            title: '客户电话',
            dataIndex: 'customerPhone',
            width: 150,
        },
        {
            title: '客户邮箱',
            dataIndex: 'customerEmail',
            width: 150,
        },
        {
            title: '乙方单位',
            dataIndex: 'partyBCompany',
            width: 150,
        },
        {
            title: '销售姓名',
            dataIndex: 'salesName',
            width: 150,
        },
        {
            title: '销售部门',
            dataIndex: 'salesDepartment',
            width: 150,
        },
    ];

    const columns: any = useMemo(() => {
        defaultColumns.unshift({
            title: '序号',
            width: 50,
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
                rowKey={() => ++IndexRef.current}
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
