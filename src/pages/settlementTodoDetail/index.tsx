import React, { Component } from 'react';
import { Table } from 'antd';
import HeaderDetial from '@/components/headerDetail';
import SubTitle from '@/components/subTitle';
import { BaseButton } from '@/uiComponents';
import request, { apiMap } from '@/server';
import {
    operationSettlementColumns,
    settlementBaseColumns,
    customerSettlementColumns,
    emailColumns,
    emailedColumns,
} from './data';

const marginTitleStyle = { marginBottom: 15 };
const marginTableStyle = { margin: 15 };
interface Props {
    disabled: boolean;
}
const Index = ({ disabled }: Props) => {
    return (
        <div className="detail-container">
            <HeaderDetial title="结算单详情">
                <BaseButton type="cancel" icon="icon-submitc">
                    提交并发送
                </BaseButton>
            </HeaderDetial>
            <SubTitle title="运营结算列表" containerStyle={marginTitleStyle} />
            <Table columns={operationSettlementColumns} pagination={false} style={marginTableStyle} />
            <SubTitle title="结算单基本信息" containerStyle={marginTitleStyle} />
            <Table columns={settlementBaseColumns} pagination={false} style={marginTableStyle} />
            <SubTitle title="客户结算列表" containerStyle={marginTitleStyle} />
            <Table columns={customerSettlementColumns} pagination={false} style={marginTableStyle} />
            <SubTitle title="邮件列表" containerStyle={marginTitleStyle} />
            <Table columns={disabled ? emailedColumns : emailColumns} pagination={false} style={marginTableStyle} />
        </div>
    );
};
export default Index;
