import React, { useEffect, useState } from 'react';
import { message, Table, TableProps } from 'antd';
import { BaseButton, BaseModal } from '@/uiComponents';
import { EditableRow, EditableCell } from '../editableModule';
import '../styles/edittable.scss';
import { TableRowSelection } from 'antd/es/table/interface';
import { FormInstance } from 'antd/lib';
import { contractManageStore } from '@/stores';

interface ListDataType {
    invoiceInfo: ObjType[];
    contractInfo: ObjType[];
    proposalTaskInfo: ObjType[];
}
interface IProps {
    form: FormInstance;
    resultList: ListDataType;
    setResultList: (data: ListDataType) => void;
}

type ColumnTypes = Exclude<TableProps<ObjType>['columns'], undefined>;
const Index: React.FC<IProps> = (props) => {
    const { resultList, setResultList } = props;
    const { billApplicationDetail } = contractManageStore;
    const [dataSource, setDataSource] = useState<ObjType[]>([]);
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
        page: 1,
        size: 10,
    });
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [deleteModalOpen, setDeleteModalOpen] = useState<boolean>(false);
    const handleDelete = () => {
        if (!selectedRowKeys.length) {
            message.warning('请选择要删除的数据');
            return;
        }
        setDeleteModalOpen(true);
    };

    const confirmDelete = () => {
        const newContractList = dataSource.filter((item) => !selectedRowKeys.includes(item.id));
        const contractCodes = newContractList.map((item) => item.contractCode);
        const newInvoiceList = resultList.invoiceInfo.filter((item) => contractCodes.includes(item.contractCode));
        const newProposalList = resultList.proposalTaskInfo.filter((item) => contractCodes.includes(item.contractCode));
        setDataSource(newContractList);
        setResultList({
            contractInfo: newContractList,
            invoiceInfo: newInvoiceList,
            proposalTaskInfo: newProposalList,
        });
        setDeleteModalOpen(false);
        setSelectedRowKeys([]);
    };

    const defaultColumns: (ColumnTypes[number] & {
        editable?: boolean;
        dataIndex?: string;
    })[] = [
        {
            title: '序号',
            width: 50,
            fixed: 'left',
            render: (_: number, record: any, index: number) => pagesObj?.size! * (pagesObj?.page! - 1) + index + 1,
        },
        {
            title: '合同编号',
            dataIndex: 'contract_code',
            width: 160,
            fixed: 'left',
            editable: true,
        },
        {
            title: '合同生效日期',
            dataIndex: 'effective_date',
            width: 180,
            editable: true,
        },
        {
            title: '合同服务内容',
            dataIndex: 'service_content',
            width: 180,
            editable: true,
        },
        {
            title: '客户单位',
            dataIndex: 'part_a_company',
            width: 180,
            editable: true,
        },
        {
            title: '课题组',
            dataIndex: 'group_name',
            editable: true,
            width: 180,
        },
        {
            title: '课题组负责人',
            dataIndex: 'group_leader',
            editable: true,
            width: 140,
        },
        {
            title: '客户姓名',
            dataIndex: 'contact_name',
            editable: true,
            width: 180,
        },
        {
            title: '乙方单位名称',
            dataIndex: 'part_b_company',
            width: 240,
            editable: true,
        },
        {
            title: '合同签约人',
            dataIndex: 'sign_username',
            editable: true,
            width: 140,
        },
        {
            title: '乙方联系人',
            dataIndex: 'sale_man',
            editable: true,
            width: 160,
        },
        {
            title: '销售部门',
            dataIndex: 'belong_region',
            editable: true,
            width: 160,
        },
        {
            title: '合同金额',
            dataIndex: 'total_amount',
            width: 140,
        },
        {
            title: '已开票金额',
            dataIndex: 'invoiced_amount',
            editable: true,
            width: 140,
        },
        {
            title: '已收款金额',
            dataIndex: 'collected_amount',
            editable: true,
            width: 140,
        },
        {
            title: '转出金额',
            dataIndex: 'transfer_out_amount',
            editable: true,
            width: 140,
        },
        {
            title: '转入金额',
            dataIndex: 'transfer_in_amount',
            editable: true,
            width: 140,
        },
        {
            title: '总收款金额',
            dataIndex: 'total_collected_amount',
            width: 140,
        },
        {
            title: '增值总金额',
            dataIndex: 'increment_amount',
            editable: true,
            width: 140,
        },
        {
            title: '已用增值金额',
            dataIndex: 'incremented_amount',
            editable: true,
            width: 140,
        },
        {
            title: '可用增值金额',
            dataIndex: 'open_increment_amount',
            width: 150,
        },
        {
            title: '已开题金额',
            dataIndex: 'proposed_amount',
            editable: true,
            width: 150,
        },
        {
            title: '已结题金额',
            dataIndex: 'completed_amount',
            editable: true,
            width: 150,
        },
        {
            title: '开票应收金额',
            dataIndex: 'invoice_rec_amount',
            width: 150,
        },
        {
            title: '开题应收金额',
            dataIndex: 'proposal_rec_amount',
            width: 160,
        },
        {
            title: '结题应收金额',
            dataIndex: 'completed_rec_amount',
            width: 160,
        },
        {
            title: '预收款金额',
            dataIndex: 'pre_rec_amount',
            width: 150,
        },
        {
            title: '备注',
            dataIndex: 'remark',
            editable: true,
            width: 150,
        },
    ];

    const tableChange = (page: number, size: number) => {
        setPagesObj({ page, size });
    };
    const handleSave = (row: ObjType) => {
        const newData = [...dataSource];
        const index = newData.findIndex((item) => row.id === item.id);
        const item = newData[index];

        // 合并修改后的数据
        const mergedRow = { ...item, ...row };

        // 计算总收款金额：总收款金额 = 已收款金额 + 转入金额 - 转出金额
        if (
            mergedRow.collected_amount !== undefined ||
            mergedRow.transfer_in_amount !== undefined ||
            mergedRow.transfer_out_amount !== undefined
        ) {
            const collectedAmount = Number(mergedRow.collected_amount) || 0;
            const transferInAmount = Number(mergedRow.transfer_in_amount) || 0;
            const transferOutAmount = Number(mergedRow.transfer_out_amount) || 0;
            mergedRow.total_collected_amount = collectedAmount + transferInAmount - transferOutAmount;
        }

        // 计算可用增值金额：可用增值金额 = 增值总金额 - 已用增值金额
        if (mergedRow.increment_amount !== undefined || mergedRow.incremented_amount !== undefined) {
            const incrementAmount = Number(mergedRow.increment_amount) || 0;
            const incrementedAmount = Number(mergedRow.incremented_amount) || 0;
            mergedRow.open_increment_amount = Math.max(0, incrementAmount - incrementedAmount);
        }

        // 计算开票应收金额：开票应收金额 = 已开票金额 - 已收款金额
        if (mergedRow.invoiced_amount !== undefined || mergedRow.collected_amount !== undefined) {
            const invoicedAmount = Number(mergedRow.invoiced_amount) || 0;
            const collectedAmount = Number(mergedRow.collected_amount) || 0;
            mergedRow.invoice_rec_amount = Math.max(0, invoicedAmount - collectedAmount);
        }

        // 计算开题应收金额：开题应收金额 = 已开题金额 - 总收款金额
        if (mergedRow.proposed_amount !== undefined || mergedRow.total_collected_amount !== undefined) {
            const proposedAmount = Number(mergedRow.proposed_amount) || 0;
            const totalCollectedAmount = Number(mergedRow.total_collected_amount) || 0;
            mergedRow.proposal_rec_amount = Math.max(0, proposedAmount - totalCollectedAmount);
        }

        // 计算结题应收金额：结题应收金额 = 已结题金额 - 总收款金额
        if (mergedRow.completed_amount !== undefined || mergedRow.total_collected_amount !== undefined) {
            const completedAmount = Number(mergedRow.completed_amount) || 0;
            const totalCollectedAmount = Number(mergedRow.total_collected_amount) || 0;
            mergedRow.completed_rec_amount = Math.max(0, completedAmount - totalCollectedAmount);
        }

        // 计算预收款金额：预收款金额 = 总收款金额 - 已开题金额
        if (mergedRow.total_collected_amount !== undefined || mergedRow.proposed_amount !== undefined) {
            const totalCollectedAmount = Number(mergedRow.total_collected_amount) || 0;
            const proposedAmount = Number(mergedRow.proposed_amount) || 0;
            mergedRow.pre_rec_amount = Math.max(0, totalCollectedAmount - proposedAmount);
        }

        newData.splice(index, 1, mergedRow);
        setResultList({
            ...resultList,
            contractInfo: newData,
        });
        setDataSource(newData);
    };

    const columns = defaultColumns.map((col) => {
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

    const tableSelect: TableRowSelection<ObjType>['onChange'] = (newSelectedRowKeys) => {
        setSelectedRowKeys(newSelectedRowKeys);
    };

    useEffect(() => {
        setDataSource(resultList.contractInfo);
    }, [resultList]);

    return (
        <div style={{ padding: '16px' }}>
            <BaseButton
                type="danger"
                style={{ marginBottom: '16px' }}
                icon={'icon-del1'}
                onClick={handleDelete}
                disabled={billApplicationDetail.type === 'view'}
            >
                删除
            </BaseButton>

            <BaseModal
                title="删除确认"
                open={deleteModalOpen}
                onOk={confirmDelete}
                onCancel={() => setDeleteModalOpen(false)}
                titleIcon="icon-del3"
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
                scroll={{ x: 3500 }}
                rowKey={'id'}
                rowSelection={{
                    selectedRowKeys: selectedRowKeys,
                    onChange: tableSelect,
                }}
                columns={columns as ColumnTypes}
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
