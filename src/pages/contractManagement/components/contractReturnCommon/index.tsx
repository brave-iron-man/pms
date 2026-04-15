import React, { useCallback, useEffect, useState, useMemo } from 'react';
import { message } from 'antd';
import { BaseTabs } from '@/uiComponents';
import Table from '@/components/table';
import Button from './components/button';
import { downloadChange } from '@/utils/request';
import request, { apiMap } from '@/server';
import { contractManageStore, saleContractManageStore, tabsStore } from '@/stores';
import { handleRequestParams, getItem } from '@/utils/tools';
import { columns, fieldsMap, returnedColumns, taskCodeStyle } from './data';

const pageMap: ObjType = {
    contractReturn: {
        detail: 'contractReturnDetail',
        setData: contractManageStore.setContractReturnDetail,
    },
    saleContractReturn: {
        detail: 'saleContractReturnDetail',
        setData: saleContractManageStore.setSaleContractReturnDetail,
    },
};

const getDefaultParams = (activeKey: string) => {
    return {
        m_contract: {
            return_status: {
                value: Number(activeKey), //0 待返还； 1 已返还； 2 无需返还  只能填写这三个值
                is_null: -1,
                is_precision: 1,
            },
            insert_time: {
                order_type: 'DESC',
            },
        },
    };
};

interface Props {
    page: string;
}
const Index = ({ page }: Props) => {
    const { addTabKeys } = tabsStore;
    const [activeKey, setActiveKey] = useState<string>('0');
    const [loading, setLoading] = useState<boolean>(false);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [selectedRows, setSelectedRows] = useState<Record<string, any>[]>([]);
    const [dataSource, setDataSource] = useState<any>([]);
    const [listData, setListData] = useState<TableListType>();
    const [pagesObj, setPagesObj] = useState<any>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>(getDefaultParams(activeKey));

    useEffect(() => {
        contractReturnList();
    }, [activeKey, pagesObj, requestParams]);

    // 合同列表
    const contractReturnList = async () => {
        setLoading(true);
        const { data, status, msg } = await request.post(apiMap.contractReturnList, {
            page: pagesObj.page,
            page_size: pagesObj.size,
            data_params: handleRequestParams(requestParams, fieldsMap),
        });
        const arr: ObjType[] = [];
        const columnsData = activeKey === '0' ? columns : returnedColumns;
        if (status.value === 200) {
            data.result.forEach((item: ObjType) => {
                let obj: ObjType = {
                    id: item.m_contract.id,
                    contractCode: item.m_contract.contract_code,
                };
                columnsData.forEach((subItem: ObjType) => {
                    obj[subItem.dataIndex] = subItem.props?.tableName
                        ? item[subItem.props.tableName][subItem.alias || subItem.dataIndex]
                        : item[subItem.dataIndex];
                });
                arr.push({
                    ...obj,
                    total_amount: item.m_contract.total_amount,
                    contract_code: (
                        <span
                            style={taskCodeStyle}
                            onClick={() => {
                                pageMap[page].setData({
                                    list: contractReturnList,
                                    contract_code: item.m_contract.contract_code,
                                });
                                addTabKeys(pageMap[page].detail);
                            }}
                        >
                            {item.m_contract.contract_code}
                        </span>
                    ),
                });
            });
        } else {
            message.error(msg);
        }
        setLoading(false);
        setDataSource(arr);
        setSelectedRowKeys([]);
        setListData(data);
    };

    const tabChange = (key: string) => {
        setActiveKey(key);
        setPagesObj({
            page: 1,
            size: 100,
        });
        setSelectedRowKeys([]);
        setSelectedRows([]);
        setDataSource([]);
        setLoading(false);
        setRequestParams(getDefaultParams(key));
    };

    // 复选框事件
    const onSelectChange = useCallback((selectedRowKeys: React.Key[], selectedRows: Record<string, any>[]) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(selectedRows);
    }, []);

    const tableItem = useMemo(() => {
        return (columns: Record<string, any>[]) => (
            <Table
                style={{ marginTop: '20px' }}
                columns={columns}
                loading={loading}
                listData={listData}
                pageSize={pagesObj}
                dataSource={dataSource}
                requestParams={requestParams}
                setRequestParams={setRequestParams}
                setPagesObj={setPagesObj}
                paginationPosition={'bottom'}
                scroll={{ x: activeKey === '0' ? 3360 : 3780, y: screen.availHeight - 480 }}
                rowSelection={{
                    selectedRowKeys: selectedRowKeys,
                    onChange: onSelectChange,
                }}
                onRefresh={contractReturnList}
                onDownload={downloadChange({
                    api: apiMap.contractReturnListExport,
                    databaseTable: 'm_contract',
                    ids: selectedRowKeys,
                    pagination: pagesObj,
                    requestParams: requestParams,
                })}
            >
                {page === 'contractReturn' && (
                    <Button
                        activeKey={activeKey}
                        selectedRowKeys={selectedRowKeys}
                        selectedRows={selectedRows}
                        list={contractReturnList}
                    />
                )}
            </Table>
        );
    }, [activeKey, loading, pagesObj, requestParams, dataSource, selectedRowKeys]);

    return (
        <div className="global-container">
            <BaseTabs
                activeKey={activeKey}
                onChange={tabChange}
                items={[
                    {
                        key: '0',
                        label: '待返还',
                        children: tableItem(columns),
                    },
                    {
                        key: '1',
                        label: '已返还',
                        children: tableItem(returnedColumns),
                    },
                    {
                        key: '2',
                        label: '无需返还',
                        children: tableItem(returnedColumns),
                    },
                ]}
            />
        </div>
    );
};
export default Index;
