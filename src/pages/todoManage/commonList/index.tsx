import React, { useEffect, useState } from 'react';
import { Table, message } from 'antd';
import { SyncOutlined } from '@ant-design/icons';
import { BaseButton } from '@/uiComponents';
import request, { apiMap } from '@/server';
import { getItem } from '@/utils/tools';
import { columnsMap } from './data';

const listApiMap: Record<string, string> = {
    todoHandle: apiMap.workflowBusiness,
    todoHandled: apiMap.fetchCompletedTasks,
};

let timer: number;

interface Props {
    page: string;
}

const Index = ({ page }: Props) => {
    const [spin, setSpin] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(false);
    const [dataSource, setDataSource] = useState<ObjType[]>([]);
    const [total, setTotal] = useState<number>(0);
    const [pagination, setPagination] = useState<Record<string, number>>({
        current: 1,
        size: 100,
    });

    useEffect(() => {
        workflowList();
    }, [pagination.size, pagination.current]);

    // 待办列表
    const workflowList = async () => {
        setLoading(true);
        const { data, status, msg } = await request.post(listApiMap[page], {
            page_param: pagination,
            deal_user_id: getItem('userStore')?.userInfo?.id,
        });
        if (status.value === 200) {
            const arr: ObjType[] = [];
            data.records.forEach((item: ObjType) => {
                arr.push({
                    ...item,
                    business_no: <span className="global-highlight-entry">{item.business_no}</span>,
                    subject: `${item.create_user}发起的${item.business_name}待您审核，请点击单据编码查询详情。`,
                });
            });
            setDataSource(arr);
            setTotal(data.total_count);
        } else {
            message.error(msg);
        }
        setLoading(false);
    };

    // 刷新
    const iconRefresh = () => {
        setSpin(true);
        clearTimeout(timer);
        workflowList();
        timer = window.setTimeout(() => {
            setSpin(false);
            clearTimeout(timer);
        }, 500);
    };

    return (
        <div className="global-container">
            <BaseButton
                type="cancel"
                iconType="antd"
                style={{ marginTop: 20, marginBottom: 20 }}
                icon={<SyncOutlined spin={spin} />}
                onClick={iconRefresh}
            >
                刷新
            </BaseButton>
            <Table
                rowKey="id"
                loading={loading}
                columns={columnsMap[page]}
                dataSource={dataSource}
                scroll={{ y: 'calc(100vh - 340px)' }}
                pagination={{
                    current: pagination.current,
                    pageSize: pagination.size,
                    showSizeChanger: true,
                    showQuickJumper: true,
                    showTotal: () => `共 ${total} 条`,
                    pageSizeOptions: [100, 200, 500, 1000],
                    onChange: (current, size) => {
                        setPagination({
                            current,
                            size,
                        });
                    },
                    style: {
                        position: 'fixed',
                        right: '50px',
                        bottom: '0',
                    },
                }}
            />
        </div>
    );
};
export default Index;
