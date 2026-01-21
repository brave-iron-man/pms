import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Table, message, Tooltip, Tag } from 'antd';
import { SyncOutlined } from '@ant-design/icons';
import { BaseButton } from '@/uiComponents';
import request, { apiMap } from '@/server';
import { getItem } from '@/utils/tools';
import { columnsMap, tagColorMap, nodeState, workflowChange } from './data';

const listApiMap: Record<string, string> = {
    todoHandle: apiMap.workflowBusiness,
    todoHandled: apiMap.fetchCompletedTasks,
};

let timer: number;

interface Props {
    page: string;
}

const Index = ({ page }: Props) => {
    const navigate = useNavigate();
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
        const { data, code, msg } = await request.post(listApiMap[page], {
            page_param: pagination,
            deal_user_id: getItem('userStore')?.userInfo?.id,
        });
        if (code === 200) {
            const arr: ObjType[] = [];
            data.records.forEach((item: ObjType, index: number) => {
                const subject = `${item.create_user}发起的${item.business_name}待您审核，请点击单据编码查询详情。`;
                arr.push({
                    ...item,
                    sort_num: index + 1,
                    node_state: <Tag color={tagColorMap[item.node_state]}>{nodeState[item.node_state]}</Tag>,
                    business_no: (
                        <span
                            className="global-highlight-entry"
                            onClick={() =>
                                workflowChange({
                                    page,
                                    navigate,
                                    department: item.department,
                                    workflow_node: item.workflow_id,
                                    business_id: item.business_id,
                                    business_no: item.business_no,
                                    businsess_json: JSON.parse(item.businsess_json || '{}'),
                                    list: workflowList,
                                })
                            }
                        >
                            {item.business_no}
                        </span>
                    ),
                    subject: (
                        <Tooltip title={subject}>
                            <span>{subject}</span>
                        </Tooltip>
                    ),
                });
            });
            setDataSource(arr);
            setTotal(data.total);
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
                virtual={true}
                loading={loading}
                columns={columnsMap[page]}
                dataSource={dataSource}
                scroll={{ y: window.innerHeight - 340 }}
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
