import React, { useEffect, useState, useCallback, useRef } from 'react';
import { message } from 'antd';
import { observer } from 'mobx-react-lite';
import Table from '@/components/table';
import request, { apiMap } from '@/server';
import { downloadChange } from '@/utils/request';
import { handleRequestParams } from '@/utils/tools';
import { receivableManageStore } from '@/stores';
import { columnsMap, fieldsMap } from './../data';

type Props = { tableType: string; scrollX: number };
const apis: Record<string, string> = {
    contract: apiMap.receivableDataContractList,
    invoice: apiMap.receivableDataInvoiceList,
    project: apiMap.receivableDataProjectList,
};
const Index = ({ tableType, scrollX }: Props) => {
    const { receivableData } = receivableManageStore;
    const [loading, setLoading] = useState<boolean>(false);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [dataSource, setDataSource] = useState<any>([]);
    const [listData, setListData] = useState<TableListType>();
    const [pagesObj, setPagesObj] = useState<any>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({
        m_contract: {
            id: {
                values: receivableData.ids,
                is_null: -1,
                is_precision: -1,
                order_type: 'DESC',
            },
        },
    });

    useEffect(() => {
        detailList();
    }, [receivableData, pagesObj, requestParams]);
    // 合同列表
    const detailList = async () => {
        const { data, status, msg } = await request.post(apis[tableType], {
            page: pagesObj.page,
            page_size: pagesObj.size,
            data_params: handleRequestParams(requestParams, fieldsMap),
        });
        const arr: ObjType[] = [];
        if (status.value === 200) {
            data.result.forEach((item: ObjType, index: number) => {
                let obj: ObjType =
                    tableType === 'contract'
                        ? { id: item.m_contract.id }
                        : tableType === 'invoice'
                          ? { id: index.toString() }
                          : { id: index.toString() };
                columnsMap[tableType].forEach((subItem: ObjType) => {
                    obj[subItem.dataIndex] = item[subItem.props.tableName]?.[subItem.alias || subItem.dataIndex];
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

    // 复选框事件
    const onSelectChange = useCallback((selectedRowKeys: React.Key[]) => {
        setSelectedRowKeys(selectedRowKeys);
    }, []);

    return (
        <Table
            style={{ marginTop: '20px' }}
            columns={columnsMap[tableType]}
            loading={loading}
            listData={listData}
            pageSize={pagesObj}
            dataSource={dataSource}
            requestParams={requestParams}
            setRequestParams={setRequestParams}
            setPagesObj={setPagesObj}
            scroll={{ x: scrollX, y: 600 }}
            rowSelection={{
                selectedRowKeys: selectedRowKeys,
                onChange: onSelectChange,
            }}
            onRefresh={detailList}
            // onDownload={downloadChange({
            //     api: apiMap.receivableDataListExport,
            //     databaseTable: 'm_contract',
            //     ids: selectedRowKeys,
            //     pagination: pagesObj,
            //     requestParams: handleRequestParams(requestParams, fieldsMap),
            // })}
        />
    );
};
export default observer(Index);
