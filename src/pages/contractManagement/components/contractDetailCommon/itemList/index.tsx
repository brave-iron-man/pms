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
            align: 'center',
            fixed: 'left',
            ...getColumnSearchProps('subProjectCode', searchData, setSearchData, searchInputRef),
        },
        {
            title: '合同明细名称',
            dataIndex: 'contractDetailName',
            width: 200,
            align: 'center',
        },
        {
            title: '创建日期',
            dataIndex: 'createDate',
            width: 150,
            align: 'center',
        },
        {
            title: '产品名称',
            dataIndex: 'productName',
            width: 300,
            align: 'center',
        },
        {
            title: '产品编码',
            dataIndex: 'productCode',
            width: 150,
            align: 'center',
        },
        {
            title: '产品类型',
            dataIndex: 'productType',
            width: 140,
            align: 'center',
        },
        {
            title: '产品线名称',
            dataIndex: 'productLineName',
            width: 200,
            align: 'center',
        },
        {
            title: '价格区间',
            dataIndex: 'priceSection',
            width: 140,
            align: 'center',
        },
        {
            title: '提成系数',
            dataIndex: 'commissionRate',
            width: 140,
            align: 'center',
        },
        {
            title: '样本单价',
            dataIndex: 'samplePrice',
            width: 140,
            align: 'center',
        },
        {
            title: '样本个数',
            dataIndex: 'sampleCount',
            width: 140,
            align: 'center',
        },
        {
            title: '子项目金额',
            dataIndex: 'subProjectAmount',
            width: 140,
            align: 'center',
        },
        {
            title: '实际测序数据量',
            dataIndex: 'requireData',
            width: 160,
            align: 'center',
        },
        {
            title: '数据量单位',
            dataIndex: 'requireData',
            width: 140,
            align: 'center',
        },
        {
            title: '已开题金额',
            dataIndex: 'proposedAmount',
            width: 140,
            align: 'center',
        },
        {
            title: '是否包含提取/文库质检',
            dataIndex: 'isExtract',
            width: 200,
            align: 'center',
            render: (data: number) => (data == 1 ? '是' : '否'),
        },
        {
            title: '提取/库检的单价',
            dataIndex: 'extractPrice',
            width: 180,
            align: 'center',
        },
        {
            title: '提取/库检的样本个数',
            dataIndex: 'extractSampleNum',
            width: 200,
            align: 'center',
        },
        {
            title: '备注',
            dataIndex: 'remark',
            width: 150,
            align: 'center',
        },
        {
            title: '产品经理',
            dataIndex: 'productManager',
            width: 140,
            align: 'center',
        },
        {
            title: '技术支持',
            dataIndex: 'supportMan',
            width: 140,
            align: 'center',
        },
        {
            title: '运营人员',
            dataIndex: 'operateManager',
            width: 140,
            align: 'center',
        },
        {
            title: '实验平台',
            dataIndex: 'seqMachine',
            width: 150,
            align: 'center',
        },
        {
            title: '合同编号',
            dataIndex: 'contractCode',
            width: 160,
            align: 'center',
        },
        {
            title: '合同生效日期',
            dataIndex: 'effectiveDate',
            width: 140,
            align: 'center',
        },
        {
            title: '合同类型',
            dataIndex: 'contractType',
            width: 160,
            align: 'center',
        },
        {
            title: '客户单位',
            dataIndex: 'customerUnit',
            width: 300,
            align: 'center',
        },
        {
            title: '客户单位类型',
            dataIndex: 'customerUnitType',
            width: 160,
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
            width: 150,
            align: 'center',
        },
        {
            title: '客户电话',
            dataIndex: 'customerPhone',
            width: 150,
            align: 'center',
        },
        {
            title: '客户邮箱',
            dataIndex: 'customerEmail',
            width: 200,
            align: 'center',
        },
        {
            title: '乙方单位',
            dataIndex: 'partyBCompany',
            width: 300,
            align: 'center',
        },
        {
            title: '销售姓名',
            dataIndex: 'salesName',
            width: 150,
            align: 'center',
        },
        {
            title: '销售部门',
            dataIndex: 'salesDepartment',
            width: 150,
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
