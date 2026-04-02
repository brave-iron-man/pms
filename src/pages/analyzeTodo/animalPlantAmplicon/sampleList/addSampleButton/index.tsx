import React, { useEffect, useState } from 'react';
import { message, Table } from 'antd';
import { BaseButton, BaseModal } from '@/uiComponents';

interface IProps {
    fullSampleList: ObjType[];
    restData: ObjType[];
    onChange: (data: ObjType[]) => void;
}
const Index: React.FC<IProps> = (props) => {
    const { fullSampleList, restData, onChange } = props;
    const [open, setOpen] = useState<boolean>(false);
    const [tableData, setTableData] = useState<ObjType[]>([]);
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
        page: 1,
        size: 10,
    });
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

    const handleOk = () => {
        if (!selectedRowKeys.length) {
            message.warning('请选择要添加的样品');
            return;
        }
        const selectedValues = tableData.filter((item) => selectedRowKeys.includes(item.id));
        onChange?.(selectedValues);
        setSelectedRowKeys([]);
        setOpen(false);
    };

    const columns: ObjType[] = [
        {
            title: '序号',
            render: (_: React.Key, record: ObjType, index: number) => {
                return (pagesObj.size as number) * ((pagesObj.page as number) - 1) + index + 1;
            },
        },
        {
            title: '订单编号',
            dataIndex: 'sample_bath',
            key: 'sample_bath',
        },
        {
            title: '样品名称',
            dataIndex: 'name_cn',
            key: 'name_cn',
        },
    ];

    useEffect(() => {
        if (restData.length) {
            const list = restData.filter((item: ObjType) => {
                // .map((item: ObjType) => {
                const flag = fullSampleList.every((list: ObjType) => list.name_cn !== item.name_cn);
                if (flag) {
                    return item;
                }
            });
            // .filter(Boolean);
            setTableData([...list, ...fullSampleList]);
        } else {
            setTableData(fullSampleList);
        }
    }, [restData, fullSampleList]);

    return (
        <div style={{ display: 'inline-block', margin: '0 16px 16px 0' }}>
            <BaseButton type="primary" onClick={() => setOpen(true)} icon={'icon-add_samples-copy'}>
                添加样品
            </BaseButton>
            <BaseModal title="添加样品" open={open} width={800} onCancel={() => setOpen(false)} onOk={handleOk}>
                <Table
                    columns={columns}
                    dataSource={tableData}
                    pagination={{
                        total: tableData.length,
                        showTotal: (total) => `共 ${total} 条`,
                        showSizeChanger: true,
                        showQuickJumper: true,
                        pageSize: pagesObj.size,
                        current: pagesObj.page,
                        onChange: (page, pageSize) => {
                            setPagesObj({
                                page,
                                size: pageSize,
                            });
                        },
                    }}
                    rowKey={'id'}
                    rowSelection={{
                        type: 'checkbox',
                        selectedRowKeys,
                        onChange: (selectedRowKeys) => {
                            setSelectedRowKeys(selectedRowKeys);
                        },
                    }}
                />
            </BaseModal>
        </div>
    );
};

export default Index;
