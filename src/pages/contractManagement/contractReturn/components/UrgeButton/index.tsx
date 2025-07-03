import React, { Fragment, useState } from 'react';
import { message } from 'antd';
import { CloseOutlined } from '@ant-design/icons';
import { BaseModal, BaseButton } from '@/uiComponents';
import request, { apiMap } from '@/server';
import Table from '@/components/table';
import { useLoading } from '@/hooks';
import { columns } from '@/pages/contractManagement/contractReturn/data';
import styles from './index.module.scss';

interface IProps {
    selectedKeys: React.Key[];
}
const Index = ({ selectedKeys }: IProps) => {
    const [open, setOpen] = useState<boolean>(false);
    const [loading, withLoading] = useLoading();
    const [listData, setListData] = useState<TableListType>();

    const onChange = () => {
        // if (!selectedKeys.length) {
        //     message.warning('请选择操作内容！');
        //     return;
        // }
        setOpen(true);
    };
    const handleOk = () => {};
    return (
        <Fragment>
            <BaseButton type="danger" icon="icon-urge_return" style={{ marginRight: 16 }} onClick={onChange}>
                合同催返
            </BaseButton>
            <BaseModal
                title="合同催返操作"
                open={open}
                width={1200}
                titleIcon="icon-red_urge_return"
                onOk={handleOk}
                onCancel={() => setOpen(false)}
            >
                <div className={styles.title}>乙方联系人</div>
                <div className={styles.textarea}>
                    <div className={styles.tag}>
                        <div className={styles.name}>ddd</div>
                        <CloseOutlined className={styles.icon} />
                    </div>
                </div>
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns}
                    loading={loading}
                    listData={listData}
                    pagination={false}
                    //   onRefresh={getPrimerList}

                    //   onParamsChange={tableChange}
                    scroll={{ x: 1800 }}
                    requestParams={{}}
                    setRequestParams={() => {}}
                />
            </BaseModal>
        </Fragment>
    );
};
export default Index;
