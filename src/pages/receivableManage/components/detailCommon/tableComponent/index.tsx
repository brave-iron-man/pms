import React, { useState, Fragment, useEffect } from 'react';
import { message, Table, TableProps, FormInstance } from 'antd';
import { BaseButton } from '@/uiComponents';
import { EditableCell, EditableRowHook } from '@/pages/receivableManage/components/editableModule';
import ContractList from '../addContractList';
import InvoiceList from '../addInvoiceList';
import { columnsMap, contractEditFields, invoiceEditFields } from './../data';

interface Props {
    ids: string[];
    form: FormInstance;
    type: string;
    tableType: string;
    disabled: boolean;
    sale_name?: string;
    selectedRowKeys: React.Key[];
    contractData: ObjType[];
    invoiceData: ObjType[];
    setContractData: (data: ObjType[]) => void;
    setInvoiceData: (data: ObjType[]) => void;
    setSelectedRowKeys: (keys: React.Key[]) => void;
    scroll: TableProps['scroll'];
}
const Index = ({
    ids,
    form,
    scroll,
    type,
    sale_name,
    tableType,
    disabled,
    contractData,
    invoiceData,
    setContractData,
    setInvoiceData,
    selectedRowKeys,
    setSelectedRowKeys,
}: Props) => {
    const [open, setOpen] = useState<boolean>(false);

    const handleSave = (row: ObjType) => {
        console.log(row);
        const keys = Object.keys(row);
        // contractData.forEach((item, index) => {
        //     contractEditFields.forEach((k) => {
        //         const key = k + '_' + index;
        //         if (keys.includes(key)) {
        //             item[k] = row[key];
        //         }
        //     });
        // });
        // invoiceData.forEach((item, index) => {
        //     invoiceEditFields.forEach((k) => {
        //         const key = k + '_' + index;
        //         if (keys.includes(key)) {
        //             item[k] = row[key];
        //         }
        //     });
        // });

        const newContractData = [...contractData];
        const newInvoiceData = [...invoiceData];
        newContractData.forEach((item, index) => {
            contractEditFields.forEach((k) => {
                const key = k + '_' + index;
                if (keys.includes(key)) {
                    item[k] = row[key];
                }
            });
        });
        newInvoiceData.forEach((item, index) => {
            invoiceEditFields.forEach((k) => {
                const key = k + '_' + index;
                if (keys.includes(key)) {
                    item[k] = row[key];
                }
            });
        });
        setContractData(newContractData);
        setInvoiceData(newInvoiceData);
    };

    const newColumns = columnsMap[tableType].map(({ editable, ...rest }: ObjType) => {
        if (type !== 'review' || (type === 'review' && disabled)) {
            return rest;
        }

        return {
            ...rest,
            editable,
            onCell: (record: ObjType, rowIndex: number) => {
                return {
                    record,
                    editable,
                    rowIndex,
                    alias: rest.dataIndex,
                    title: rest.title,
                    type: rest.type,
                    options: rest.options,
                    rules: rest.rules,
                    dataIndex: editable ? rest.dataIndex + '_' + rowIndex : rest.dataIndex,
                    handleSave,
                };
            },
        };
    });

    const addChange = () => {
        if (tableType === 'project' && !sale_name) {
            message.error('请选择销售人员！');
            return;
        }
        setOpen(true);
    };

    const deleteChange = () => {
        const k = tableType === 'project' ? 'contract_code' : 'invoice_no';
        const dataSource = tableType === 'project' ? contractData : invoiceData;
        const setDataSource = tableType === 'project' ? setContractData : setInvoiceData;
        const arr = dataSource.filter((item) => !selectedRowKeys.includes(item[k]));
        setDataSource(arr);
        setSelectedRowKeys([]);
    };

    // 复选框事件
    const onSelectChange = (selectedRowKeys: React.Key[]) => {
        setSelectedRowKeys(selectedRowKeys);
    };

    return (
        <Fragment>
            <BaseButton
                type="primary"
                icon="icon-add_print-copy"
                iconType="font"
                style={{ marginRight: 16 }}
                disabled={type === 'review' ? true : disabled}
                onClick={addChange}
            >
                添加
            </BaseButton>
            <BaseButton
                type="danger"
                icon="icon-del1"
                disabled={type === 'review' ? true : disabled}
                onClick={deleteChange}
            >
                删除
            </BaseButton>
            <Table
                rowKey={tableType === 'project' ? 'contract_code' : 'invoice_no'}
                style={{ marginTop: 20 }}
                rowClassName={() => 'editable-row'}
                components={{
                    body: {
                        row: EditableRowHook(form),
                        cell: EditableCell,
                    },
                }}
                columns={newColumns}
                dataSource={tableType === 'project' ? contractData : invoiceData}
                pagination={false}
                scroll={scroll}
                rowSelection={{
                    selectedRowKeys,
                    onChange: onSelectChange,
                }}
            />
            {tableType === 'project' ? (
                <ContractList
                    sale_name={sale_name}
                    tableData={contractData}
                    setTableData={setContractData}
                    open={open}
                    setOpen={setOpen}
                />
            ) : (
                <InvoiceList
                    ids={ids}
                    tableData={invoiceData}
                    setTableData={setInvoiceData}
                    open={open}
                    setOpen={setOpen}
                />
            )}
        </Fragment>
    );
};
export default Index;
