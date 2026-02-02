import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { message, Tooltip, Tag } from 'antd';
import Table from '@/components/table';
import request, { apiMap } from '@/server';
import { getItem } from '@/utils/tools';
import { columnsMap, tagColorMap, nodeState, workflowChange } from './data';

const listApiMap: Record<string, string> = {
    todoHandle: apiMap.workflowBusiness,
    todoHandled: apiMap.fetchCompletedTasks,
};

interface Props {
    page: string;
}

const Index = ({ page }: Props) => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState<boolean>(false);
    const [dataSource, setDataSource] = useState<any>([]);
    const [listData, setListData] = useState<TableListType>();
    const [pagesObj, setPagesObj] = useState<any>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({});

    useEffect(() => {
        workflowList();
    }, [pagesObj, requestParams]);

    // 待办列表
    const workflowList = async () => {
        setLoading(true);
        const params: ObjType = {};
        for (let k in requestParams.worflow_node) {
            const obj = requestParams.worflow_node[k];
            if (obj.order_type) {
                params.sort_param = [
                    {
                        column: k,
                        asc: obj.order_type === 'ASC',
                    },
                ];
            }
            if (k === 'workflow_name') {
                params.workflow_id = obj.values;
            } else {
                params[k] = obj.value ?? obj.values;
            }
        }

        const { data, code, msg } = await request.post(listApiMap[page], {
            ...params,
            page_param: {
                current: pagesObj.page,
                size: pagesObj.size,
            },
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
            setLoading(false);
            setDataSource(arr);
            setListData({
                count: 0,
                result: data,
                total_size: data?.total || 0,
            });
        } else {
            message.error(msg);
        }
        setLoading(false);
    };

    return (
        <div className="global-container" style={{ paddingTop: 20 }}>
            <Table
                style={{ marginTop: 20 }}
                loading={loading}
                showSetColumn={false}
                listData={listData}
                pageSize={pagesObj}
                columns={columnsMap[page]}
                dataSource={dataSource}
                requestParams={requestParams}
                setRequestParams={setRequestParams}
                setPagesObj={setPagesObj}
                paginationPosition={'bottom'}
                scroll={{ y: 'calc(100vh - 340px)' }}
                onRefresh={workflowList}
            />
        </div>
    );
};
export default Index;
