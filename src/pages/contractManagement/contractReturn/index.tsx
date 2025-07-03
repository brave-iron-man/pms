import React, { useCallback, useEffect, useState, useMemo } from 'react';
import { BaseButton, BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import Table from '@/components/table';
import Button from './components/button';
import { useLoading } from '@/hooks';
import { tabsStore } from '@/stores';
import { columns } from './data';

const Index = () => {
    const { addTabKeys } = tabsStore;
    const [activeKey, setActiveKey] = useState<string>('1');
    const [selectedRowKeys, setSelectRowKeys] = useState<React.Key[]>([]);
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

    const tableItem = useMemo(() => {
        return (
            <Table
                style={{ marginTop: '20px' }}
                columns={columns}
                loading={loading}
                listData={listData}
                pageSize={pagesObj}
                //   onRefresh={getPrimerList}
                paginationPosition={'bottom'}
                dataSource={dataSource}
                //   onParamsChange={tableChange}
                scroll={{ x: 1800 }}
                requestParams={{}}
                setRequestParams={() => {}}
            >
                <Button activeKey={activeKey} selectedRowKeys={selectedRowKeys} list={() => {}} />
            </Table>
        );
    }, [activeKey, pagesObj, requestParams]);

    return (
        <div className="global-container">
            <BaseTabs
                activeKey={activeKey}
                onChange={tabChange}
                items={[
                    {
                        key: '1',
                        label: '待返还',
                        children: tableItem,
                    },
                    {
                        key: '2',
                        label: '已返还',
                        children: tableItem,
                    },
                    {
                        key: '3',
                        label: '无需返还',
                        children: tableItem,
                    },
                ]}
            />
        </div>
    );
};
export default Index;
