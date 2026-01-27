import React, { useEffect, useState } from 'react';
import { Table } from 'antd';
import { BaseButton, BaseModal } from '@/uiComponents';
import { TableRowSelection } from 'antd/es/table/interface';
import '../styles/edittable.scss';

interface IProps {
    defaultColumns: ObjType[];
    restData: ObjType[];
    disabled?: boolean;
    setVaule: ((value: ObjType[]) => void) | ((updater: (prevState: ObjType[]) => ObjType[]) => void);
}

const Index: React.FC<IProps> = (props) => {
    const { restData, setVaule, defaultColumns, disabled = false } = props;
    const [poolData, setPoolData] = useState<ObjType[]>([]);
    const [open, setOpen] = useState<boolean>(false);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [selectedRows, setSelectedRows] = useState<ObjType[]>([]);
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
        page: 1,
        size: 10,
    });

    const columns: ObjType[] = [
        {
            title: '序号',
            width: 50,
            render: (_: number, record: any, index: number) => pagesObj?.size! * (pagesObj?.page! - 1) + index + 1,
        },
        ...defaultColumns,
    ];

    const openModal = () => {
        setOpen(true);
    };

    const tableSelect: TableRowSelection<ObjType>['onChange'] = (newSelectedRowKeys, newSelectedRows) => {
        setSelectedRowKeys(newSelectedRowKeys);
        setSelectedRows(newSelectedRows);
    };

    const tableChange = (page: number, size: number) => {
        setPagesObj({ page, size });
    };

    const addToList = () => {
        // setVaule(((val: ObjType[]) => [...val, ...selectedRows]) as any);
        setVaule(selectedRows as any);
        const newData = poolData.filter((item: ObjType) => !selectedRowKeys.includes(item.id));
        setPoolData(newData);
        setSelectedRowKeys([]);
        if (!newData.length) {
            setOpen(false);
        }
    };

    useEffect(() => {
        setPoolData(restData);
    }, [restData]);

    return (
        <>
            <BaseButton
                type={'primary'}
                onClick={openModal}
                icon={'icon-add_print-copy'}
                iconType="font"
                style={{ margin: '0 16px 16px 0' }}
                disabled={disabled}
            >
                添加
            </BaseButton>
            <BaseModal
                title={'数据池'}
                open={open}
                width={1400}
                onCancel={() => {
                    setOpen(false);
                    setSelectedRowKeys([]);
                }}
                onOk={addToList}
            >
                <Table<ObjType>
                    bordered
                    dataSource={poolData}
                    scroll={{ x: 600 }}
                    rowKey={'id'}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: tableSelect,
                    }}
                    pagination={{
                        total: poolData.length,
                        showTotal: (total) => `共 ${total} 条`,
                        showSizeChanger: true,
                        showQuickJumper: true,
                        pageSizeOptions: ['10', '20', '50', '100'],
                        current: pagesObj.page,
                        pageSize: pagesObj.size,
                        onChange: tableChange,
                    }}
                    columns={columns}
                />
            </BaseModal>
        </>
    );
};

export default Index;
