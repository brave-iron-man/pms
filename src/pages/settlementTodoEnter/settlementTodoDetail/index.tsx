import React, { useEffect, useState } from 'react';
import { Table, message, Form } from 'antd';
import { observer } from 'mobx-react-lite';
import HeaderDetial from '@/components/headerDetail';
import SubTitle from '@/components/subTitle';
import { BaseButton, BaseIcon } from '@/uiComponents';
import CustomerSettlementButton from './customerSettlementButton';
import EmailButton from './emailButton';
import Email from './email';
import EmailRecordModal from './emailRecordModal';
import Button from './button';
import request, { apiMap } from '@/server';
import { getNumThousandth, getAmountThousandth } from '@/utils/tools';
import { settlementManageStore } from '@/stores';
import { EditableRowHook, EditableCell } from './editableModule';
import {
    operationSettlementColumns,
    settlementBaseColumns,
    customerSettlementColumns,
    emailColumns,
    emailedColumns,
    marginTitleStyle,
    marginTableStyle,
    iconStyle,
    editFields,
    headerStyle,
} from './data';

const Index = () => {
    const [form] = Form.useForm();
    const { settlementTodo } = settlementManageStore;
    const { ids = [], disabled, list } = settlementTodo;
    const [operationSettlement, setOperationSettlement] = useState<ObjType[]>([]);
    const [settlementBaseInfo, setSettlementBaseInfo] = useState<ObjType[]>([]);
    const [customerSettlement, setCustomerSettlement] = useState<ObjType[]>([]);
    const [emailList, setEmailList] = useState<ObjType[]>([]);
    const [customerSelectedRowKeys, setCustomerSelectedRowKeys] = useState<React.Key[]>([]);
    const [customerSelectedRows, setCustomerSelectedRows] = useState<ObjType[]>([]);
    const [emailSelectedRowKeys, setEmailSelectedRowKeys] = useState<React.Key[]>([]);
    const [emailSelectedRows, setEmailSelectedRows] = useState<ObjType[]>([]);
    const [emailData, setEmailData] = useState<ObjType>({});
    const [emailParams, setEmailParams] = useState<ObjType>({});
    const [emailOpen, setEmailOpen] = useState<boolean>(false);
    const [sendOpen, setSendOpen] = useState<boolean>(false);
    const [emailRecordId, setEmailRecordId] = useState<string>('');
    const [settlementId, setSettlementId] = useState<string>('');

    useEffect(() => {
        disabled ? getSettlementDetailInfo() : generaSettlement();
    }, [settlementTodo]);

    // 生成结算单并获取详情
    const generaSettlement = async () => {
        const { data, status, msg } = await request.post(apiMap.generaSettlement, {
            ids,
            // ids: ['a9fbf5c1269141478c1420553d6ad5c8'],
        });
        if (status.value === 200) {
            initialAssignment(data);
        } else {
            message.error(msg);
        }
    };

    // 获取结算单详情
    const getSettlementDetailInfo = async () => {
        const { data, status, msg } = await request.post(apiMap.getSettlementDetailInfo, {
            ids,
            // ids: ['a9fbf5c1269141478c1420553d6ad5c8'],
        });
        if (status.value === 200) {
            initialAssignment(data);
        } else {
            message.error(msg);
        }
    };

    // 数据赋值
    const initialAssignment = (data: ObjType) => {
        const emailArr: ObjType[] = [];
        const businessArr: ObjType[] = [];
        const customerArr: ObjType[] = [];
        data.emailList.forEach((item: ObjType) => {
            emailArr.push({
                ...item,
                operate: operateChange(item),
                send_count: addHighlightEntrance(item),
            });
            // if (item.type === '结算单') {
            //     setSettlementId(item.id);
            // }
        });
        data.businessSettle.forEach((item: ObjType) => {
            businessArr.push({
                ...item,
                sample_num: getNumThousandth({ value: item.sample_num }),
                total_proposal_amount: getAmountThousandth({ value: item.total_proposal_amount }),
            });
        });
        data.customerSettle.forEach((item: ObjType) => {
            customerArr.push({
                ...item,
                sample_num: getNumThousandth({ value: item.sample_num }),
                total_proposal_amount: getAmountThousandth({ value: item.total_proposal_amount }),
                // sample_num: disabled ? getNumThousandth(item.sample_num) : item.sample_num || 0,
                // total_proposal_amount: disabled
                //     ? getAmountThousandth(item.total_proposal_amount)
                //     : item.total_proposal_amount || 0,
            });
        });
        setEmailList(emailArr);
        setOperationSettlement(businessArr);
        setCustomerSettlement(customerArr);
        setSettlementBaseInfo([
            {
                ...data.baseInfoMap,
                settle_num: getNumThousandth({ value: data.baseInfoMap.settle_num }),
                settle_amount: getAmountThousandth({ value: data.baseInfoMap.settle_amount }),
            },
        ]);
    };

    const operateChange = (item: ObjType) => {
        return (
            <BaseIcon
                style={iconStyle}
                icon={disabled ? 'icon-mailing' : 'icon-revamp-copy'}
                onClick={() => {
                    setEmailOpen(true);
                    setEmailParams({
                        type: item.type,
                        task_code: item.task_code,
                        id: item.task_code?.startsWith('JS') ? item.proposaltask_id : item.task_id,
                    });
                }}
            />
        );
    };

    const addHighlightEntrance = (item: ObjType) => {
        return (
            <span className="global-highlight-entry" onClick={() => recordChange(item.id, item.send_num)}>
                {getNumThousandth({ value: item.send_num })}
            </span>
        );
    };

    const recordChange = (id: string, send_num: number) => {
        if (!send_num) {
            message.error('无邮件记录！');
            return;
        }
        setSendOpen(true);
        setEmailRecordId(id);
    };

    // 客户结算-保存
    const handleSave = (row: ObjType) => {
        console.log(row);
        const keys = Object.keys(row);
        customerSettlement.forEach((item: ObjType, index: number) => {
            editFields.forEach((k) => {
                const key = k + '_' + index;
                if (keys.includes(key)) {
                    item[k] = row[key];
                }
            });
        });
        setCustomerSettlement([...customerSettlement]);
    };

    // 客户结算-表头
    const newColumns = customerSettlementColumns.map(({ editable, componentType, ...rest }: ObjType) => {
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
                    componentType,
                    alias: rest.dataIndex,
                    title: rest.title,
                    rules: rest.rules,
                    dataSource: customerSettlement,
                    dataIndex: rest.dataIndex + '_' + rowIndex,
                    handleSave,
                };
            },
        };
    });

    return (
        <div className="detail-container">
            <HeaderDetial title="结算单详情" containerStyle={headerStyle}>
                <Button
                    list={list}
                    form={form}
                    disabled={disabled}
                    emailData={emailData}
                    operationSettlement={operationSettlement}
                    customerSettlement={customerSettlement}
                    settlementBaseInfo={settlementBaseInfo}
                    emailList={emailList}
                />
            </HeaderDetial>
            <Form form={form}>
                <SubTitle title="运营结算列表" containerStyle={marginTitleStyle} />
                <Table
                    rowKey="task_code"
                    columns={operationSettlementColumns}
                    dataSource={operationSettlement}
                    pagination={false}
                    style={marginTableStyle}
                />
                <SubTitle title="结算单基本信息" containerStyle={marginTitleStyle} />
                <Table
                    rowKey="settlement_code"
                    columns={settlementBaseColumns}
                    dataSource={settlementBaseInfo}
                    pagination={false}
                    style={marginTableStyle}
                />
                <SubTitle title="客户结算列表" containerStyle={marginTitleStyle} />
                <CustomerSettlementButton
                    disabled={disabled}
                    customerSettlement={customerSettlement}
                    setCustomerSettlement={setCustomerSettlement}
                    customerSelectedRowKeys={customerSelectedRowKeys}
                    customerSelectedRows={customerSelectedRows}
                    setCustomerSelectedRowKeys={setCustomerSelectedRowKeys}
                    setCustomerSelectedRows={setCustomerSelectedRows}
                />
                <Table
                    rowKey="task_code"
                    columns={newColumns}
                    dataSource={customerSettlement}
                    pagination={false}
                    style={marginTableStyle}
                    components={{
                        body: {
                            row: EditableRowHook(form),
                            cell: EditableCell,
                        },
                    }}
                    rowSelection={{
                        selectedRowKeys: customerSelectedRowKeys,
                        onChange: (selectedRowKeys: React.Key[], selectedRows: ObjType[]) => {
                            setCustomerSelectedRowKeys(selectedRowKeys);
                            setCustomerSelectedRows(selectedRows);
                        },
                    }}
                />
                <SubTitle title="邮件列表" containerStyle={marginTitleStyle} />
                <EmailButton
                    disabled={disabled}
                    emailList={emailList}
                    setEmailList={setEmailList}
                    emailSelectedRowKeys={emailSelectedRowKeys}
                    setEmailSelectedRowKeys={setEmailSelectedRowKeys}
                    emailSelectedRows={emailSelectedRows}
                    setEmailSelectedRows={setEmailSelectedRows}
                />
                <Table
                    rowKey="task_code"
                    columns={disabled ? emailedColumns : emailColumns}
                    dataSource={emailList}
                    pagination={false}
                    style={marginTableStyle}
                    rowSelection={{
                        selectedRowKeys: emailSelectedRowKeys,
                        onChange: (selectedRowKeys: React.Key[], selectedRows: ObjType[]) => {
                            setEmailSelectedRowKeys(selectedRowKeys);
                            setEmailSelectedRows(selectedRows);
                        },
                    }}
                />
            </Form>
            <EmailRecordModal id={emailRecordId} open={sendOpen} setOpen={setSendOpen} />
            <Email
                id={settlementId}
                disabled={disabled}
                operationSettlement={operationSettlement}
                settlementBaseInfo={settlementBaseInfo}
                customerSettlement={customerSettlement}
                emailData={emailData}
                setEmailData={setEmailData}
                emailParams={emailParams}
                emailOpen={emailOpen}
                setEmailOpen={setEmailOpen}
                list={getSettlementDetailInfo}
            />
        </div>
    );
};
export default observer(Index);
