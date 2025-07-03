import React, { useCallback, useEffect, useState } from 'react';
import { BaseButton, BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import Table from '@/components/table';
import { useLoading } from '@/hooks';
import { tabsStore } from '@/stores';
import { contractReturnStore } from '@/stores';
import { columns } from './data';

const Index = () => {
    const { addTabKeys } = tabsStore;
    const { contractReturn } = contractReturnStore;
    const [activeKey, setActiveKey] = useState<string>('1');
    const [loading, withLoading] = useLoading();
    const [dataSource, setDataSource] = useState<any>([]);
    const [listData, setListData] = useState<TableListType>();
    const [pagesObj, setPagesObj] = useState<any>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({});
    return (
        <div className="global-container">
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
                <BaseButton type="cancel" iconType="symbol" icon="icon-primer">
                    生成对账单
                </BaseButton>
            </Table>
        </div>
    );
};
export default Index;
