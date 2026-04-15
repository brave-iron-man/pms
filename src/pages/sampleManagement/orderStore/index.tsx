import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { message } from 'antd';
import Table from '@/components/table';
import { BaseTabs } from '@/uiComponents';
import Button from './button';
import request, { apiMap } from '@/server';
import { downloadChange } from '@/utils/request';
import { handleRequestParams } from '@/utils/tools';
import { getColumns, fieldsMap } from './data';

const Index = () => {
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
        l_sampleorder: {},
    });

    useEffect(() => {
        getSaleOrderList();
    }, [activeKey, pagesObj, requestParams]);

    // 订单库列表
    const getSaleOrderList = async () => {
        setLoading(true);
        const { data, status, msg } = await request.post(apiMap.getSaleOrderList + (Number(activeKey) + 300), {
            page: pagesObj.page,
            page_size: pagesObj.size,
            data_params: handleRequestParams(requestParams, fieldsMap),
        });
        const arr: ObjType[] = [];
        if (status.value === 200) {
            console.log(data.result);

            data.result.forEach((item: ObjType) => {
                let obj: ObjType = { id: item.l_sampleorder.id };
                const col = getColumns(activeKey);
                col.forEach((node: ObjType) => {
                    const { dataIndex } = node;
                    if (dataIndex !== '')
                        obj[dataIndex] = (item[node.props.tableName] && item[node.props.tableName][dataIndex]) || '';
                    if (dataIndex === 'residue_day' || dataIndex === 'total_day') obj[dataIndex] = item[dataIndex];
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
    };

    // 复选框事件
    const onSelectChange = useCallback((selectedRowKeys: React.Key[], selectedRows: Record<string, any>[]) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(selectedRows);
    }, []);

    const tableItem = useMemo(() => {
        return (
            <Table
                key={'id'}
                style={{ marginTop: '20px' }}
                columns={getColumns(activeKey)}
                loading={loading}
                listData={listData}
                pageSize={pagesObj}
                dataSource={dataSource}
                requestParams={requestParams}
                setRequestParams={setRequestParams}
                setPagesObj={setPagesObj}
                paginationPosition={'bottom'}
                scroll={{ x: 3300, y: screen.availHeight - 480 }}
                rowSelection={{
                    selectedRowKeys: selectedRowKeys,
                    onChange: onSelectChange,
                }}
                onRefresh={getSaleOrderList}
                onDownload={downloadChange({
                    api: apiMap.saleOrderExport + (Number(activeKey) + 300),
                    databaseTable: 'l_sampleorder',
                    ids: selectedRowKeys,
                    pagination: pagesObj,
                    requestParams: handleRequestParams(requestParams, fieldsMap),
                })}
            >
                {(activeKey === '0' || activeKey === '1') && (
                    <Button
                        activeKey={activeKey}
                        selectedRowKeys={selectedRowKeys}
                        selectedRows={selectedRows}
                        list={getSaleOrderList}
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
                        label: '订单总库',
                        children: tableItem,
                    },
                    {
                        key: '1',
                        label: '待处理',
                        children: tableItem,
                    },
                    {
                        key: '2',
                        label: '预处理',
                        children: tableItem,
                    },
                    {
                        key: '3',
                        label: '已处理',
                        children: tableItem,
                    },
                ]}
            />
        </div>
    );
};
export default Index;
