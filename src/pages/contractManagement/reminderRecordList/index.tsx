import React, { useCallback, useEffect, useState } from 'react';
import { observer } from 'mobx-react-lite';
import { message } from 'antd';
import Table from '@/components/table';
import request, { apiMap } from '@/server';
import { downloadChange } from '@/utils/request';
import { contractManageStore } from '@/stores';
import { handleRequestParams } from '@/utils/tools';
import { columns, fieldsMap } from './data';

const Index = () => {
    const { contractReturn, setContractReturn } = contractManageStore;
    const [loading, setLoading] = useState<boolean>(false);
    const [dataSource, setDataSource] = useState<any>([]);
    const [listData, setListData] = useState<TableListType>();
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [pagesObj, setPagesObj] = useState<any>({
        page: 1,
        size: 100,
    });

    const [requestParams, setRequestParams] = useState<ObjType>({
        // 默认参数
        ...(contractReturn.contract_code
            ? {
                  m_contract: {
                      contract_code: {
                          is_null: -1,
                          is_precision: -1,
                          value: contractReturn.contract_code,
                      },
                  },
              }
            : {}),
        p_contractreturn: {
            insert_time: {
                order_type: 'DESC',
            },
        },
    });

    useEffect(() => {
        // 重置查看催返记录数据
        return () => {
            setContractReturn({
                contract_code: '',
                isInitial: true,
            });
        };
    }, []);

    useEffect(() => {
        // 判断是否是第一次渲染，如果是，则不执行
        if (contractReturn.isInitial) return;
        const params = JSON.parse(JSON.stringify(requestParams));
        if (params?.m_contract?.contract_code) {
            params.m_contract.contract_code.value = contractReturn.contract_code;
        } else {
            params.m_contract = {
                contract_code: {
                    is_null: -1,
                    is_precision: -1,
                    value: contractReturn.contract_code,
                },
            };
        }
        setRequestParams(params);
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
            data_params: handleRequestParams(requestParams, fieldsMap),
        });
        const arr: ObjType[] = [];
        if (status.value === 200) {
            data.result.forEach((item: ObjType) => {
                let obj: ObjType = { id: item.p_contractreturn.id };
                columns.forEach((subItem: ObjType) => {
                    obj[subItem.dataIndex] = subItem.props?.tableName
                        ? item[subItem.props.tableName][subItem.alias || subItem.dataIndex]
                        : item[subItem.dataIndex];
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
        <div className="global-container" style={{ paddingTop: 20 }}>
            <Table
                style={{ marginTop: 20 }}
                columns={columns}
                loading={loading}
                listData={listData}
                pageSize={pagesObj}
                dataSource={dataSource}
                requestParams={requestParams}
                setRequestParams={setRequestParams}
                setPagesObj={setPagesObj}
                paginationPosition={'bottom'}
                scroll={{ x: 2830, y: screen.availHeight - 480 }}
                onRefresh={contractRecordPage}
                rowSelection={{
                    selectedRowKeys,
                    onChange: onSelectChange,
                }}
                onDownload={downloadChange({
                    api: apiMap.contractRecordPageExport,
                    databaseTable: 'p_contractreturn',
                    ids: selectedRowKeys,
                    pagination: pagesObj,
                    requestParams: handleRequestParams(requestParams, fieldsMap),
                })}
            />
        </div>
    );
};

export default observer(Index);
