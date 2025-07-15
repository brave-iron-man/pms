import React, { useEffect, useState, useCallback, useMemo, act } from 'react';
import { message } from 'antd';
import Table from '@/components/table';
import { BaseTabs, BaseButton } from '@/uiComponents';
import request, { apiMap } from '@/server';
import { downloadChange } from '@/utils/request';
import { handleRequestParams } from '@/utils/tools';
import { tabsStore } from '@/stores';
import { columns, claimColumns, writeOffColumns } from './data';

const Index = () => {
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
    const [requestParams, setRequestParams] = useState<ObjType>({});

    useEffect(() => {
        // contractReturnList();
    }, [activeKey, pagesObj, requestParams]);

    // 合同列表
    const contractReturnList = async () => {
        setLoading(true);
        const { data, status, msg } = await request.post(apiMap.contractReturnList, {
            page: pagesObj.page,
            page_size: pagesObj.size,
            // data_params: handleRequestParams(requestParams, fieldsMap),
        });
        const arr: ObjType[] = [];
        if (status.value === 200) {
            data.result.forEach((item: ObjType) => {
                let obj: ObjType = { id: item.m_contract.id };
                // columns.forEach((subItem: ObjType) => {
                //     obj[subItem.dataIndex] = item[subItem.props.tableName][subItem.alias || subItem.dataIndex];
                // });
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
        // const params = JSON.parse(JSON.stringify(requestParams));
        // params.m_contract.return_status.value = Number(key);
        setActiveKey(key);
        // setRequestParams(params);
    };

    // 复选框事件
    const onSelectChange = useCallback((selectedRowKeys: React.Key[], selectedRows: Record<string, any>[]) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(selectedRows);
    }, []);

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
                scroll={{ x: 1800, y: 'calc(100vh - 340px)' }}
                rowSelection={{
                    selectedRowKeys: selectedRowKeys,
                    onChange: onSelectChange,
                }}
                //    onRefresh={contractReturnList}
                //    onDownload={downloadChange({
                //        api: apiMap.contractReturnListExport,
                //        databaseTable: 'm_contract',
                //        ids: selectedRowKeys,
                //        pagination: pagesObj,
                //        requestParams: handleRequestParams(requestParams, fieldsMap),
                //    })}
            >
                {activeKey === '0' && <BaseButton type="cancel">垫款认领</BaseButton>}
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
                        label: '未核销/未认领收款单',
                        children: tableItem(columns),
                    },
                    {
                        key: '1',
                        label: '已认领收款单',
                        children: tableItem(claimColumns),
                    },
                    {
                        key: '2',
                        label: '已核销收款单',
                        children: tableItem(writeOffColumns),
                    },
                ]}
            />
        </div>
    );
};
export default Index;
