import React, { useState, Fragment, useRef, forwardRef, useImperativeHandle } from 'react';
import { message, Table } from 'antd';
import { BaseButton } from '@/uiComponents';
import AddSubProjectTable from './../addSubProjectTable';
import styles from './index.module.scss';
import { columns } from './data';
const Index = (props: ObjType, ref: any) => {
    const addRef = useRef<any>(null);
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState<boolean>(false);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [selectedRows, setSelectedRows] = useState<Record<string, any>[]>([]);
    const [dataSource, setDataSource] = useState<any>([]);
    const [listData, setListData] = useState<TableListType>();
    const [pagesObj, setPagesObj] = useState<any>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({});

    useImperativeHandle(ref, () => ({
        data: dataSource,
    }));

    // 删除
    const deleteChange = () => {
        if (!selectedRows.length) {
            message.warning('请选择要操作的数据！');
            return;
        }
        const data = dataSource.filter((item: ObjType) => !selectedRowKeys.includes(item.id));
        setDataSource(data);
        addRef.current.setData([...selectedRows, ...addRef.current.data]);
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
                <BaseButton type="cancel" className={styles.add} onClick={() => setOpen(true)}>
                    添加
                </BaseButton>
                <BaseButton type="danger" onClick={deleteChange}>
                    删除
                </BaseButton>
            </div>
            <Table
                loading={loading}
                columns={columns}
                dataSource={dataSource}
                pagination={false}
                scroll={{ x: 1500, y: 600 }}
                rowSelection={{
                    selectedRowKeys: selectedRowKeys,
                    onChange: onSelectChange,
                }}
            />
            <AddSubProjectTable
                ref={addRef}
                open={open}
                setOpen={setOpen}
                listData={dataSource}
                setListData={setDataSource}
            />
        </Fragment>
    );
};
export default forwardRef(Index);
