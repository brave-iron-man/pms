import React, { Component } from 'react';
import { Table } from 'antd';
import HeaderDetail from '@/components/headerDetail';
import Collapse from '@/components/collapse';
import { BaseButton } from '@/uiComponents';
import { marginBottom, contractColumns, invoiceColumns, projectColumns } from './data';
const Index = () => {
    return (
        <div className="detail-container">
            <HeaderDetail title="应收数据详情">
                <BaseButton type="cancel">提交</BaseButton>
            </HeaderDetail>
            <Collapse
                defaultActiveKey={['1', '2', '3']}
                items={[
                    {
                        key: '1',
                        label: '合同列表',
                        children: (
                            <Table
                                columns={contractColumns}
                                dataSource={[]}
                                pagination={false}
                                scroll={{ x: 1800, y: 600 }}
                            />
                        ),
                        style: marginBottom,
                    },
                    {
                        key: '2',
                        label: '发票列表',
                        children: (
                            <Table
                                columns={invoiceColumns}
                                dataSource={[]}
                                pagination={false}
                                scroll={{ x: 1800, y: 600 }}
                            />
                        ),
                        style: marginBottom,
                    },
                    {
                        key: '3',
                        label: '项目应收',
                        children: (
                            <Table
                                columns={projectColumns}
                                dataSource={[]}
                                pagination={false}
                                scroll={{ x: 1800, y: 600 }}
                            />
                        ),
                    },
                ]}
            />
        </div>
    );
};
export default Index;
