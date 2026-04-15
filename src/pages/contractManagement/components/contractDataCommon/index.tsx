import React, { useEffect, useState, useCallback } from 'react';
import { message } from 'antd';
import Table from '@/components/table';
import Button from './buttons';
import request, { apiMap } from '@/server';
import { contractManageStore, saleContractManageStore, tabsStore } from '@/stores';
import { downloadChange } from '@/utils/request';
import { handleRequestParams, getItem } from '@/utils/tools';
import { columns, fieldsMap, taskCodeStyle } from './data';

const pageMap: ObjType = {
    contractData: {
        detail: 'contractDetail',
        setData: contractManageStore.setContractDetail,
    },
    saleContractData: {
        detail: 'saleContractDetail',
        setData: saleContractManageStore.setSaleContractDetail,
    },
};

interface Props {
    page: string;
}

const Index = ({ page }: Props) => {
    const { addTabKeys } = tabsStore;
    const [loading, setLoading] = useState<boolean>(false);
    const [dataSource, setDataSource] = useState<any>([]);
    const [listData, setListData] = useState<TableListType>();
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [selectedRows, setSelectedRows] = useState<ObjType[]>([]);
    const [pagesObj, setPagesObj] = useState<any>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({
        m_contract: {
            insert_time: {
                order_type: 'DESC',
            },
        },
    });

    useEffect(() => {
        contractList();
    }, [pagesObj, requestParams]);

    // 合同列表
    const contractList = useCallback(async () => {
        setLoading(true);
        const { data, status, msg } = await request.post(apiMap.contractList, {
            page: pagesObj.page,
            page_size: pagesObj.size,
            data_params: handleRequestParams(requestParams, fieldsMap),
        });
        const arr: ObjType[] = [];
        if (status.value === 200) {
            data.result.forEach((item: ObjType) => {
                let obj: ObjType = { id: item.m_contract.id, return_status: item.m_contract.return_status?.value };
                columns.forEach((subItem: ObjType) => {
                    obj[subItem.dataIndex] = subItem.props?.tableName
                        ? item[subItem.props.tableName][subItem.alias || subItem.dataIndex]
                        : item[subItem.dataIndex];
                });
                arr.push({
                    ...obj,
                    contract_code: (
                        <span
                            style={taskCodeStyle}
                            onClick={() => {
                                pageMap[page].setData({
                                    list: contractList,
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
    }, [pagesObj, requestParams]);

    // 复选框事件
    const onSelectChange = (selectedRowKeys: React.Key[], selectedRows: ObjType[]) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(selectedRows);
    };

    return (
        <div className="global-reset-container">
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
                scroll={{ x: 8500, y: screen.availHeight - 480 }}
                rowSelection={{
                    selectedRowKeys: selectedRowKeys,
                    onChange: onSelectChange,
                }}
                onRefresh={contractList}
                onDownload={downloadChange({
                    api: apiMap.contractListExport,
                    databaseTable: 'm_contract',
                    ids: selectedRowKeys,
                    pagination: pagesObj,
                    requestParams: handleRequestParams(requestParams, fieldsMap),
                })}
            >
                {page === 'contractData' && (
                    <Button selectedRowKeys={selectedRowKeys} selectedRows={selectedRows} list={contractList} />
                )}
            </Table>
        </div>
    );
};
export default Index;
