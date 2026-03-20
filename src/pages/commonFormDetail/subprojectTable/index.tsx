import React, { useState, Fragment, useEffect } from 'react';
import { message, Table, FormInstance } from 'antd';
import Big from 'big.js';
import TableComponent from '@/components/table';
import { BaseButton, BaseModal } from '@/uiComponents';
import { EditableCell, EditableRowHook } from '../editableModule';
import request, { apiMap } from '@/server';
import { handleRequestParams, getNumThousandth, getAmountThousandth } from '@/utils/tools';
import { getProposalIncrementDisabled } from './data';
import { columns, addColumns, editFields, fieldsMap } from './data';
import styles from './index.module.scss';

const amountChange = (value: string | number) => {
    if (typeof value === 'string') {
        return value.replace(/,/g, '');
    }
    return value ?? 0;
};

interface ButtonTableProps {
    form: FormInstance;
    disabled: boolean;
    proposalProjectInfoRowKeys: React.Key[];
    setProposalProjectInfoRowKeys: (data: React.Key[]) => void;
    proposalProjectInfo: ObjType[];
    setProposalProjectInfo: (data: ObjType[]) => void;
}
const ButtonTable = ({
    form,
    disabled,
    proposalProjectInfoRowKeys,
    setProposalProjectInfoRowKeys,
    proposalProjectInfo,
    setProposalProjectInfo,
}: ButtonTableProps) => {
    const [open, setOpen] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(false);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [selectedRows, setSelectedRows] = useState<Record<string, any>[]>([]);
    const [dataSource, setDataSource] = useState<any>([]);
    const [listData, setListData] = useState<TableListType>();
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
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
        open && getAllSubprojectList();
    }, [open, pagesObj, requestParams]);

    // 获取所有子项目列表
    const getAllSubprojectList = async () => {
        setLoading(true);
        const { data, status, msg } = await request.post(apiMap.getAllSubprojectList, {
            page: pagesObj.page,
            page_size: pagesObj.size,
            data_params: handleRequestParams(requestParams, fieldsMap),
        });
        const arr: ObjType[] = [];
        if (status.value === 200) {
            data.result.forEach((item: ObjType) => {
                const obj: ObjType = {
                    open_proposal_amt: item.m_project.open_proposal_amt || 0,
                    open_proposal_credit_amt: item.m_contract.open_proposal_credit_amt || 0,
                    proposed_amount: item.m_contract.proposed_amount || 0,
                    open_proposal_amount: item.m_contract.open_proposal_amount || 0,
                    credit_amount: item.m_contract.credit_amount || 0,
                    actual_proposal_amount: item.m_contract.actual_proposal_amount || 0,
                    proposal_amount: item.m_contract.proposal_amount || 0,
                    increment_amount: item.m_contract.increment_amount || 0,
                };
                addColumns.forEach((subItem) => {
                    obj[subItem.dataIndex] = item[subItem.props.tableName][subItem.alias || subItem.dataIndex];
                });
                arr.push(obj);
            });
        } else {
            message.error(msg);
        }
        setLoading(false);
        setDataSource(arr);
        setSelectedRows([]);
        setSelectedRowKeys([]);
        setListData(data);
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
        } else if (proposalProjectInfo.length) {
            const arr = proposalProjectInfo.filter((item) => selectedRowKeys.includes(item.project_code));
            if (arr.length) {
                message.warning('存在已经添加过的子项目编号，请重新选择！');
                return;
            }
        }

        const arr: ObjType[] = [...proposalProjectInfo];
        selectedRows.forEach(({ project_name, contact_name, customer_name, ...rest }) => {
            arr.unshift(rest);
        });

        setProposalProjectInfo(arr);
        handleCancel();
    };

    // 删除
    const deleteChange = () => {
        if (!proposalProjectInfoRowKeys.length) {
            message.warning('请选择要操作的数据！');
            return;
        }

        const data = proposalProjectInfo.filter(
            (item: ObjType) => !proposalProjectInfoRowKeys.includes(item.project_code),
        );

        const proposalAmount = [];
        const incrementAmount = [];
        const proposal_amount = amountChange(form.getFieldValue('proposal_amount'));
        const increment_amount = amountChange(form.getFieldValue('increment_amount'));
        data.forEach((item: ObjType, index: number) => {
            const actual_proposal_amount = new Big(`${item.proposal_amount}`)
                .plus(`${item.increment_amount}`)
                .toString();
            item.actual_proposal_amount = Number(actual_proposal_amount);
            proposalAmount.push(item.proposal_amount || 0);
            incrementAmount.push(item.increment_amount || 0);
        });
        proposalAmount.push(proposal_amount);
        incrementAmount.push(increment_amount);
        const total_proposal_amount = proposalAmount.reduce((pre, cur) => pre.plus(cur), new Big('0')).toString();
        const actual_proposal_amount = new Big(`${proposal_amount}`).plus(`${increment_amount}`).toString();
        const actual_total_proposal_amount = [...proposalAmount, ...incrementAmount]
            .reduce((pre, cur) => pre.plus(cur), new Big('0'))
            .toString();
        form.setFieldsValue({
            ...form.getFieldsValue(),
            total_proposal_amount: getAmountThousandth({
                value: total_proposal_amount,
            }),
            actual_proposal_amount: getAmountThousandth({
                value: actual_proposal_amount,
            }),
            actual_total_proposal_amount: getAmountThousandth({
                value: actual_total_proposal_amount,
            }),
        });
        setProposalProjectInfo(data);
        setProposalProjectInfoRowKeys([]);
    };

    const handleCancel = () => {
        setOpen(false);
        setSelectedRows([]);
        setSelectedRowKeys([]);
        setRequestParams({
            m_project: {
                insert_time: {
                    order_type: 'DESC', //根据子项创建时间排序
                },
            },
        });
    };

    return (
        <Fragment>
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
            <BaseModal title="子项目列表" width={1200} open={open} onCancel={handleCancel} onOk={handleOk}>
                <TableComponent
                    rowKey="project_code"
                    columns={addColumns}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    dataSource={dataSource}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    setPagesObj={setPagesObj}
                    scroll={{ x: 2100, y: 500 }}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    onRefresh={getAllSubprojectList}
                />
            </BaseModal>
        </Fragment>
    );
};

const Index = ({
    isRedo,
    disabled,
    form,
    webOperateType,
    proposalType,
    outsourceType,
    proposalProjectInfo,
    setProposalProjectInfo,
}: ObjType) => {
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

    const handleSave = (row: ObjType) => {
        console.log(row);
        const proposalAmount = [];
        const incrementAmount = [];
        const keys = Object.keys(row);
        const proposal_amount = amountChange(form.getFieldValue('proposal_amount'));
        const increment_amount = amountChange(form.getFieldValue('increment_amount'));
        proposalProjectInfo.forEach((item: ObjType, index: number) => {
            if (item.project_code === row.project_code) {
                editFields.forEach((k) => {
                    const key = k + '_' + index;
                    if (keys.includes(key)) {
                        item[k] = row[key];
                    }
                });
                const diffValue = new Big(`${item.proposal_amount}`).minus(`${item.open_proposal_amt}`).toString();

                const credit_amount =
                    item.open_proposal_amt < item.proposal_amount && item.proposal_amount > 0
                        ? diffValue > item.open_proposal_credit_amt
                            ? item.open_proposal_credit_amt
                            : diffValue
                        : 0;
                item.credit_amount = Number(credit_amount);
            }
            const actual_proposal_amount = new Big(`${item.proposal_amount}`)
                .plus(`${item.increment_amount}`)
                .toString();
            item.actual_proposal_amount = Number(actual_proposal_amount);
            proposalAmount.push(item.proposal_amount || 0);
            incrementAmount.push(item.increment_amount || 0);
        });
        proposalAmount.push(proposal_amount);
        incrementAmount.push(increment_amount);
        setProposalProjectInfo([...proposalProjectInfo]);
        const total_proposal_amount = proposalAmount.reduce((pre, cur) => pre.plus(cur), new Big('0')).toString();
        const actual_proposal_amount = new Big(`${proposal_amount}`).plus(`${increment_amount}`).toString();
        const actual_total_proposal_amount = [...proposalAmount, ...incrementAmount]
            .reduce((pre, cur) => pre.plus(cur), new Big('0'))
            .toString();
        form.setFieldsValue({
            ...form.getFieldsValue(),
            total_proposal_amount: getAmountThousandth({
                value: total_proposal_amount,
            }),
            actual_proposal_amount: getAmountThousandth({
                value: actual_proposal_amount,
            }),
            actual_total_proposal_amount: getAmountThousandth({
                value: actual_total_proposal_amount,
            }),
        });
    };

    const newColumns = columns.map(({ editable, ...rest }: ObjType) => {
        if (getProposalIncrementDisabled({ disabled, webOperateType, outsourceType, field: rest.dataIndex })) {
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
                    dataSource: proposalProjectInfo,
                    dataIndex: rest.dataIndex + '_' + rowIndex,
                    handleSave,
                };
            },
        };
    });

    // 复选框事件
    const onSelectChange = (selectedRowKeys: React.Key[]) => {
        setSelectedRowKeys(selectedRowKeys);
    };

    return (
        <Fragment>
            <div className={styles.title}>合并扣费子项目列表</div>
            <ButtonTable
                form={form}
                proposalProjectInfoRowKeys={selectedRowKeys}
                setProposalProjectInfoRowKeys={setSelectedRowKeys}
                proposalProjectInfo={proposalProjectInfo}
                setProposalProjectInfo={setProposalProjectInfo}
                disabled={getProposalIncrementDisabled({ disabled, webOperateType, outsourceType })}
            />

            <Table
                rowKey="project_code"
                rowClassName={() => 'editable-row'}
                components={{
                    body: {
                        row: EditableRowHook(form),
                        cell: EditableCell,
                    },
                }}
                columns={newColumns}
                dataSource={proposalProjectInfo}
                pagination={false}
                scroll={{ x: 1500, y: 600 }}
                rowSelection={{
                    selectedRowKeys: selectedRowKeys,
                    onChange: onSelectChange,
                }}
            />
        </Fragment>
    );
};
export default Index;
