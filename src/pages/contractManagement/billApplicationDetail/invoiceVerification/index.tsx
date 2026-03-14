import React, { useEffect, useMemo, useState } from 'react';
import { message, Table } from 'antd';
import { BaseButton, BaseModal } from '@/uiComponents';
import { EditableRow, EditableCell } from '../editableModule';
import '../styles/edittable.scss';
import ButtonModalPool from '../buttonModalPool';
import { contractManageStore } from '@/stores';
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
    const { billApplicationDetail } = contractManageStore;
    const [dataSource, setDataSource] = useState<ObjType[]>([]);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [restRows, setRestRows] = useState<ObjType[]>([]);
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
        page: 1,
        size: 10,
    });
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);

    const handleDelete = () => {
        if (!selectedRowKeys.length) {
            message.warning('请选择要删除的数据');
            return;
        }
        // 显示删除确认弹窗
        setDeleteModalOpen(true);
    };

    const confirmDelete = () => {
        // 执行删除逻辑
        const newData = dataSource.filter((item) => !selectedRowKeys.includes(item.id));
        const restData = dataSource.filter((item) => selectedRowKeys.includes(item.id));
        const lastPage = Math.ceil(dataSource.length / pagesObj.size!);
        if ((pagesObj.page! - 1) * pagesObj.size! <= newData.length && lastPage !== 1 && lastPage === pagesObj.page) {
            setPagesObj({
                size: pagesObj.size,
                page: pagesObj.page! - 1,
            });
        }
        setDataSource(newData);
        setRestRows(restData);
        // 同步更新resultList中的invoiceInfo
        setResultList({
            ...resultList,
            invoiceInfo: newData,
        });
        // 关闭弹窗
        setDeleteModalOpen(false);
        setSelectedRowKeys([]);
    };

    const defaultColumns: ObjType[] = [
        {
            title: '发票申请单号',
            dataIndex: 'apply_no',
            width: 160,
            fixed: 'left',
            editable: true,
        },
        {
            title: '发票申请人',
            dataIndex: 'apply_username',
            editable: true,
            width: 160,
        },
        {
            title: '发票所有人',
            dataIndex: 'own_username',
            editable: true,
            width: 180,
        },
        {
            title: '销售部门',
            dataIndex: 'belong_area',
            editable: true,
            width: 160,
        },
        {
            title: '发票号',
            dataIndex: 'invoice_no',
            width: 200,
            editable: true,
        },
        {
            title: '开票日期',
            dataIndex: 'invoice_date',
            editable: true,
            width: 160,
        },
        {
            title: '开票抬头',
            dataIndex: 'header',
            editable: true,
            width: 180,
        },
        {
            title: '发票类型',
            dataIndex: 'type',
            editable: true,
            width: 160,
        },
        {
            title: '税率',
            dataIndex: 'tax_rate',
            editable: true,
            width: 120,
        },
        {
            title: '价税合计',
            dataIndex: 'total_amount',
            editable: true,
            width: 120,
        },
        {
            title: '红蓝子',
            dataIndex: 'red_blue_letter',
            editable: true,
            width: 140,
        },
        {
            title: '发票状态',
            dataIndex: 'invoice_status',
            editable: true,
            width: 140,
        },
        {
            title: '发票账龄',
            dataIndex: 'invoice_age',
            editable: true,
            width: 140,
            // 现在改为后端返回了
            // render: (value: string, record: ObjType) => {
            //     // 计算发票账龄：今天日期 - 开票日期的天数
            //     if (record.invoice_date) {
            //         const invoiceDate = new Date(record.invoice_date);
            //         const today = new Date();

            //         // 确保开票日期是有效的日期且早于今天
            //         if (!isNaN(invoiceDate.getTime()) && invoiceDate < today) {
            //             // 计算时间差（毫秒）
            //             const timeDiff = today.getTime() - invoiceDate.getTime();
            //             // 转换为天数
            //             const daysDiff = Math.floor(timeDiff / (1000 * 3600 * 24));
            //             return daysDiff;
            //         }
            //     }
            //     return value || '';
            // },
        },
        {
            title: '已核销金额',
            dataIndex: 'verification_amount', // 后端统一要改成统一字段
            // dataIndex: billApplicationDetail.type === 'create' ? 'verification_amount' : 'written_amount',
            editable: true,
            width: 160,
        },
        {
            title: '应收余额',
            dataIndex: 'rec_amount',
            editable: true,
            width: 160,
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
        // 同步更新resultList，只更新invoiceInfo部分，保持其他信息不变
        setResultList({
            ...resultList,
            invoiceInfo: newData,
        });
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
    }, [pagesObj, defaultColumns, dataSource]);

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
            <ButtonModalPool
                restData={restRows}
                setVaule={(newDataSource: ObjType[]) => {
                    // 同时更新dataSource和resultList
                    const arr = [...dataSource, ...newDataSource];
                    setDataSource(arr);
                    setResultList({
                        ...resultList,
                        invoiceInfo: arr,
                    });
                }}
                defaultColumns={defaultColumns}
                disabled={billApplicationDetail.type === 'view'}
            />
            <BaseButton
                type="danger"
                icon={'icon-del1'}
                style={{ marginBottom: '16px' }}
                onClick={handleDelete}
                disabled={billApplicationDetail.type === 'view'}
            >
                删除
            </BaseButton>

            <BaseModal
                title="删除确认"
                titleIcon="icon-del1"
                open={deleteModalOpen}
                onOk={confirmDelete}
                onCancel={() => setDeleteModalOpen(false)}
            >
                <span>确认删除吗？</span>
            </BaseModal>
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
                scroll={{ x: 2000 }}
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
