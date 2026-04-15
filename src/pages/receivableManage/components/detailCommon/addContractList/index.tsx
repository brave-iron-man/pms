import React, { useEffect, useState, useCallback } from 'react';
import { message } from 'antd';
import Table from '@/components/table';
import { BaseModal } from '@/uiComponents';
import request, { apiMap } from '@/server';
import { downloadChange } from '@/utils/request';
import { handleRequestParams } from '@/utils/tools';
import { projectColumns, fieldsMap, contractStatus } from '../data';

interface Props {
    sale_id?: string;
    tableData: ObjType[];
    setTableData: (value: ObjType[]) => void;
    open: boolean;
    setOpen: (value: boolean) => void;
}
const Index = ({ open, setOpen, sale_id, tableData, setTableData }: Props) => {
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
                sale_man_id: {
                    value: sale_id,
                    is_null: -1,
                    is_precision: -1,
                    order_type: 'DESC',
                },
            },
        });
    }, [open]);

    useEffect(() => {
        open && badDebtContractList();
    }, [pagesObj, requestParams]);

    // 合同列表
    const badDebtContractList = async () => {
        setLoading(true);
        const { data, status, msg } = await request.post(apiMap.badDebtContractList, {
            page: pagesObj.page,
            page_size: pagesObj.size,
            data_params: handleRequestParams(requestParams, fieldsMap),
        });
        const arr: ObjType[] = [];
        if (status.value === 200) {
            data.result.forEach((item: ObjType, index: number) => {
                let obj: ObjType = { new_id: item.m_contract.id, index: index.toString() };
                projectColumns.slice(1, -4).forEach((subItem: ObjType) => {
                    const value = subItem?.props?.tableName
                        ? item[subItem.props.tableName][subItem.alias || subItem.dataIndex]
                        : item[subItem.dataIndex];
                    obj[subItem.dataIndex] = contractStatus.includes(subItem.dataIndex) ? value?.value : value;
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
            message.warning('请选择要操作的数据！');
            return;
        }
        const arr: ObjType[] = [];
        selectedRows.forEach((item) => {
            const isExist = tableData.some((subItem) => subItem.contract_code === item.contract_code);
            if (!isExist) {
                arr.push({
                    ...item,
                    bad_debt_type: undefined,
                    bad_invoice_amount: undefined,
                    bad_project_amount: undefined,
                    bad_completed_amount: undefined,
                });
            }
        });
        setTableData([...arr, ...tableData]);
        setOpen(false);
    };

    return (
        <BaseModal width={1200} open={open} title="项目列表" onCancel={() => setOpen(false)} onOk={handleOk}>
            {/* 现在antd库如何key不唯一会导致数据出现多余的错误数据 */}
            <Table
                rowKey="index"
                style={{ marginTop: '20px' }}
                columns={projectColumns.slice(1, -4)}
                loading={loading}
                listData={listData}
                pageSize={pagesObj}
                dataSource={dataSource}
                requestParams={requestParams}
                setRequestParams={setRequestParams}
                setPagesObj={setPagesObj}
                scroll={{ x: 6085, y: 500 }}
                rowSelection={{
                    selectedRowKeys: selectedRowKeys,
                    onChange: onSelectChange,
                }}
                onRefresh={badDebtContractList}
                // onDownload={downloadChange({
                //     api: apiMap.badDebtApplyAuditListExport,
                //     databaseTable: 'p_baddebt',
                //     ids: selectedRowKeys,
                //     pagination: pagesObj,
                //     requestParams: handleRequestParams(requestParams, fieldsMap),
                // })}
            />
        </BaseModal>
    );
};
export default Index;
