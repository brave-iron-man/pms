import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Input, message, Table, Button, Space, Popover } from 'antd';
import type { InputRef } from 'antd';
import type { FilterDropdownProps } from 'antd/es/table/interface';
import { BaseModal } from '@/uiComponents';
import { PlusOutlined, SearchOutlined } from '@ant-design/icons';
import request, { apiMap } from '@/server';
import { useLoading } from '@/hooks';

interface IProps {
    value?: string;
    onChange?: (value: string, data?: ObjType) => void;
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
    const [searchText, setSearchText] = useState<string>('');
    const [searchedColumn, setSearchedColumn] = useState<string>('');
    const searchInput = useRef<InputRef>(null);

    // 自定义高亮函数
    const highlightText = (text: string, searchWords: string[]): React.ReactNode => {
        if (!text || !searchWords || searchWords.length === 0) {
            return text;
        }

        let highlightedText = text;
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

    const handleSearch = (selectedKeys: React.Key[], confirm: () => void, dataIndex: string, paramName: string) => {
        confirm();
        setSearchText(selectedKeys[0] as string);
        setSearchedColumn(dataIndex);

        // 根据不同的列调用不同的API参数
        if (dataIndex === 'task_code') {
            withLoading(getProposaltaskList(selectedKeys[0] as string, undefined));
        } else if (dataIndex === 'contract_num') {
            withLoading(getProposaltaskList(undefined, selectedKeys[0] as string));
        }
    };

    const handleReset = (clearFilters: () => void, dataIndex: string) => {
        clearFilters();
        setSearchText('');
        setSearchedColumn('');
        // 清除搜索条件后重新加载
        withLoading(getProposaltaskList());
    };

    const getColumnSearchProps = (dataIndex: string, placeholder: string) => ({
        filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }: FilterDropdownProps) => (
            <div style={{ padding: 8 }} onKeyDown={(e) => e.stopPropagation()}>
                <Input
                    ref={searchInput}
                    placeholder={placeholder}
                    value={selectedKeys[0]}
                    onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
                    onPressEnter={() =>
                        handleSearch(
                            selectedKeys,
                            confirm,
                            dataIndex,
                            dataIndex === 'task_code' ? 'proposaltask_code' : 'contract_number',
                        )
                    }
                    style={{
                        marginBottom: 8,
                        display: 'block',
                    }}
                />
                <Space>
                    <Button
                        type="primary"
                        onClick={() =>
                            handleSearch(
                                selectedKeys,
                                confirm,
                                dataIndex,
                                dataIndex === 'task_code' ? 'proposaltask_code' : 'contract_number',
                            )
                        }
                        icon={<SearchOutlined />}
                        size="small"
                        style={{
                            width: 90,
                        }}
                    >
                        搜索
                    </Button>
                    <Button
                        onClick={() => handleReset(clearFilters!, dataIndex)}
                        size="small"
                        style={{
                            width: 90,
                        }}
                    >
                        重置
                    </Button>
                </Space>
            </div>
        ),
        filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? '#1677ff' : undefined }} />,
        onFilter: (value: string, record: ObjType) => {
            return record[dataIndex] ? record[dataIndex].toString().toLowerCase().includes(value.toLowerCase()) : false;
        },
        render: (text: any) => {
            const displayText = text || '-';
            return searchedColumn === dataIndex ? highlightText(displayText.toString(), [searchText]) : displayText;
        },
    });

    const resetSearch = useCallback(() => {
        setSearchText('');
        setSearchedColumn('');
        withLoading(getProposaltaskList());
    }, [employee_id, withLoading]);

    const column: any = [
        {
            title: '开题单号',
            dataIndex: 'task_code',
            key: 'task_code',
            width: 120,
            ...getColumnSearchProps('task_code', '搜索开题单号'),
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
            title: '开题金额',
            dataIndex: 'proposal_amount',
            key: 'proposal_amount',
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
            title: '合同编号',
            dataIndex: 'contract_num',
            key: 'contract_num',
            width: 120,
            ...getColumnSearchProps('contract_num', '搜索合同编号'),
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
            title: '子项目编号',
            dataIndex: 'sub_project_code',
            key: 'sub_project_code',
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
            title: '客户单位',
            dataIndex: 'company_a_name',
            key: 'company_a_name',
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
            dataIndex: 'sale_man',
            key: 'sale_man',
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

    const getProposaltaskList = async (proposaltask_code?: string, contract_number?: string) => {
        try {
            const { status, data } = await request.get(apiMap.getProposalCodeInfo, {
                employee_id: employee_id,
                proposaltask_code: proposaltask_code || '',
                contract_number: contract_number || '',
            });
            if (status.value === 200) {
                setDataSource(data.proposalTaskList);
            }
        } catch (error) {
            console.log(error);
        }
    };

    const handleOK = () => {
        if (selectedRows && selectedRows.length > 0 && selectedRows[0]) {
            onChange?.(selectedRows[0].task_code, selectedRows[0]);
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
            withLoading(getProposaltaskList());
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
                placeholder={'请选择开题单号'}
                disabled={disabled}
                addonAfter={
                    <PlusOutlined
                        onClick={openModal}
                        style={{
                            width: '16px',
                            height: '16px',
                            cursor: 'pointer',
                            pointerEvents: disabled ? 'none' : 'auto',
                        }}
                    />
                }
            />
            <BaseModal
                width={1200}
                open={open}
                title={'开题单号'}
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
