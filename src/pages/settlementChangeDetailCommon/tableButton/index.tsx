import React, { useState, Fragment } from 'react';
import { Table } from 'antd';
import { BaseButton, BaseModal } from '@/uiComponents';
import { set } from 'mobx';

interface Props {
    disabled: boolean;
    columns: ObjType[];
    dataSource: ObjType[];
    setDataSource: (value: ObjType[]) => void;
    selectedRowKeys: React.Key[];
    setSelectedRowKeys: (value: React.Key[]) => void;
    selectedRows: ObjType[];
    setSelectedRows: (value: Record<string, any>[]) => void;
}
const Index = ({
    disabled,
    columns,
    dataSource,
    setDataSource,
    selectedRowKeys,
    setSelectedRowKeys,
    selectedRows,
    setSelectedRows,
}: Props) => {
    const [open, setOpen] = useState(false);
    const [addDataSource, setAddDataSource] = useState<ObjType[]>([]);
    const [addSelectedRowKeys, setAddSelectedRowKeys] = useState<React.Key[]>([]);
    const [addSelectedRows, setAddSelectedRows] = useState<ObjType[]>([]);

    const onSelectChange = (addSelectedRowKeys: React.Key[], addSelectedRows: ObjType[]) => {
        setAddSelectedRowKeys(addSelectedRowKeys);
        setAddSelectedRows(addSelectedRows);
    };

    const deleteChange = () => {
        setDataSource([...dataSource.filter((item) => !selectedRowKeys.includes(item.detail_id))]);
        setAddDataSource([...selectedRows, ...addSelectedRows]);
        setSelectedRowKeys([]);
        setSelectedRows([]);
    };

    const handleOk = () => {
        setOpen(false);
        setAddDataSource([...addDataSource.filter((item) => !addSelectedRowKeys.includes(item.detail_id))]);
        setDataSource([...addSelectedRows, ...dataSource]);
        setAddSelectedRowKeys([]);
        setAddSelectedRows([]);
    };
    return (
        <Fragment>
            <div style={{ marginTop: 16 }}>
                <BaseButton
                    type="cancel"
                    icon="icon-add_print-copy"
                    iconType="font"
                    disabled={disabled}
                    style={{ marginRight: 16, marginLeft: 12 }}
                    onClick={() => setOpen(true)}
                >
                    添加
                </BaseButton>
                <BaseButton type="danger" icon="icon-del3" iconType="font" disabled={disabled} onClick={deleteChange}>
                    删除
                </BaseButton>
            </div>
            <BaseModal title="开题单列表" width={1200} open={open} onCancel={() => setOpen(false)} onOk={handleOk}>
                <Table
                    id="detail_id"
                    columns={columns}
                    dataSource={addDataSource}
                    pagination={false}
                    scroll={{ x: 1800, y: 600 }}
                    rowSelection={{
                        selectedRowKeys: addSelectedRowKeys,
                        onChange: onSelectChange,
                    }}
                />
            </BaseModal>
        </Fragment>
    );
};
export default Index;
