import React, { Fragment, useEffect, useState } from 'react';
import { message, Table } from 'antd';
import { CloseOutlined } from '@ant-design/icons';
import { BaseModal, BaseButton } from '@/uiComponents';
import { columns } from '@/pages/contractManagement/contractReturn/data';
import request, { apiMap } from '@/server';
import styles from './index.module.scss';

interface IProps {
    selectedRows: Record<string, any>[];
    list: () => void;
}
const Index = ({ selectedRows, list }: IProps) => {
    const [open, setOpen] = useState<boolean>(false);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [dataSource, setDataSource] = useState<any>([]);
    const [saleMans, setSaleMans] = useState<string[]>([]);

    useEffect(() => {
        if (open) {
            setDataSource(selectedRows);
            setSaleMans([...new Set(selectedRows.map((item) => item.sale_man))]);
        }
    }, [open]);

    // 打开弹框
    const openChange = () => {
        if (!selectedRows.length) {
            message.warning('请选择操作内容！');
            return;
        }
        setOpen(true);
    };

    // 删除乙方联系人
    const delteSaleManChange = (index: number) => {
        const saleManArr = [...saleMans];
        const dataSourceArr = dataSource.filter((item: Record<string, any>) => item.sale_man !== saleManArr[index]);
        saleManArr.splice(index, 1);
        setSaleMans(saleManArr);
        setDataSource(dataSourceArr);
    };

    // 复选框
    const selectChange = (selectedRowKeys: React.Key[]) => {
        setSelectedRowKeys(selectedRowKeys);
    };

    // 取消
    const handleCancel = () => {
        setOpen(false);
        setSelectedRowKeys([]);
    };
    const handleOk = async () => {
        if (!selectedRowKeys.length) {
            message.warning('请选择操作内容！');
            return;
        }
        const { status, msg } = await request.post(apiMap.contractReturnUrge, { ids: selectedRowKeys });
        if (status.value === 200) {
            message.success('催返成功！');
            handleCancel();
            list();
        } else {
            message.warning(msg);
        }
    };
    return (
        <Fragment>
            <BaseButton type="danger" icon="icon-urge_return" style={{ marginRight: 16 }} onClick={openChange}>
                合同催返
            </BaseButton>
            <BaseModal
                title="合同催返操作"
                open={open}
                width={1200}
                titleIcon="icon-red_urge_return"
                onOk={handleOk}
                onCancel={handleCancel}
            >
                <div className={styles.title}>乙方联系人</div>
                <div className={styles.textarea}>
                    {saleMans.map((item: string, index: number) => (
                        <div className={styles.tag} key={item}>
                            <div className={styles.name}>{item}</div>
                            <CloseOutlined className={styles.icon} onClick={() => delteSaleManChange(index)} />
                        </div>
                    ))}
                </div>
                <Table
                    rowKey="id"
                    style={{ marginTop: '20px' }}
                    columns={columns}
                    dataSource={dataSource}
                    pagination={false}
                    scroll={{ x: 1800, y: 600 }}
                    rowSelection={{
                        selectedRowKeys,
                        onChange: selectChange,
                    }}
                />
            </BaseModal>
        </Fragment>
    );
};
export default Index;
