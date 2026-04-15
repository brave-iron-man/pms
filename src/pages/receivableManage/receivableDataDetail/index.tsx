import React, { useEffect, useMemo, useState } from 'react';
import { observer } from 'mobx-react-lite';
import HeaderDetail from '@/components/headerDetail';
import Collapse from '@/components/collapse';
import Table from './tableComponent';
import Button from './button';
import { tabsStore, receivableManageStore, saleReceivableManageStore } from '@/stores';
import request, { apiMap } from '@/server';
import { marginBottom } from './data';

const pageMap: ObjType = {
    receivableData: {
        detail: 'receivableDataDetail',
        data: receivableManageStore.receivableData,
    },
    saleReceivableData: {
        detail: 'saleReceivableDataDetail',
        data: saleReceivableManageStore.saleReceivableData,
    },
};
interface Props {
    page?: string;
}
const Index = ({ page = 'receivableData' }: Props) => {
    const { type, ids, activeKey } = pageMap[page].data;

    const items = useMemo(() => {
        return activeKey === '0' || activeKey === '3'
            ? [
                  {
                      key: '1',
                      label: '合同列表',
                      children: <Table tableType="contract" scrollX={3250} />,
                      style: marginBottom,
                  },
                  {
                      key: '2',
                      label: '发票列表',
                      children: <Table tableType="invoice" scrollX={2660} />,
                      style: marginBottom,
                  },
                  {
                      key: '3',
                      label: '项目应收',
                      children: <Table tableType="project" scrollX={2200} />,
                  },
              ]
            : activeKey === '1'
              ? [
                    {
                        key: '1',
                        label: '合同列表',
                        children: <Table tableType="contract" scrollX={3250} />,
                        style: marginBottom,
                    },
                    {
                        key: '2',
                        label: '发票列表',
                        children: <Table tableType="invoice" scrollX={2660} />,
                        style: marginBottom,
                    },
                ]
              : [
                    {
                        key: '1',
                        label: '合同列表',
                        children: <Table tableType="contract" scrollX={3250} />,
                        style: marginBottom,
                    },
                    {
                        key: '3',
                        label: '项目应收',
                        children: <Table tableType="project" scrollX={2200} />,
                    },
                ];
    }, [pageMap[page].data]);
    return (
        <div className="detail-container">
            <HeaderDetail title="应收数据详情">
                <Button type={type} ids={ids} activeKey={activeKey} detail={pageMap[page].detail} />
            </HeaderDetail>
            <Collapse defaultActiveKey={['1', '2', '3']} items={items} />
        </div>
    );
};
export default observer(Index);
