import React, { useState, useEffect, useMemo } from 'react';
import { Form, message } from 'antd';
import HeaderDetail from '@/components/headerDetail';
import Table from '@/components/table';
import { BaseButton } from '@/uiComponents';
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
}

const Index = ({ id, type = 'apply', change_type = 0, disabled }: Props) => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState<boolean>(false);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [selectedRows, setSelectedRows] = useState<ObjType[]>([]);
    const [dataSource, setDataSource] = useState<any>([]);
    const [listData, setListData] = useState<TableListType>();
    const [pagesObj, setPagesObj] = useState<any>({
        page: 1,
        size: 100000,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({});
    const [productList, setProductList] = useState<ObjType[]>([]);

    useEffect(() => {
        if (type === 'apply' && !change_type) {
            getProductList();
        }
    }, []);
    useEffect(() => {
        // 不需要分页
        getSettlementChangeDetailList();
    }, [pagesObj, requestParams]);

    const getSettlementChangeDetailList = async () => {
        setLoading(true);
        const { data, status, msg } = await request.post(apiMap.getSettlementChangeDetailList, {
            page: pagesObj.page,
            page_size: pagesObj.size,
            data_params: requestParams,
        });

        const arr: ObjType[] = [];
        if (status.value === 200) {
            data.result.forEach((item: ObjType) => {
                let obj: ObjType = { id: item.p_settlement.id };
                getColumns({ type, change_type }).forEach((subItem: ObjType) => {
                    if (getAmountFields(change_type)) {
                        obj[subItem.dataIndex] = getNumThousandth(
                            item.p_settlement[subItem.props.tableName][subItem.dataIndex]
                        );
                    } else {
                        obj[subItem.dataIndex] = item[subItem.props.tableName][subItem.dataIndex];
                    }
                });
                arr.push(obj);
            });
        } else {
            message.error(msg);
        }
        setLoading(false);
        setDataSource(arr);
        setSelectedRowKeys([]);
        setSelectedRows([]);
        setListData(data);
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
                        item.product_name_changed = obj.name_cn;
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
                />
            </HeaderDetail>
            <Form form={form}>
                <Table
                    style={{ marginTop: '20px' }}
                    columns={newColumns}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    dataSource={dataSource}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    setPagesObj={setPagesObj}
                    paginationPosition={'bottom'}
                    scroll={{ x: 1800, y: 'calc(100vh - 340px)' }}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    onRefresh={getSettlementChangeDetailList}
                >
                    <TableButton
                        columns={newColumns}
                        dataSource={dataSource}
                        setDataSource={setDataSource}
                        selectedRowKeys={selectedRowKeys}
                        setSelectedRowKeys={setSelectedRowKeys}
                        selectedRows={selectedRows}
                        setSelectedRows={setSelectedRows}
                    />
                </Table>
            </Form>
        </div>
    );
};
export default Index;
