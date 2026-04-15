import React, { useCallback, useEffect, useState } from 'react';
import { BaseButton, BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import Table from '@/components/table';
import { useLoading } from '@/hooks';
import { columns } from './data';

const Index = () => {
    const [loading, withLoading] = useLoading();
    const [dataSource, setDataSource] = useState<ObjType[]>([]);
    const [listData, setListData] = useState<TableListType>();
    const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({
        p_settlementchangetask: {
            data_status: {
                value: 0,
                is_null: -1,
                is_precision: 1,
            },
        },
        pl_operaterecord: {
            operate_type: {
                value: 1133,
                is_null: -1,
                is_precision: 1,
            },
        },
    });

    // 待结算列表
    const getWaitSettleList = useCallback(async () => {
        try {
            const res = await request.post(apiMap.getSettlementChangeList, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            const { status, data } = res;
            if (status.value === 200) {
                const dataArr = data.result.map((item: ObjType) => {
                    return {
                        id: item.p_settlement.id,
                        task_code: item.p_settlementchangetask.task_code,
                        status: item.p_settlementchangetask.status,
                        change_type: item.p_settlementchangetask.change_type,
                        settlement_code: item.p_settlement.settlement_code,
                        business_name: item.p_settlementchangetask.business_name,
                        insert_username: item.p_settlementchangetask.insert_username,
                        remark: item.p_settlementchangetask.remark,
                        insert_time: item.p_settlementchangetask.insert_time,
                    };
                });
                setDataSource(dataArr);
                setListData(data);
            }
        } catch (err) {
            console.log(err);
        }
    }, [pagesObj, requestParams]);

    const downloadList = async () => {
        try {
            const { status, data } = await request.post(apiMap.excelSettlementChangeList, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            if (status.value === 200) {
                window.open(data.url, '_self');
            }
        } catch (err) {
            console.log(err);
        }
    };

    const onSelectChange = useCallback((selectedRowKeys: any) => {
        setSelectedRowKeys(selectedRowKeys);
    }, []);

    useEffect(() => {
        withLoading(getWaitSettleList());
    }, [pagesObj, requestParams]);

    return (
        <div className="global-container">
            <div style={{ marginTop: '20px' }}>
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getWaitSettleList}
                    onDownload={downloadList}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={'bottom'}
                    dataSource={dataSource}
                    scroll={{ x: 1000, y: screen.availHeight - 480 }}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                />
            </div>
        </div>
    );
};

export default Index;
