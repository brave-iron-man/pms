import React, { useCallback, useEffect, useState } from 'react';
import { BaseButton, BaseTabs } from '@/uiComponents';
import Table from '@/components/table';
import Button from './components/buttons';
import { tabsStore } from '@/stores';
import request, { apiMap } from '@/server';
import { columns } from './data';
import { message } from 'antd';
const Index = () => {
    const [loading, setLoading] = useState<boolean>(false);
    const [dataSource, setDataSource] = useState<any>([]);
    const [listData, setListData] = useState<TableListType>();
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
    const contractList = async () => {
        setLoading(true);
        const { data, status, msg } = await request.post(apiMap.contractList, {
            page: pagesObj.page,
            page_size: pagesObj.size,
            data_params: requestParams,
        });
        setLoading(false);
        if (status.value === 200) {
            const arr: ObjType[] = [];
            data.result.forEach((item: ObjType) => {
                let obj: ObjType = { id: item.m_contract.id };
                columns.forEach((subItem: ObjType) => {
                    obj[subItem.dataIndex] = item[subItem.props.tableName][subItem.dataIndex];
                });
                arr.push(obj);
            });
            setListData(data);
            setDataSource(arr);
        } else {
            message.error(msg);
        }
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
                paginationPosition={'bottom'}
                scroll={{ x: 1800, y: 'calc(100vh - 340px)' }}
                //   onParamsChange={tableChange}
                onRefresh={contractList}
            >
                <Button />
            </Table>
        </div>
    );
};
export default Index;
