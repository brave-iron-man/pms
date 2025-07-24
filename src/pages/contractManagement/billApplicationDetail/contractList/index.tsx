import React, { useEffect, useState } from 'react';
import { Popconfirm, Table, TableProps } from 'antd';
import { BaseButton } from '@/uiComponents';
import { EditableRow, EditableCell } from '../editableModule';
import '../styles/edittable.scss';
import { TableRowSelection } from 'antd/es/table/interface';

interface ListDataType {
    invoiceInfo: ObjType[];
    contractInfo: ObjType[];
    proposalTaskInfo: ObjType[];
}
interface IProps {
    listData: ListDataType;
    setResultList: (data: ListDataType) => void;
}

type ColumnTypes = Exclude<TableProps<ObjType>['columns'], undefined>;
const Index: React.FC<IProps> = (props) => {
    const { listData, setResultList } = props;
    const [dataSource, setDataSource] = useState<ObjType[]>([]);
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
        page: 1,
        size: 10,
    });
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const handleDelete = () => {
        const newContractList = dataSource.filter((item) => !selectedRowKeys.includes(item.id));
        const contractCodes = newContractList.map((item) => item.contractCode);
        const newInvoiceList = listData.invoiceInfo.filter((item) => contractCodes.includes(item.contractCode));
        const newProposalList = listData.proposalTaskInfo.filter((item) => contractCodes.includes(item.contractCode));
        setDataSource(newContractList);
        setResultList({
            contractInfo: newContractList,
            invoiceInfo: newInvoiceList,
            proposalTaskInfo: newProposalList,
        });
    };

    const defaultColumns: (ColumnTypes[number] & {
        editable?: boolean;
        dataIndex?: string;
    })[] = [
        {
            title: '序号',
            width: 50,
            render: (_: number, record: any, index: number) => pagesObj?.size! * (pagesObj?.page! - 1) + index + 1,
        },
        {
            title: '合同编号',
            dataIndex: 'contract_code',
            width: 120,
            editable: true,
        },
        {
            title: '合同生效日期',
            dataIndex: 'effective_date',
            editable: true,
        },
        {
            title: '合同服务内容',
            dataIndex: 'service_content',
            editable: true,
        },
        {
            title: '客户单位',
            dataIndex: 'name_cn',
            editable: true,
        },
        {
            title: '课题组',
            dataIndex: 'group_name',
            editable: true,
        },
        {
            title: '课题组负责人',
            dataIndex: 'group_leader',
            editable: true,
        },
        {
            title: '客户姓名',
            dataIndex: 'contact_name',
            editable: true,
        },
        {
            title: '乙方单位名称',
            dataIndex: 'part_b_company',
            editable: true,
        },
        {
            title: '合同签约人',
            dataIndex: 'sign_username',
            editable: true,
        },
        {
            title: '乙方联系人',
            dataIndex: 'sale_man',
            editable: true,
        },
        {
            title: '所属大区',
            dataIndex: 'belong_area',
            editable: true,
        },
        {
            title: '所属区域',
            dataIndex: 'belong_area',
            editable: true,
        },
        {
            title: '合同金额',
            dataIndex: 'total_amount',
            editable: true,
        },
        {
            title: '已开票金额',
            dataIndex: 'invoiced_amount',
            editable: true,
        },
        {
            title: '已收款金额',
            dataIndex: 'collected_amount',
            editable: true,
        },
        {
            title: '转出金额',
            dataIndex: 'transfer_out_amount',
            editable: true,
        },
        {
            title: '转入金额',
            dataIndex: 'transfer_in_amount',
            editable: true,
        },
        {
            title: '总收款金额',
            dataIndex: 'total_collected_amount',
            editable: true,
        },
        {
            title: '增值总金额',
            dataIndex: 'increment_amount',
            editable: true,
        },
        {
            title: '已用增值金额',
            dataIndex: 'incremented_amount',
            editable: true,
        },
        {
            title: '可用增值金额',
            dataIndex: 'open_increment_amount',
            editable: true,
        },
        {
            title: '已开题金额',
            dataIndex: 'proposed_amount',
            editable: true,
        },
        {
            title: '已结题金额',
            dataIndex: 'completed_amount',
            editable: true,
        },
        {
            title: '开票应收金额',
            dataIndex: 'invoice_rec_amount',
            editable: true,
        },
        {
            title: '开题应收金额',
            dataIndex: 'proposal_rec_amount',
            editable: true,
        },
        {
            title: '结题应收金额',
            dataIndex: 'completed_rec_amount',
            editable: true,
        },
        {
            title: '预收款金额',
            dataIndex: 'pre_rec_amount',
            editable: true,
        },
        {
            title: '备注',
            dataIndex: 'crm_remark',
            editable: true,
        },
    ];

    const tableChange = (page: number, size: number) => {
        setPagesObj({ page, size });
    };
    const handleSave = (row: ObjType) => {
        const newData = [...dataSource];
        const index = newData.findIndex((item) => row.id === item.id);
        const item = newData[index];
        newData.splice(index, 1, {
            ...item,
            ...row,
        });
        setResultList({
            ...listData,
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
        setDataSource(listData.contractInfo);
    }, [listData]);

    return (
        <div style={{ padding: '16px' }}>
            <BaseButton type="danger" style={{ marginBottom: '16px' }} icon={'icon-del1'} onClick={handleDelete}>
                删除
            </BaseButton>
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
                scroll={{ x: 600 }}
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
