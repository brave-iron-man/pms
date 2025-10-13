import { useCallback, useEffect, useState } from 'react';
import { useLoading } from '@/hooks';
import { observer } from 'mobx-react-lite';
import request, { apiMap } from '@/server';
import { Table } from 'antd';

interface IProps {
    deptLevel: 0 | 1 | 2 | 3;
    dataSource: ObjType[];
    loading: boolean;
}

const COLUMN_MAP = {
    0: {
        name: '所属部门',
        field: 'deptName',
    },
    1: {
        name: '所属大区',
        field: 'regionName',
    },
    2: {
        name: '所属区域',
        field: 'areaName',
    },
    3: {
        name: '所属销售',
        field: 'salesName',
    },
};

const Index: React.FC<IProps> = (props) => {
    const { deptLevel, dataSource, loading } = props;
    const column: any = [
        {
            title: COLUMN_MAP[deptLevel].name,
            dataIndex: 'name',
            width: 120,
        },
        {
            title: '总开题信用金额',
            dataIndex: 'total_credit_quota',
            width: 170,
        },
        {
            title: '使用中开题信用金额',
            dataIndex: 'exec_credit_quota',
            width: 170,
        },
        {
            title: '未逾期开题信用金额',
            dataIndex: 'current_credit_quota',
            width: 170,
        },
        {
            title: '已逾期开题信用金额',
            dataIndex: 'delinquent_credit_quota',
            width: 160,
        },
        {
            title: '平均核销周期/天',
            width: 150,
        },
    ];

    return (
        <Table
            columns={column}
            loading={loading}
            dataSource={dataSource}
            style={{ marginTop: '20px', marginBottom: '30px' }}
            scroll={{ x: 1000 }}
            rowKey={'depart_id'}
            pagination={false}
        />
    );
};

export default observer(Index);
