import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Input, message, Table, Button, Space, Popover } from 'antd';
import { BaseModal } from '@/uiComponents';
import { PlusOutlined, SearchOutlined } from '@ant-design/icons';
import request, { apiMap } from '@/server';
import { useLoading } from '@/hooks';
import type { InputRef } from 'antd';
import type { FilterDropdownProps } from 'antd/es/table/interface';

interface IProps {
    value?: string;
    onChange?: (value: string, record?: ObjType) => void;
    disabled?: boolean;
    employee_id: string;
}

const Index: React.FC<IProps> = (props) => {
    const { value, onChange, employee_id, disabled } = props;
    const [open, setOpen] = useState<boolean>(false);
    const [dataSource, setDataSource] = useState<ObjType[]>([]);
    const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
    const [selectedRows, setSelectedRows] = useState<ObjType[]>([]);
    const [loading, withLoading] = useLoading();
    const [searchText, setSearchText] = useState('');
    const [searchedColumn, setSearchedColumn] = useState('');
    const searchInput = useRef<InputRef>(null);

    // 自定义高亮函数，替代Highlighter组件
    const highlightText = (text: string, searchWords: string[]): React.ReactNode => {
        if (!text || !searchWords || searchWords.length === 0) {
            return text;
        }

        let highlightedText = text;
        // 对每个搜索词进行高亮处理
        searchWords.forEach((word) => {
            if (word) {
                const regex = new RegExp(`(${word})`, 'gi');
                highlightedText = highlightedText.replace(
                    regex,
                    '<mark style="background-color: #ffc069; padding: 0;">$1</mark>',
                );
            }
        });

        return <span dangerouslySetInnerHTML={{ __html: highlightedText }} />;
    };

    const getColumnSearchProps = (dataIndex: string) => ({
        filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }: FilterDropdownProps) => (
            <div style={{ padding: 8 }} onKeyDown={(e) => e.stopPropagation()}>
                <Input
                    ref={searchInput}
                    placeholder={`搜索${dataIndex === 'storage_code' ? '入库单号' : '合同编号'}`}
                    value={selectedKeys[0]}
                    onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
                    onPressEnter={() => {
                        confirm();
                        setSearchText(selectedKeys[0] as string);
                        setSearchedColumn(dataIndex);
                        // 调用搜索接口
                        const params: { storage_code?: string; contract_number?: string } = {};
                        if (dataIndex === 'storage_code') {
                            params.storage_code = selectedKeys[0] as string;
                            params.contract_number = undefined;
                        } else if (dataIndex === 'contract_code') {
                            params.contract_number = selectedKeys[0] as string;
                            params.storage_code = undefined;
                        }
                        withLoading(getStorageList(params.storage_code, params.contract_number));
                    }}
                    style={{ marginBottom: 8, display: 'block' }}
                />
                <Space>
                    <Button
                        type="primary"
                        onClick={() => {
                            confirm();
                            setSearchText(selectedKeys[0] as string);
                            setSearchedColumn(dataIndex);
                            // 调用搜索接口
                            const params: {
                                storage_code?: string;
                                contract_number?: string;
                            } = {};
                            if (dataIndex === 'storage_code') {
                                params.storage_code = selectedKeys[0] as string;
                                params.contract_number = undefined;
                            } else if (dataIndex === 'contract_code') {
                                params.contract_number = selectedKeys[0] as string;
                                params.storage_code = undefined;
                            }
                            withLoading(getStorageList(params.storage_code, params.contract_number));
                        }}
                        icon={<SearchOutlined />}
                        size="small"
                        style={{ width: 90 }}
                    >
                        搜索
                    </Button>
                    <Button
                        onClick={() => {
                            clearFilters!();
                            setSearchText('');
                            // 清除搜索条件后重新加载
                            withLoading(getStorageList());
                        }}
                        size="small"
                        style={{ width: 90 }}
                    >
                        重置
                    </Button>
                </Space>
            </div>
        ),
        filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? '#1677ff' : undefined }} />,
        onFilterDropdownVisibleChange: (visible: boolean) => {
            if (visible) {
                setTimeout(() => searchInput.current?.select(), 100);
            }
        },
        render: (text: any) => {
            const displayText = text || '-';
            return searchedColumn === dataIndex ? highlightText(displayText.toString(), [searchText]) : displayText;
        },
    });

    const column: any = [
        {
            title: '入库单号',
            dataIndex: 'storage_code',
            key: 'storage_code',
            width: 120,
            ...getColumnSearchProps('storage_code'),
            render: (text: string) => {
                return (
                    <Popover content={text}>
                        <div style={{ width: 120, overflow: 'hidden' }}>{text}</div>
                    </Popover>
                );
            },
        },
        {
            title: '合同编号',
            dataIndex: 'contract_code',
            key: 'contract_code',
            width: 120,
            ...getColumnSearchProps('contract_code'),
            render: (text: string) => {
                return (
                    <Popover content={text}>
                        <span
                            style={{
                                width: 120,
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                            }}
                        >
                            {text}
                        </span>
                    </Popover>
                );
            },
        },
        {
            title: '客户单位',
            dataIndex: 'company_name',
            key: 'company_name',
            width: 150,
            render: (text: string) => {
                return (
                    <Popover content={text}>
                        <div
                            style={{
                                width: 150,
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                            }}
                        >
                            {text}
                        </div>
                    </Popover>
                );
            },
        },
        {
            title: '客户姓名',
            dataIndex: 'customer_name',
            key: 'customer_name',
            width: 120,
            render: (text: string) => {
                return (
                    <Popover content={text}>
                        <div
                            style={{
                                width: 120,
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                            }}
                        >
                            {text}
                        </div>
                    </Popover>
                );
            },
        },
        {
            title: '销售姓名',
            dataIndex: 'sale_name',
            key: 'sale_name',
            width: 120,
            render: (text: string) => {
                return (
                    <Popover content={text}>
                        <div
                            style={{
                                width: 120,
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                            }}
                        >
                            {text}
                        </div>
                    </Popover>
                );
            },
        },
        {
            title: '备注',
            dataIndex: 'remark',
            key: 'remark',
            width: 120,
            render: (text: string) => {
                return (
                    <Popover content={text}>
                        <div
                            style={{
                                width: 120,
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                            }}
                        >
                            {text}
                        </div>
                    </Popover>
                );
            },
        },
    ];

    const onSelectChange = useCallback((selectedRowKeys: any, newSelectRows: any) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(newSelectRows);
    }, []);

    const openModal = useCallback(() => {
        if (!employee_id) {
            message.warning('销售不能为空！');
            return;
        }
        setOpen(true);
    }, [employee_id]);

    const getStorageList = async (storage_code?: string, contract_number?: string) => {
        try {
            const { status, data } = await request.get(apiMap.getStorageCodeInfo, {
                employee_id: employee_id,
                storage_code: storage_code || '',
                contract_number: contract_number || '',
            });
            if (status.value === 200) {
                setDataSource(data.sampleOrderList);
            }
        } catch (error) {
            console.log(error);
        }
    };

    const handleOK = () => {
        if (selectedRows && selectedRows.length > 0 && selectedRows[0]) {
            onChange?.(selectedRows[0].storage_code, selectedRows[0]);
        }
        setOpen(false);
    };

    const handleClose = () => {
        setDataSource([]);
        setSelectedRowKeys([]);
        setSelectedRows([]);
    };

    useEffect(() => {
        if (open) {
            withLoading(getStorageList());
        }
    }, [open, employee_id]);

    useEffect(() => {
        return () => {
            setSearchText('');
            setSearchedColumn('');
        };
    }, []);

    return (
        <>
            <Input
                value={value}
                placeholder={'请选择入库单号'}
                disabled={disabled}
                addonAfter={
                    <PlusOutlined onClick={openModal} style={{ width: '16px', height: '16px', cursor: 'pointer' }} />
                }
            />
            <BaseModal
                width={1200}
                open={open}
                title={'入库单号'}
                onCancel={() => setOpen(false)}
                onOk={handleOK}
                afterClose={handleClose}
            >
                <Table
                    columns={column}
                    loading={loading}
                    dataSource={dataSource}
                    scroll={{ y: screen.availHeight - 480 }}
                    rowKey={'id'}
                    rowSelection={{
                        type: 'radio',
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                />
            </BaseModal>
        </>
    );
};

export default Index;
