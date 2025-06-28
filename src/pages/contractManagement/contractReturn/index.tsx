import React, { useCallback, useEffect, useState } from 'react';
import { BaseButton, BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import Table from '@/components/table';
import { useLoading } from '@/hooks';
import { tabsStore } from '@/stores';
import { column } from './data';

const Index = () => {
    const { addTabKeys } = tabsStore;
    const [activeKey, setActiveKey] = useState<string>('1');
    const [loading, withLoading] = useLoading();
    const [dataSource, setDataSource] = useState<any>([]);
    const [listData, setListData] = useState<TableListType>();
    const [pagesObj, setPagesObj] = useState<any>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({});

    const tabChange = (key: string) => {
        setActiveKey(key);
    };

    const tabItems = [
        {
            key: '1',
            label: '待返还',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={column}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    //   onRefresh={getPrimerList}
                    paginationPosition={'bottom'}
                    dataSource={dataSource}
                    //   onParamsChange={tableChange}
                    scroll={{ x: 1800 }}
                >
                    <BaseButton type="cancel" iconType="symbol" icon="icon-primer">
                        生成对账单
                    </BaseButton>
                </Table>
            ),
        },
        {
            key: '2',
            label: '已返还',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={column}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    //   onRefresh={getPrimerList}
                    paginationPosition={'bottom'}
                    dataSource={dataSource}
                    //   onParamsChange={tableChange}
                    scroll={{ x: 1800 }}
                >
                    <BaseButton type="cancel" iconType="symbol" icon="icon-primer">
                        生成对账单
                    </BaseButton>
                </Table>
            ),
        },
        {
            key: '3',
            label: '无需返还',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={column}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    //   onRefresh={getPrimerList}
                    paginationPosition={'bottom'}
                    dataSource={dataSource}
                    //   onParamsChange={tableChange}
                    scroll={{ x: 1800 }}
                >
                    <BaseButton type="cancel" iconType="symbol" icon="icon-primer">
                        生成对账单
                    </BaseButton>
                </Table>
            ),
        },
    ];
    return (
        <div className="global-container">
            <BaseTabs activeKey={activeKey} onChange={tabChange} items={tabItems} />
        </div>
    );
};
export default Index;
