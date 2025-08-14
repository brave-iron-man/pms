import React, { useState, Fragment, useEffect } from 'react';
import { message, Table } from 'antd';
import TableComponent from '@/components/table';
import { BaseButton, BaseModal } from '@/uiComponents';
import { EditableCell, EditableRowHook } from '../editableModule';
import request, { apiMap } from '@/server';
import { columns, addColumns, editFields } from './data';
import styles from './index.module.scss';

interface AddSubProjectTableProps {
    open: boolean;
    setOpen: (open: boolean) => void;
    subProjectData: ObjType[];
    setSubProjectData: (data: ObjType[]) => void;
}

const AddSubProjectTable = ({ open, setOpen, subProjectData, setSubProjectData }: AddSubProjectTableProps) => {
    const [loading, setLoading] = useState<boolean>(false);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [selectedRows, setSelectedRows] = useState<Record<string, any>[]>([]);
    const [dataSource, setDataSource] = useState<any>([]);
    const [listData, setListData] = useState<TableListType>();
    const [pagesObj, setPagesObj] = useState<any>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({
        m_project: {
            insert_time: {
                order_type: 'DESC', //根据子项创建时间排序
            },
        },
    });

    useEffect(() => {
        // getAllSubprojectList();
    }, [pagesObj, requestParams]);

    // 获取所有子项目列表
    const getAllSubprojectList = async () => {
        const { data, status, msg } = await request.post(apiMap.getAllSubprojectList, {});
        if (status.value === 200) {
        } else {
            message.error(msg);
        }
    };

    // 复选框事件
    const onSelectChange = (selectedRowKeys: React.Key[], selectedRows: Record<string, any>[]) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(selectedRows);
    };

    const handleOk = () => {
        if (!selectedRowKeys.length) {
            message.warning('请选择要操作的数据！');
            return;
        } else {
            const arr = subProjectData.map((item) => selectedRowKeys.includes(item.id));
            if (arr.length) {
                message.warning(`子项目${arr.map((item: any) => item.id).join('、')}已存在，不能重复添加`);
                return;
            }
        }
        const arr = dataSource.filter((item: ObjType) => !selectedRowKeys.includes(item.id));
        setOpen(false);
        setDataSource(arr);
        setSubProjectData([...selectedRows, ...subProjectData]);
    };

    return (
        <BaseModal title="子项目列表" width={1000} open={open} onCancel={() => setOpen(false)} onOk={handleOk}>
            <TableComponent
                rowKey="contract_code"
                columns={addColumns}
                loading={loading}
                listData={listData}
                pageSize={pagesObj}
                dataSource={dataSource}
                requestParams={requestParams}
                setRequestParams={setRequestParams}
                setPagesObj={setPagesObj}
                scroll={{ x: 1000, y: 600 }}
                rowSelection={{
                    selectedRowKeys: selectedRowKeys,
                    onChange: onSelectChange,
                }}
                // onRefresh={badDebtApplyAuditList}
                // onDownload={downloadChange({
                //     api: apiMap.badDebtApplyAuditListExport + activeKeyMap[type][activeKey],
                //     databaseTable: 'p_baddebt',
                //     ids: selectedRowKeys,
                //     pagination: pagesObj,
                //     requestParams,
                //     //    requestParams: handleRequestParams(requestParams, fieldsMap),
                // })}
            />
        </BaseModal>
    );
};

const Index = ({ disabled, form }: ObjType, ref: any) => {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState<boolean>(false);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [selectedRows, setSelectedRows] = useState<Record<string, any>[]>([]);
    const [dataSource, setDataSource] = useState<any>([
        {
            contract_code: '',
            sub_project_code: '',
            sub_project_amount: 0,
            proposed_amount: 0,
            open_proposal_amount: 0,
            credit_amount: 0,
            actual_proposal_amount: 0,
            proposal_amount: 0,
            increment_amount: 0,
        },
    ]);
    const [listData, setListData] = useState<TableListType>();
    const [pagesObj, setPagesObj] = useState<any>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({});

    const handleSave = (row: ObjType) => {
        console.log(row);
        const keys = Object.keys(row);
        dataSource.forEach((item: ObjType, index: number) => {
            editFields.forEach((k) => {
                const key = k + '_' + index;
                if (keys.includes(key)) {
                    item[k] = row[key];
                }
            });
        });
        setDataSource([...dataSource]);
    };

    const newColumns = columns.map(({ editable, ...rest }: ObjType) => {
        if (disabled || !editFields.includes(rest.dataIndex)) {
            return rest;
        }

        return {
            ...rest,
            editable,
            onCell: (record: ObjType, rowIndex: number) => {
                return {
                    record,
                    editable,
                    rowIndex,
                    alias: rest.dataIndex,
                    title: rest.title,
                    rules: rest.rules,
                    dataIndex: rest.dataIndex + '_' + rowIndex,
                    handleSave,
                };
            },
        };
    });

    // 删除
    const deleteChange = () => {
        if (!selectedRowKeys.length) {
            message.warning('请选择要操作的数据！');
            return;
        }
        const data = dataSource.filter((item: ObjType) => !selectedRowKeys.includes(item.id));
        setDataSource(data);
    };

    // 复选框事件
    const onSelectChange = (selectedRowKeys: React.Key[], selectedRows: Record<string, any>[]) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(selectedRows);
    };

    return (
        <Fragment>
            <div className={styles.title}>合并扣费子项目列表</div>
            <div className={styles.btn}>
                <BaseButton
                    disabled={disabled}
                    type="primary"
                    icon="icon-table_addition"
                    iconType="font"
                    className={styles.add}
                    onClick={() => setOpen(true)}
                >
                    添加
                </BaseButton>
                <BaseButton type="danger" icon="icon-table_del" disabled={disabled} onClick={deleteChange}>
                    删除
                </BaseButton>
            </div>
            <Table
                rowKey="contract_code"
                loading={loading}
                rowClassName={() => 'editable-row'}
                components={{
                    body: {
                        row: EditableRowHook(form),
                        cell: EditableCell,
                    },
                }}
                columns={newColumns}
                dataSource={dataSource}
                pagination={false}
                scroll={{ x: 1500, y: 600 }}
                rowSelection={{
                    selectedRowKeys: selectedRowKeys,
                    onChange: onSelectChange,
                }}
            />
            <AddSubProjectTable
                open={open}
                setOpen={setOpen}
                subProjectData={dataSource}
                setSubProjectData={setDataSource}
            />
        </Fragment>
    );
};
export default Index;
