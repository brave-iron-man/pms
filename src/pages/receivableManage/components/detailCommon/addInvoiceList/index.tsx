import React, { useEffect, useState, useCallback } from 'react';
import { message } from 'antd';
import Table from '@/components/table';
import { BaseModal } from '@/uiComponents';
import request, { apiMap } from '@/server';
import { downloadChange } from '@/utils/request';
import { handleRequestParams } from '@/utils/tools';
import { invoiceColumns } from '../data';

interface Props {
    ids: string[];
    tableData: ObjType[];
    setTableData: (value: ObjType[]) => void;
    open: boolean;
    setOpen: (value: boolean) => void;
}
const Index = ({ ids, open, setOpen, tableData, setTableData }: Props) => {
    const [loading, setLoading] = useState<boolean>(false);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [selectedRows, setSelectedRows] = useState<Record<string, any>[]>([]);
    const [dataSource, setDataSource] = useState<any>([]);
    const [listData, setListData] = useState<TableListType>();
    const [pagesObj, setPagesObj] = useState<any>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({});
    useEffect(() => {
        if (!open) return;
        setRequestParams({
            m_contract: {
                id: {
                    values: ids,
                    is_null: -1,
                    is_precision: -1,
                    order_type: 'DESC',
                },
            },
        });
    }, [open]);

    useEffect(() => {
        open && badDebtInvoiceList();
    }, [pagesObj, requestParams]);

    // 合同列表
    const badDebtInvoiceList = async () => {
        setLoading(true);
        const { data, status, msg } = await request.post(apiMap.badDebtInvoiceList, {
            page: pagesObj.page,
            page_size: pagesObj.size,
            data_params: requestParams,
        });
        const arr: ObjType[] = [];
        if (status.value === 200) {
            data.result.forEach((item: ObjType) => {
                let obj: ObjType = {};
                invoiceColumns.slice(1, -1).forEach((subItem: ObjType) => {
                    obj[subItem.dataIndex] = item[subItem.props.tableName][subItem.alias || subItem.dataIndex];
                });
                arr.push(obj);
            });
        } else {
            message.error(msg);
        }
        setLoading(false);
        setDataSource(arr);
        setSelectedRowKeys([]);
        setSelectedRows([]);
        setListData(data);
    };

    // 复选框事件
    const onSelectChange = useCallback((selectedRowKeys: React.Key[], selectedRows: Record<string, any>[]) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(selectedRows);
    }, []);

    const handleOk = () => {
        if (!selectedRows.length) {
            message.error('请选择要操作的数据！');
            return;
        }
        const arr: ObjType[] = [];
        selectedRows.forEach((item) => {
            const isExist = tableData.some((subItem) => subItem.invoice_no === item.invoice_no);
            if (!isExist) {
                arr.push({
                    ...item,
                    bad_debt_amount: undefined,
                });
            }
        });
        setTableData([...arr, ...tableData]);
        setOpen(false);
    };

    return (
        <BaseModal width={1200} open={open} title="发票列表" onCancel={() => setOpen(false)} onOk={handleOk}>
            <Table
                rowKey="invoice_no"
                style={{ marginTop: '20px' }}
                columns={invoiceColumns.slice(1, -1)}
                loading={loading}
                listData={listData}
                pageSize={pagesObj}
                dataSource={dataSource}
                requestParams={requestParams}
                setRequestParams={setRequestParams}
                setPagesObj={setPagesObj}
                scroll={{ x: 1000, y: 500 }}
                rowSelection={{
                    selectedRowKeys: selectedRowKeys,
                    onChange: onSelectChange,
                }}
                onRefresh={badDebtInvoiceList}
                // onDownload={downloadChange({
                //     api: apiMap.badDebtApplyAuditListExport,
                //     databaseTable: 'p_baddebt',
                //     ids: selectedRowKeys,
                //     pagination: pagesObj,
                //     requestParams,
                // })}
            />
        </BaseModal>
    );
};
export default Index;
