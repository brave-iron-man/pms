import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { message } from 'antd';
import Table from '@/components/table';
import { BaseTabs } from '@/uiComponents';
import Button from './button';
import request, { apiMap } from '@/server';
import { downloadChange } from '@/utils/request';
import { handleRequestParams } from '@/utils/tools';
import { columns, fieldsMap } from './data';

interface Props {
    page?: string;
}
const Index = ({ page = 'receivableData' }: Props) => {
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
    const [requestParams, setRequestParams] = useState<ObjType>({
        m_contract: {
            contract_code: {
                is_null: -1,
                is_precision: -1,
                order_type: 'DESC',
            },
        },
    });

    useEffect(() => {
        receivableDataList();
    }, [activeKey, pagesObj, requestParams]);

    // 应收数据列表
    const receivableDataList = async () => {
        setLoading(true);
        const { data, status, msg } = await request.post(apiMap.receivableDataList + activeKey, {
            page: pagesObj.page,
            page_size: pagesObj.size,
            data_params: handleRequestParams(requestParams, fieldsMap),
        });
        const arr: ObjType[] = [];
        if (status.value === 200) {
            data.result.forEach((item: ObjType) => {
                let obj: ObjType = { id: item.m_contract.id };
                columns.forEach((subItem: ObjType) => {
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
        setListData(data);
    };

    const tabChange = (key: string) => {
        setActiveKey(key);
        setPagesObj({ page: 1, size: 100 });
        setSelectedRowKeys([]);
        setSelectedRows([]);
        setDataSource([]);
        setListData(undefined);
        setLoading(false);
        setPagesObj({ page: 1, size: 100 });
        setRequestParams({
            m_contract: {
                contract_code: {
                    is_null: -1,
                    is_precision: -1,
                    order_type: 'DESC',
                },
            },
        });
    };

    // 复选框事件
    const onSelectChange = (selectedRowKeys: React.Key[], selectedRows: Record<string, any>[]) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(selectedRows);
    };

    const tableItem = useMemo(() => {
        return (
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
                scroll={{ x: 8770, y: screen.availHeight - 480 }}
                rowSelection={{
                    selectedRowKeys: selectedRowKeys,
                    onChange: onSelectChange,
                }}
                onRefresh={receivableDataList}
                onDownload={downloadChange({
                    api: apiMap.receivableDataListExport + activeKey,
                    databaseTable: 'm_contract',
                    ids: selectedRowKeys,
                    pagination: pagesObj,
                    requestParams: handleRequestParams(requestParams, fieldsMap),
                })}
            >
                <Button
                    page={page}
                    activeKey={activeKey}
                    selectedRowKeys={selectedRowKeys}
                    selectedRows={selectedRows}
                    list={receivableDataList}
                />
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
                        label: '应收总表',
                        children: tableItem,
                    },
                    {
                        key: '1',
                        label: '开票应收',
                        children: tableItem,
                    },
                    {
                        key: '2',
                        label: '项目应收',
                        children: tableItem,
                    },
                    {
                        key: '3',
                        label: '项目应收-未开票',
                        children: tableItem,
                    },
                ]}
            />
        </div>
    );
};
export default Index;
