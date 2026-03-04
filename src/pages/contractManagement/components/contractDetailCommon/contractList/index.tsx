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
        setDataSource(resultList.proposalTasks);
    }, [resultList]);

    useEffect(() => {
        let filteredInvoices = resultList.proposalTasks;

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
            title: '开题单号',
            dataIndex: 'proposalOrderNumber',
            width: 160,
            align: 'center',
            fixed: 'left',
            ...getColumnSearchProps('proposalOrderNumber', searchData, setSearchData, searchInputRef),
        },
        {
            title: '项目状态',
            dataIndex: 'projectStatus',
            width: 160,
            align: 'center',
        },
        {
            title: '子项目编号',
            dataIndex: 'subProjectCode',
            width: 160,
            align: 'center',
            ...getColumnSearchProps('subProjectCode', searchData, setSearchData, searchInputRef),
        },
        {
            title: '任务单类型',
            dataIndex: 'taskType',
            width: 140,
            align: 'center',
        },
        {
            title: '开题样本数量',
            dataIndex: 'sampleCount',
            width: 140,
            align: 'center',
        },
        {
            title: '入库单号',
            dataIndex: 'storageOrderNumber',
            width: 160,
            align: 'center',
        },
        {
            title: '收样日期',
            dataIndex: 'receiveDate',
            width: 140,
            align: 'center',
        },
        {
            title: '开题日期',
            dataIndex: 'proposalDate',
            width: 160,
            align: 'center',
        },
        {
            title: '结题日期',
            dataIndex: 'completionDate',
            width: 150,
            align: 'center',
        },
        {
            title: '开题金额',
            dataIndex: 'proposalAmount',
            width: 150,
            align: 'center',
        },
        {
            title: '结题金额',
            dataIndex: 'completionAmount',
            width: 140,
            align: 'center',
        },
        {
            title: '结题核销金额',
            dataIndex: 'finalWriteOffAmount',
            width: 140,
            align: 'center',
        },
        {
            title: '开题应收金额',
            dataIndex: 'receivableOnProposal',
            width: 150,
            align: 'center',
        },
        {
            title: '结题应收金额',
            dataIndex: 'receivableOnCompletion',
            width: 150,
            align: 'center',
        },
        {
            title: '应收账龄',
            dataIndex: 'receivableAgingDays',
            width: 140,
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
