import React, { useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { message } from 'antd';
import Table from '@/components/table';
import { contractReturnStore } from '@/stores';
import request, { apiMap } from '@/server';
import { downloadChange } from '@/utils/request';
import { columns } from './data';

const Index = () => {
    const { contractReturn } = contractReturnStore;
    const [loading, setLoading] = useState<boolean>(false);
    const [dataSource, setDataSource] = useState<any>([]);
    const [listData, setListData] = useState<TableListType>();
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [pagesObj, setPagesObj] = useState<any>({
        page: 1,
        size: 100,
    });

    const [requestParams, setRequestParams] = useState<ObjType>({
        p_contractreturn: {
            insert_time: {
                order_type: 'DESC',
            },
        },
    });

    useEffect(() => {
        if (!contractReturn.length) return;
        flushSync(() => {
            const params = JSON.parse(JSON.stringify(requestParams));
            params.m_contract.contract_code.value = contractReturn[0];
            setRequestParams(params);
        });
    }, [contractReturn]);

    useEffect(() => {
        contractRecordPage();
    }, [pagesObj, requestParams]);

    // 合同列表
    const contractRecordPage = async () => {
        setLoading(true);
        const { data, status, msg } = await request.post(apiMap.contractRecordPage, {
            page: pagesObj.page,
            page_size: pagesObj.size,
            data_params: requestParams,
        });
        const arr: ObjType[] = [];
        if (status.value === 200) {
            data.result.forEach((item: ObjType) => {
                let obj: ObjType = { id: item.m_contract.id };
                columns.forEach((subItem: ObjType) => {
                    obj[subItem.dataIndex] = item[subItem.props.tableName][subItem.dataIndex];
                });
                arr.push(obj);
            });
        } else {
            message.error(msg);
        }
        setLoading(false);
        setDataSource(arr);
        setSelectedRowKeys([]);
        setListData(data.result || null);
    };

    // 复选框事件
    const onSelectChange = useCallback((selectedRowKeys: React.Key[]) => {
        setSelectedRowKeys(selectedRowKeys);
    }, []);

    return (
        <div className="global-container">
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
                onRefresh={contractRecordPage}
                rowSelection={{
                    selectedRowKeys,
                    onChange: onSelectChange,
                }}
                onDownload={downloadChange({
                    api: apiMap.contractReturnListExport,
                    databaseTable: 'm_contract',
                    ids: selectedRowKeys,
                    pagination: pagesObj,
                    requestParams,
                })}
            />
        </div>
    );
};
export default Index;
