import React, { useState, Fragment } from 'react';
import { message, Table } from 'antd';
import { BaseButton, BaseModal } from '@/uiComponents';
import { customerSettlementColumns } from '../data';

interface Props {
    disabled: boolean;
    customerSettlement: ObjType[];
    setCustomerSettlement: (data: ObjType[]) => void;
    customerSelectedRowKeys: React.Key[];
    customerSelectedRows: ObjType[];
    setCustomerSelectedRowKeys: (keys: React.Key[]) => void;
    setCustomerSelectedRows: (rows: ObjType[]) => void;
}
const Index = ({
    disabled,
    customerSettlement,
    setCustomerSettlement,
    customerSelectedRowKeys,
    customerSelectedRows,
    setCustomerSelectedRowKeys,
    setCustomerSelectedRows,
}: Props) => {
    const [open, setOpen] = useState(false);
    const [dataSource, setDataSource] = useState<ObjType[]>([]);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [selectedRows, setSelectedRows] = useState<ObjType[]>([]);

    const deleteChnage = () => {
        if (!customerSelectedRowKeys.length) {
            message.warning('请至少选择一条数据！');
            return;
        } else if (customerSettlement.length === 1) {
            message.warning('列表只剩一条数据，不能删除！');
            return;
        }
        const arr = customerSettlement.filter((item) => !customerSelectedRowKeys.includes(item.contract_num));
        setDataSource([...customerSelectedRows, ...dataSource]);
        setCustomerSettlement(arr);
        setCustomerSelectedRowKeys([]);
        setCustomerSelectedRows([]);
    };
    const handleOk = () => {
        if (!selectedRowKeys.length) {
            message.warning('请至少选择一条数据！');
            return;
        }
        const arr = dataSource.filter((item) => !selectedRowKeys.includes(item.contract_num));
        setCustomerSettlement([...selectedRows, ...customerSettlement]);
        setDataSource(arr);
        setSelectedRowKeys([]);
        setSelectedRows([]);
        setOpen(false);
    };

    return (
        <Fragment>
            <BaseButton
                type="cancel"
                iconType="font"
                icon="icon-add_print-copy"
                disabled={disabled}
                style={{ marginRight: 16, marginLeft: 16 }}
                onClick={() => setOpen(true)}
            >
                添加
            </BaseButton>
            <BaseButton disabled={disabled} type="danger" icon="icon-del1" iconType="font" onClick={deleteChnage}>
                删除
            </BaseButton>
            <BaseModal
                width={1200}
                title="客户结算添加操作"
                open={open}
                onCancel={() => setOpen(false)}
                onOk={handleOk}
            >
                <Table
                    rowKey="contract_num"
                    columns={customerSettlementColumns}
                    dataSource={dataSource}
                    pagination={false}
                    rowSelection={{
                        selectedRowKeys,
                        onChange: (selectedRowKeys, selectedRows) => {
                            setSelectedRowKeys(selectedRowKeys);
                            setSelectedRows(selectedRows);
                        },
                    }}
                />
            </BaseModal>
        </Fragment>
    );
};
export default Index;
