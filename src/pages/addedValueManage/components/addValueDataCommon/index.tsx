import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { message } from 'antd';
import dayjs from 'dayjs';
import Table from '@/components/table';
import { BaseTabs } from '@/uiComponents';
import Button from './button';
import request, { apiMap } from '@/server';
import { downloadChange } from '@/utils/request';
import { getItem, handleRequestParams } from '@/utils/tools';
import { columns, invocationColumns, disabledColumns, fieldsMap, activeKeyMap } from './data';

const scrollX: ObjType = {
    '-1': 3610,
    0: 3610,
    1: 3540,
    2: 3650,
};
const getDefaultParams = (key: string) => {
    return {
        m_contract: {
            insert_time: {
                order_type: 'DESC',
            },
            increment_status: {
                is_null: -1,
                is_precision: 1,
                value: activeKeyMap[key],
            },
        },
    };
};
interface Props {
    page: string;
}

const Index = ({ page }: Props) => {
    const [activeKey, setActiveKey] = useState<string>('-1');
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
        addValueDataList();
    }, [activeKey, pagesObj, requestParams]);

    // 合同列表
    const addValueDataList = async () => {
        setLoading(true);
        const { data, status, msg } = await request.post(apiMap.addValueDataList, {
            page: pagesObj.page,
            page_size: pagesObj.size,
            data_params: handleRequestParams(requestParams, fieldsMap),
        });
        const arr: ObjType[] = [];
        const columnsData = activeKey === '1' ? invocationColumns : activeKey === '2' ? disabledColumns : columns;
        if (status.value === 200) {
            data.result.forEach((item: ObjType) => {
                let obj: ObjType = { id: item.m_contract.id, sale_man_id: item.m_contract.sale_man_id };
                columnsData.forEach((subItem: ObjType) => {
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
        setLoading(false);
        setActiveKey(key);
        setSelectedRowKeys([]);
        setSelectedRows([]);
        setDataSource([]);
        setListData(undefined);
        setPagesObj({
            page: 1,
            size: 100,
        });
        setRequestParams(getDefaultParams(key));
    };

    // 复选框事件
    const onSelectChange = (selectedRowKeys: React.Key[], selectedRows: Record<string, any>[]) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(selectedRows);
    };

    const tableItem = useMemo(() => {
        return (columns: ObjType[]) => (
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
                scroll={{ x: scrollX[activeKey], y: screen.availHeight - 480 }}
                rowSelection={{
                    type: 'radio',
                    selectedRowKeys: selectedRowKeys,
                    onChange: onSelectChange,
                }}
                onRefresh={addValueDataList}
                onDownload={downloadChange({
                    api: apiMap.addValueDataListExport,
                    databaseTable: 'm_contract',
                    ids: selectedRowKeys,
                    pagination: pagesObj,
                    requestParams,
                })}
            >
                <Button
                    page={page}
                    activeKey={activeKey}
                    selectedRowKeys={selectedRowKeys}
                    list={addValueDataList}
                    selectedRows={selectedRows}
                />
            </Table>
        );
    }, [activeKey, loading, pagesObj, requestParams, dataSource, selectedRowKeys]);

    return (
        <div className="global-container">
            <BaseTabs
                activeKey={activeKey}
                onChange={tabChange}
                items={
                    page === 'addValueData'
                        ? [
                              {
                                  key: '-1',
                                  label: '增值活动管理',
                                  children: tableItem(columns),
                              },
                              {
                                  key: '0',
                                  label: '预增值管理',
                                  children: tableItem(columns),
                              },
                              {
                                  key: '1',
                                  label: '增值启用管理',
                                  children: tableItem(invocationColumns),
                              },
                              {
                                  key: '2',
                                  label: '增值禁用管理',
                                  children: tableItem(disabledColumns),
                              },
                          ]
                        : [
                              {
                                  key: '-1',
                                  label: '增值活动管理',
                                  children: tableItem(columns),
                              },
                              {
                                  key: '0',
                                  label: '预增值管理',
                                  children: tableItem(columns),
                              },
                              {
                                  key: '1',
                                  label: '增值启用管理',
                                  children: tableItem(invocationColumns),
                              },
                          ]
                }
            />
        </div>
    );
};
export default Index;
