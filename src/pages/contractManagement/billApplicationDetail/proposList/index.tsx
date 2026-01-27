import React, { useEffect, useMemo, useState } from 'react';
import { message, Table } from 'antd';
import { BaseButton, BaseModal } from '@/uiComponents';
import { EditableRow, EditableCell } from '../editableModule';
import ButtonModalPool from '../buttonModalPool';
import '../styles/edittable.scss';
import { TableRowSelection } from 'antd/es/table/interface';
import { contractManageStore } from '@/stores';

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
    const { billApplicationDetail } = contractManageStore;
    const { resultList, setResultList } = props;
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
        if ((pagesObj.page! - 1) * pagesObj.size! <= newData.length && lastPage === pagesObj.page) {
            setPagesObj({
                size: pagesObj.size,
                page: pagesObj.page! - 1,
            });
        }
        setDataSource(newData);
        setRestRows(restData);
        setResultList({
            ...resultList,
            proposalTaskInfo: newData,
        });
        // 关闭弹窗
        setDeleteModalOpen(false);
        setSelectedRowKeys([]);
    };

    const defaultColumns: ObjType[] = [
        {
            title: '开题单号',
            dataIndex: 'task_code',
            fixed: 'left',
            width: 160,
            editable: true,
        },
        {
            title: '项目状态',
            dataIndex: 'project_status',
            width: 140,
            editable: true,
            render: (num: number) => {
                const NAME_MAP: ObjType = {
                    0: '入库中',
                    1: '预实验中',
                    2: '待启动',
                    3: '建库中',
                    4: '上机中',
                    5: '实验数据质控中',
                    6: '待提交分组表',
                    7: '分析中',
                    8: '分析审核中',
                    9: '已结题',
                    10: '待结算',
                    11: '待交付',
                    12: '待交付原始数据',
                    13: '已交付',
                    14: '已归档',
                };
                return NAME_MAP[num] || '';
            },
        },
        {
            title: '子项目编号',
            dataIndex: 'sub_project_code',
            width: 160,
            editable: true,
        },

        {
            title: '开题单类型',
            dataIndex: 'proposal_type',
            width: 150,
            editable: true,
        },
        {
            title: '开题样本数量',
            dataIndex: 'sample_num',
            width: 160,
            editable: true,
        },
        {
            title: '开题金额',
            dataIndex: 'proposal_amount',
            width: 140,
            editable: true,
        },
        {
            title: '测序平台',
            dataIndex: 'seq_machine',
            width: 140,
            editable: true,
        },
        {
            title: '入库单号',
            dataIndex: 'storage_codes',
            width: 140,
            editable: true,
        },
        {
            title: '收样日期',
            dataIndex: 'collect_date',
            width: 140,
            editable: true,
        },
        {
            title: '开题日期',
            dataIndex: 'proposal_time',
            width: 140,
            editable: true,
        },
        {
            title: '结题日期',
            dataIndex: 'completion_time',
            width: 140,
            editable: true,
        },
        {
            title: '开题金额',
            dataIndex: 'total_proposal_amount',
            width: 140,
            editable: true,
        },
        {
            title: '开题预核销金额',
            dataIndex: 'verify_amt',
            width: 160,
            editable: false,
        },
        {
            title: '结题金额',
            dataIndex: 'closed_money',
            width: 140,
            editable: true,
        },
        {
            title: '结题核销金额',
            dataIndex: 'written_closed_money',
            width: 160,
            editable: true,
        },
        {
            title: '开题应收金额',
            dataIndex: 'rec_amt',
            width: 160,
            editable: false,
        },
        {
            title: '结题应收金额',
            dataIndex: 'rec_closing_money',
            width: 160,
            editable: false,
        },
        {
            title: '应收账龄',
            dataIndex: 'rec_age',
            width: 140,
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
        // 同步更新resultList，更新proposalTaskInfo部分
        setResultList({
            ...resultList,
            proposalTaskInfo: newData,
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
        setDataSource(resultList.proposalTaskInfo);
    }, [resultList]);

    return (
        <div style={{ padding: '16px' }}>
            <ButtonModalPool
                defaultColumns={defaultColumns}
                restData={restRows}
                disabled={billApplicationDetail.type === 'view'}
                setVaule={(newDataSource: ObjType[]) => {
                    // 同时更新dataSource和resultList
                    const arr = [...dataSource, ...newDataSource];
                    setDataSource(arr);
                    setResultList({
                        ...resultList,
                        proposalTaskInfo: arr,
                    });
                }}
            />
            <BaseButton
                type={'danger'}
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
                scroll={{ x: 2500 }}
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
