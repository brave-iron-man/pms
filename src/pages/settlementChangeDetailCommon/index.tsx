import React, { useState, useEffect, useMemo } from 'react';
import { Form, message, Table } from 'antd';
import HeaderDetail from '@/components/headerDetail';
import TableButton from './tableButton';
import SubmitButton from './submitButton';
import request, { apiMap } from '@/server';
import { getNumThousandth } from '@/utils/tools';
import { getColumns, getEditFields, headerStyle, getAmountFields } from './data';

interface Props {
    id: string;
    type: string;
    change_type: number;
    disabled: boolean;
    list?: () => void;
}

const Index = ({ id, type = 'apply', change_type = 0, disabled, list }: Props) => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState<boolean>(false);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [selectedRows, setSelectedRows] = useState<ObjType[]>([]);
    const [dataSource, setDataSource] = useState<any>([]);
    const [productList, setProductList] = useState<ObjType[]>([]);

    useEffect(() => {
        if (type === 'apply' && !change_type) {
            getProductList();
        }
        type === 'apply' ? settleChange() : getSettlementChangeDetailList();
    }, [id, type, change_type, disabled, list]);

    // 申请
    const settleChange = async () => {
        const { data, status, msg } = await request.post(apiMap.settleChange, {
            ids: [id],
        });
        getData({
            status,
            msg,
            data,
        });
    };

    // 审核
    const getSettlementChangeDetailList = async () => {
        setLoading(true);
        const { data, status, msg } = await request.get(apiMap.getSettlementChangeDetailList + id);
        getData({
            status,
            msg,
            data: data.settlementChangeList,
        });
        // const arr: ObjType[] = [];
        // if (status.value === 200) {
        //     const amountKeys = getAmountFields(change_type);
        //     data.settlementChangeList.forEach((item: ObjType) => {
        //         if (change_type) {
        //             amountKeys.forEach((k) => {
        //                 item.settlementChangeList[k] = getNumThousandth(item.settlementChangeList[k]);
        //             });
        //         }
        //         arr.push({
        //             ...item.settlementChangeList,
        //         });
        //     });
        // } else {
        //     message.error(msg);
        // }
        // setLoading(false);
        // setDataSource(arr);
        // setSelectedRowKeys([]);
        // setSelectedRows([]);
    };
    // 获取产品列表
    const getProductList = async () => {
        const { data, status, msg } = await request.post(apiMap.getProductList, {
            page: 1,
            page_size: 10000,
            data_params: {
                m_product: {},
            },
        });
        if (status.value === 200) {
            const arr: ObjType[] = [];
            data.result.forEach((item: ObjType) => {
                arr.push({
                    ...item,
                    label: item.name_cn,
                    value: item.code,
                });
            });
            setProductList(arr);
        } else {
            message.error(msg);
        }
    };

    const getData = ({ msg, status, data = [] }: ObjType) => {
        const arr: ObjType[] = [];
        if (status.value === 200) {
            const amountKeys = getAmountFields(change_type);
            data.forEach((item: ObjType) => {
                if (change_type) {
                    amountKeys.forEach((k) => {
                        if (type === 'apply') {
                            item[k] = getNumThousandth(item[k]);
                        } else {
                            item.settlementChangeList[k] = getNumThousandth(item.settlementChangeList[k]);
                        }
                    });
                }
                arr.push({
                    ...(type === 'apply' ? item : item.settlementChangeList),
                });
            });
        } else {
            message.error(msg);
        }
        setLoading(false);
        setDataSource(arr);
        setSelectedRowKeys([]);
        setSelectedRows([]);
    };

    // 编辑的字段
    const editFields = useMemo(() => getEditFields({ type, change_type }), [type, change_type]);

    // 编辑后保存事件
    const handleSave = (row: ObjType) => {
        console.log(row);
        const keys = Object.keys(row);
        dataSource.forEach((item: ObjType, index: number) => {
            editFields.forEach((k) => {
                const key = k + '_' + index;
                if (keys.includes(key)) {
                    item[k] = row[key];
                    if (type === 'apply' && !change_type) {
                        const obj = productList.find((item) => item.code === row[key]) || {};
                        item.product_name_changed = obj.label;
                        item.product_id_changed = item.id;
                    }
                }
            });
        });
        setDataSource([...dataSource]);
    };

    const newColumns = getColumns({ type, change_type }).map(({ editable, componentType, ...rest }: ObjType) => {
        if (disabled || !editable) {
            return rest;
        }
        return {
            ...rest,
            editable,
            onCell: (record: ObjType, rowIndex: number) => {
                return {
                    productList,
                    editFields,
                    record,
                    editable,
                    rowIndex,
                    componentType,
                    alias: rest.dataIndex,
                    title: rest.title,
                    rules: rest.rules,
                    dataSource: dataSource,
                    dataIndex: rest.dataIndex + '_' + rowIndex,
                    handleSave,
                };
            },
        };
    });

    const onSelectChange = (selectedRowKeys: React.Key[], selectedRows: ObjType[]) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(selectedRows);
    };

    return (
        <div className="detail-container">
            <HeaderDetail title="结算单详情" containerStyle={headerStyle}>
                <SubmitButton
                    id={id}
                    form={form}
                    type={type}
                    change_type={change_type}
                    disabled={disabled}
                    dataSource={dataSource}
                    list={list}
                />
            </HeaderDetail>
            <Form form={form}>
                <TableButton
                    columns={newColumns}
                    dataSource={dataSource}
                    setDataSource={setDataSource}
                    selectedRowKeys={selectedRowKeys}
                    setSelectedRowKeys={setSelectedRowKeys}
                    selectedRows={selectedRows}
                    setSelectedRows={setSelectedRows}
                />
                <Table
                    style={{ padding: '24px 12px 0 12px' }}
                    rowKey="settlement_code"
                    loading={loading}
                    columns={newColumns}
                    dataSource={dataSource}
                    pagination={false}
                    scroll={{ x: 1800, y: 'calc(100vh - 340px)' }}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                />
            </Form>
        </div>
    );
};
export default Index;
