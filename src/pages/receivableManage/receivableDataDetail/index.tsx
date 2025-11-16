import React, { useEffect, useMemo, useState } from 'react';
import { observer } from 'mobx-react-lite';
import HeaderDetail from '@/components/headerDetail';
import Collapse from '@/components/collapse';
import Table from './tableComponent';
import Button from './button';
import { tabsStore, receivableManageStore } from '@/stores';
import request, { apiMap } from '@/server';
import { marginBottom } from './data';
const Index = () => {
    const { removeTabKeys } = tabsStore;
    const { receivableData } = receivableManageStore;

    const items = useMemo(() => {
        return receivableData.activeKey === '0' || receivableData.activeKey === '3'
            ? [
                  {
                      key: '1',
                      label: '合同列表',
                      children: <Table tableType="contract" />,
                      style: marginBottom,
                  },
                  {
                      key: '2',
                      label: '发票列表',
                      children: <Table tableType="invoice" />,
                      style: marginBottom,
                  },
                  {
                      key: '3',
                      label: '项目应收',
                      children: <Table tableType="project" />,
                  },
              ]
            : receivableData.activeKey === '1'
            ? [
                  {
                      key: '1',
                      label: '合同列表',
                      children: <Table tableType="contract" />,
                      style: marginBottom,
                  },
                  {
                      key: '2',
                      label: '发票列表',
                      children: <Table tableType="invoice" />,
                      style: marginBottom,
                  },
              ]
            : [
                  {
                      key: '1',
                      label: '合同列表',
                      children: <Table tableType="contract" />,
                      style: marginBottom,
                  },
                  {
                      key: '3',
                      label: '项目应收',
                      children: <Table tableType="project" />,
                  },
              ];
    }, [receivableData]);
    return (
        <div className="detail-container">
            <HeaderDetail title="应收数据详情">
                <Button />
            </HeaderDetail>
            <Collapse defaultActiveKey={['1', '2', '3']} items={items} />
        </div>
    );
};
export default observer(Index);
