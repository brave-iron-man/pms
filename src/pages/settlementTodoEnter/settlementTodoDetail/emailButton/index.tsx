import React, { Fragment, useState } from 'react';
import { Table, message } from 'antd';
import { BaseButton, BaseModal } from '@/uiComponents';
import { emailColumns } from '../data';

interface Props {
    disabled: boolean;
    emailList: ObjType[];
    setEmailList: (value: ObjType[]) => void;
    emailSelectedRowKeys: React.Key[];
    setEmailSelectedRowKeys: (value: React.Key[]) => void;
    emailSelectedRows: ObjType[];
    setEmailSelectedRows: (value: ObjType[]) => void;
}
const Index = ({
    disabled,
    emailList,
    setEmailList,
    emailSelectedRowKeys,
    setEmailSelectedRowKeys,
    emailSelectedRows,
    setEmailSelectedRows,
}: Props) => {
    const [open, setOpen] = useState(false);
    const [dataSource, setDataSource] = useState<ObjType[]>([]);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [selectedRows, setSelectedRows] = useState<ObjType[]>([]);

    const deleteChnage = () => {
        if (!emailSelectedRowKeys.length) {
            message.warning('请至少选择一条数据！');
            return;
        } else if (emailList.length === 1) {
            message.warning('列表只剩一条数据，不能删除！');
            return;
        }
        const arr = emailList.filter((item) => !emailSelectedRowKeys.includes(item.task_code));
        setDataSource([...emailSelectedRows, ...dataSource]);
        setEmailList([...arr]);
        setEmailSelectedRowKeys([]);
        setEmailSelectedRows([]);
    };

    const handleOk = () => {
        if (!selectedRowKeys.length) {
            message.warning('请至少选择一条数据！');
            return;
        }
        const arr = dataSource.filter((item) => !selectedRowKeys.includes(item.task_code));
        setEmailList([...selectedRows, ...emailList]);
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
                    rowKey="task_code"
                    columns={emailColumns.slice(0, -1)}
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
