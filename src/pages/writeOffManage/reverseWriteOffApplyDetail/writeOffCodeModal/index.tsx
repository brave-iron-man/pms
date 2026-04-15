import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Input, message } from 'antd';
import { BaseModal } from '@/uiComponents';
import { PlusOutlined } from '@ant-design/icons';
import Table from '@/components/table';
import request, { apiMap } from '@/server';
import { useLoading } from '@/hooks';

interface IProps {
    value?: string;
    onChange?: (value: string, data?: ObjType) => void;
    disabled?: boolean;
    sales: string;
}

const Index: React.FC<IProps> = (props) => {
    const { value, onChange, sales, disabled } = props;
    const [open, setOpen] = useState<boolean>(false);
    const [dataSource, setDataSource] = useState<ObjType[]>([]);
    const [listData, setListData] = useState<TableListType>();
    const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
    const [selectedRows, setSelectedRows] = useState<ObjType[]>([]);
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
        page: 1,
        size: 100,
    });

    const [requestParams, setRequestParams] = useState<ObjType>({
        m_verification: {
            own_userid: {
                value: sales,
                is_null: -1,
                is_precision: 1,
                order_type: 'DESC',
            },
        },
    });
    const [loading, withLoading] = useLoading();

    const column = [
        {
            title: '核销单号',
            dataIndex: 'verification_no',
            key: 'verification_no',
            width: 160,
            fixed: 'left',
            props: {
                tableName: 'm_verification',
                singleSearch: true,
            },
        },
        {
            title: '所有人',
            dataIndex: 'own_username',
            key: 'own_username',
            width: 150,
            props: {
                tableName: 'm_verification',
                singleSearch: true,
            },
        },
        {
            title: '核销金额',
            dataIndex: 'verification_amount',
            key: 'verification_amount',
            width: 150,
            props: {
                tableName: 'm_verification',
                rangeSearch: true,
            },
        },
        {
            title: '核销日期',
            dataIndex: 'verification_date',
            key: 'verification_date',
            width: 140,
            props: {
                tableName: 'm_verification',
                showTime: true,
            },
        },
        {
            title: '合同编号',
            dataIndex: 'contract_code',
            key: 'contract_code',
            width: 140,
            props: {
                tableName: 'm_contract',
                batchSearch: true,
            },
        },
        {
            title: '客户单位',
            dataIndex: 'customer_unit',
            key: 'customer_unit',
            width: 160,
            props: {
                tableName: 'm_customer',
                singleSearch: true,
            },
        },
        {
            title: '客户姓名',
            dataIndex: 'name_cn',
            key: 'name_cn',
            width: 120,
            props: {
                tableName: 'm_customer',
                singleSearch: true,
            },
        },
        {
            title: '发票号',
            dataIndex: 'invoice_no',
            key: 'invoice_no',
            width: 160,
            props: {
                tableName: 'm_verification',
                singleSearch: true,
            },
        },
        {
            title: '收款单号',
            dataIndex: 'receipt_no',
            key: 'receipt_no',
            width: 160,
            props: {
                tableName: 'm_verification',
                singleSearch: true,
            },
        },
    ];

    const onSelectChange = useCallback((selectedRowKeys: any, newSelectRows: any) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(newSelectRows);
    }, []);

    const openModal = useCallback(() => {
        if (!sales) {
            message.warning('销售不能为空！');
            return;
        }
        setOpen(true);
    }, [sales]);

    const requestData = useMemo(() => {
        const values = JSON.parse(JSON.stringify(requestParams));
        const { m_customer } = requestParams;
        if (m_customer?.customer_unit) {
            values.m_customer['name_cn'] = m_customer.customer_unit;
            delete values.m_customer.customer_unit;
        }
        return values;
    }, [requestParams, sales]);

    const getInvoiceList = async () => {
        try {
            const { status, data } = await request.post(apiMap.getVerificationBySalesman, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestData,
            });
            if (status.value === 200) {
                const dataArr = data.result.map((item: ObjType, index: number) => {
                    return {
                        index: index.toString(),
                        id: item.m_verification.id,
                        verification_no: item.m_verification.verification_no,
                        verification_amount: item.m_verification.verification_amount,
                        verification_date: item.m_verification.verification_date,
                        contract_code: item.m_contract.contract_code,
                        customer_unit: item.m_customer.name_cn,
                        name_cn: item.m_contact.name_cn,
                        invoice_no: item.m_verification.invoice_no,
                        receipt_no: item.m_verification.receipt_no,
                        own_username: item.m_verification.own_username,
                    };
                });
                setDataSource(dataArr);
                setListData(data);
            }
        } catch (error) {
            console.log(error);
        }
    };

    const handleOK = () => {
        onChange?.(selectedRows[0].verification_no, selectedRows[0]);
        setOpen(false);
    };

    const handleClose = () => {
        setSelectedRowKeys([]);
        setSelectedRows([]);
        setPagesObj({
            page: 1,
            size: 100,
        });
        setRequestParams({
            m_verification: {
                own_userid: {
                    value: sales,
                    is_null: -1,
                    is_precision: 1,
                    order_type: 'DESC',
                },
            },
        });
    };

    useEffect(() => {
        if (open) {
            withLoading(getInvoiceList());
        }
    }, [open, pagesObj, requestData]);

    useEffect(() => {
        setRequestParams({
            m_verification: {
                own_userid: {
                    value: sales,
                    is_null: -1,
                    is_precision: 1,
                    order_type: 'DESC',
                },
            },
        });
    }, [sales]);

    return (
        <>
            <Input
                value={value}
                placeholder={'请选择核销单号'}
                disabled={disabled}
                addonAfter={
                    <PlusOutlined onClick={openModal} style={{ width: '16px', height: '16px', cursor: 'pointer' }} />
                }
            />
            <BaseModal
                width={1200}
                open={open}
                title={'核销单号'}
                onCancel={() => setOpen(false)}
                onOk={handleOK}
                afterClose={handleClose}
            >
                <Table
                    rowKey={'index'}
                    columns={column}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    showSetColumn={false}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={'default'}
                    dataSource={dataSource}
                    scroll={{ x: 1470, y: 500 }}
                    rowSelection={{
                        type: 'radio',
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                    onRefresh={getInvoiceList}
                />
            </BaseModal>
        </>
    );
};

export default Index;
