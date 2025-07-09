<<<<<<< HEAD
import React, { useCallback, useEffect, useState } from "react";
import { message } from "antd";
import Table from "@/components/table";
import request, { apiMap } from "@/server";
import { downloadChange } from "@/utils/request";
import { contractManageStore } from "@/stores";
import { observer } from "mobx-react-lite";
import { columns } from "./data";

const getInitialData = (value: React.Key) => {
  return value
    ? {
        m_contract: {
          contract_code: {
            is_null: -1,
            is_precision: -1,
            value: value,
          },
        },
      }
    : undefined;
};
=======
import React, { useCallback, useEffect, useState } from 'react';
import { observer } from 'mobx-react-lite';
import { message } from 'antd';
import Table from '@/components/table';
import request, { apiMap } from '@/server';
import { downloadChange } from '@/utils/request';
import { contractManageStore } from '@/stores';
import { handleRequestParams } from '@/utils/tools';
import { columns, fieldsMap } from './data';
>>>>>>> 2e12e96258630a08155f3c539219026fe7d89449

const Index = () => {
  const { contractReturn } = contractManageStore;
  const [loading, setLoading] = useState<boolean>(false);
  const [dataSource, setDataSource] = useState<any>([]);
  const [listData, setListData] = useState<TableListType>();
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [pagesObj, setPagesObj] = useState<any>({
    page: 1,
    size: 100,
  });

<<<<<<< HEAD
  const [requestParams, setRequestParams] = useState<ObjType>({
    ...getInitialData(contractReturn),
    p_contractreturn: {
      insert_time: {
        order_type: "DESC",
      },
    },
  });

  // useEffect(() => {
  //     // 判断催返记录表页面是否已经存在，如果存在走监听，不存在走赋值
  //     const contractReturnChnage = (e: Record<string, any>) => {
  //         const params = JSON.parse(JSON.stringify(requestParams));
  //         if (params?.m_contract?.contract_code) {
  //             params.m_contract.contract_code.value = contractReturn;
  //         } else {
  //             params.m_contract = {
  //                 contract_code: {
  //                     is_null: -1,
  //                     is_precision: -1,
  //                     value: contractReturn,
  //                 },
  //             };
  //         }
  //         setRequestParams(params);
  //     };
  //     window.addEventListener('contractReturn', contractReturnChnage);

  //     return () => {
  //         window.removeEventListener('contractReturn', contractReturnChnage);
  //     };
  // }, []);

  useEffect(() => {
    contractRecordPage();
  }, [pagesObj, requestParams, contractReturn]);

  // 合同列表
  const contractRecordPage = async () => {
    setLoading(true);
    const { data, status, msg } = await request.post(
      apiMap.contractRecordPage,
      {
        page: pagesObj.page,
        page_size: pagesObj.size,
        data_params: requestParams,
      }
=======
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
                    requestParams: handleRequestParams(requestParams, fieldsMap),
                })}
            />
        </div>
>>>>>>> 2e12e96258630a08155f3c539219026fe7d89449
    );
    const arr: ObjType[] = [];
    if (status.value === 200) {
      data.result.forEach((item: ObjType) => {
        let obj: ObjType = { id: item.m_contract.id };
        columns.forEach((subItem: ObjType) => {
          obj[subItem.dataIndex] =
            item[subItem.props.tableName][subItem.dataIndex];
        });
        arr.push(obj);
      });
    } else {
      message.error(msg);
    }
    console.log(arr);
    setLoading(false);
    setDataSource(arr);
    setSelectedRowKeys([]);
    setListData(data?.result);
  };

  // 复选框事件
  const onSelectChange = useCallback((selectedRowKeys: React.Key[]) => {
    setSelectedRowKeys(selectedRowKeys);
  }, []);

  return (
    <div className="global-container">
      <Table
        style={{ marginTop: "20px" }}
        columns={columns}
        loading={loading}
        listData={listData}
        pageSize={pagesObj}
        dataSource={dataSource}
        requestParams={requestParams}
        setRequestParams={setRequestParams}
        setPagesObj={setPagesObj}
        paginationPosition={"bottom"}
        scroll={{ x: 1800, y: "calc(100vh - 340px)" }}
        onRefresh={contractRecordPage}
        rowSelection={{
          selectedRowKeys,
          onChange: onSelectChange,
        }}
        onDownload={downloadChange({
          api: apiMap.contractReturnListExport,
          databaseTable: "m_contract",
          ids: selectedRowKeys,
          pagination: pagesObj,
          requestParams,
        })}
      />
    </div>
  );
};
<<<<<<< HEAD

export default Index;
=======
export default observer(Index);
>>>>>>> 2e12e96258630a08155f3c539219026fe7d89449
