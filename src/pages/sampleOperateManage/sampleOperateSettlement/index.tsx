import React, { useState, useEffect, useMemo } from 'react';
import { message } from 'antd';
import Table from '@/components/table';
import { BaseTabs } from '@/uiComponents';
import Button from './button';
import request, { apiMap } from '@/server';
import { downloadChange } from '@/utils/request';
import { handleRequestParams } from '@/utils/tools';
import { tabsStore, sampleManageStore } from '@/stores';
import { columnsMap, tagMap } from './data';

const Index = () => {
    const { addTabKeys } = tabsStore;
    const { setSampleSettlement } = sampleManageStore;
    const [activeKey, setActiveKey] = useState<string>('1');
    const [loading, setLoading] = useState<boolean>(false);
    const [dataSource, setDataSource] = useState<any>([]);
    const [listData, setListData] = useState<TableListType>();
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [selectedRows, setSelectedRows] = useState<any>([]);
    const [pagesObj, setPagesObj] = useState<any>({
        page: 1,
        size: 100,
    });

    const [requestParams, setRequestParams] = useState<ObjType>({
        pl_operaterecord: {
            operate_time: {
                order_type: 'DESC',
            },
        },
    });

    useEffect(() => {
        sampleSettlementList();
    }, [activeKey, pagesObj, requestParams]);

    // 列表
    const sampleSettlementList = async () => {
        setLoading(true);
        const { data, status, msg } = await request.post(apiMap.sampleSettlementList + tagMap[activeKey], {
            page: pagesObj.page,
            page_size: pagesObj.size,
            data_params: handleRequestParams(requestParams),
        });
        const arr: ObjType[] = [];
        if (status.value === 200) {
            data.result.forEach((item: ObjType) => {
                let obj: ObjType = { id: activeKey === '1' ? item.o_ordertask.id : item.o_proposaltask.id };
                columnsMap[activeKey].forEach((col: ObjType) => {
                    obj[col.dataIndex] = item[col.props.tableName][col.dataIndex];
                    if (col.dataIndex === 'task_code') {
                        obj.task_code = goDetail(item);
                    }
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

    const goDetail = (item: ObjType) => {
        return (
            <span
                className="global-highlight-entry"
                onClick={() => {
                    setSampleSettlement({
                        disabled: true,
                        taskId: item.o_proposaltask.id,
                        list: sampleSettlementList,
                    });
                    addTabKeys('sampleOperateSettlementDetail');
                }}
            >
                {item.o_proposaltask.task_code}
            </span>
        );
    };

    // 复选框事件
    const onSelectChange = (selectedRowKeys: React.Key[], selectedRows: any) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(selectedRows);
    };

    const tabChange = (key: string) => {
        setActiveKey(key);
    };

    const customTable = useMemo(
        () => (
            <Table
                style={{ marginTop: '20px' }}
                columns={columnsMap[activeKey]}
                loading={loading}
                listData={listData}
                pageSize={pagesObj}
                dataSource={dataSource}
                requestParams={requestParams}
                setRequestParams={setRequestParams}
                setPagesObj={setPagesObj}
                paginationPosition={'bottom'}
                scroll={{ x: 2000, y: screen.availHeight - 480 }}
                rowSelection={{
                    selectedRowKeys: selectedRowKeys,
                    onChange: onSelectChange,
                }}
                onRefresh={sampleSettlementList}
                onDownload={downloadChange({
                    api: apiMap.sampleSettlementListExport + tagMap[activeKey],
                    databaseTable: activeKey === '1' ? 'o_ordertask' : 'o_proposaltask',
                    ids: selectedRowKeys,
                    pagination: pagesObj,
                    requestParams: handleRequestParams(requestParams),
                })}
            >
                {activeKey === '1' && (
                    <Button selectedRows={selectedRows} selectedRowKeys={selectedRowKeys} list={sampleSettlementList} />
                )}
            </Table>
        ),
        [activeKey, loading, pagesObj, requestParams, dataSource, selectedRowKeys],
    );

    return (
        <div className="global-reset-container">
            <BaseTabs
                defaultActiveKey="1"
                onChange={tabChange}
                items={[
                    {
                        label: '待结算',
                        key: '1',
                        children: customTable,
                    },
                    {
                        label: '已结算',
                        key: '2',
                        children: customTable,
                    },
                ]}
            />
        </div>
    );
};

export default Index;
