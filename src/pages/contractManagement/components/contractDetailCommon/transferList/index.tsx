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
        setDataSource(resultList.transferOrders);
    }, [resultList]);

    useEffect(() => {
        let filteredInvoices = resultList.transferOrders;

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
            title: '转款单编号',
            dataIndex: 'transferOrderNumber',
            width: 140,
            align: 'center',
            fixed: 'left',
            ...getColumnSearchProps('transferOrderNumber', searchData, setSearchData, searchInputRef),
        },
        {
            title: '转款单名称',
            dataIndex: 'transferOrderName',
            width: 160,
            align: 'center',
        },
        {
            title: '申请原因',
            dataIndex: 'applyReason',
            width: 160,
            align: 'center',
        },
        {
            title: '商务备注',
            dataIndex: 'businessRemark',
            width: 140,
            align: 'center',
        },
        {
            title: '运营备注',
            dataIndex: 'operationsRemark',
            width: 140,
            align: 'center',
        },
        {
            title: '开题单号',
            dataIndex: 'proposalOrderNumber',
            width: 160,
            align: 'center',
        },
        {
            title: '转借金额',
            dataIndex: 'transferAmount',
            width: 140,
            align: 'center',
        },
        {
            title: '转出合同编号',
            dataIndex: 'outContractCode',
            width: 160,
            align: 'center',
        },
        {
            title: '转出合同生效日期',
            dataIndex: 'outEffectiveDate',
            width: 150,
            align: 'center',
        },
        {
            title: '转出合同类型',
            dataIndex: 'outContractType',
            width: 150,
            align: 'center',
        },
        {
            title: '转出合同客户单位名称',
            dataIndex: 'outCustomerName',
            width: 140,
            align: 'center',
        },
        {
            title: '转出合同客户姓名',
            dataIndex: 'outContactName',
            width: 140,
            align: 'center',
        },
        {
            title: '转入合同编号',
            dataIndex: 'inContractCode',
            width: 150,
            align: 'center',
        },
        {
            title: '转入合同生效日期',
            dataIndex: 'inEffectiveDate',
            width: 150,
            align: 'center',
        },
        {
            title: '转入合同类型',
            dataIndex: 'inContractType',
            width: 140,
            align: 'center',
        },
        {
            title: '转入合同客户单位名称',
            dataIndex: 'inCustomerName',
            width: 140,
            align: 'center',
        },
        {
            title: '转入合同客户姓名',
            dataIndex: 'inContactName',
            width: 140,
            align: 'center',
        },
        {
            title: '创建日期',
            dataIndex: 'createDate',
            width: 150,
            align: 'center',
        },
        {
            title: '申请日期',
            dataIndex: 'applyDate',
            width: 150,
            align: 'center',
        },
        {
            title: '销售姓名',
            dataIndex: 'salesName',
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
            title: '审核通过时间',
            dataIndex: 'approveDate',
            width: 150,
            align: 'center',
        },
        {
            title: '创建人',
            dataIndex: 'creator',
            width: 150,
            align: 'center',
        },
    ];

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
