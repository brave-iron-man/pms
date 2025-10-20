import { useEffect, useState } from 'react';
import { EntryTabsNum } from '@/components/projectEntryTabs';
import { message, TabsProps, Tabs } from 'antd';
import { BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import { getPermission } from '@/utils/tools';

const TAB_DATAMAP: ObjType = {
    terminateOrderSettle: {
        code: 'pms_operation_settlement_terminate_todo_order',
        icon: 'icon-terminate_order-copy',
        label: '终止订单结算',
        color: '#FB8235',
        task_name: 'terminateOrderSettle',
    },
    terminateProposalSettle: {
        code: 'pms_operation_settlement_terminate_todo_proposal',
        icon: 'icon-terminate_proposal',
        label: '终止开题单结算',
        color: '#FF6666',
        task_name: 'terminateProposalSettle',
    },
};

const Index = () => {
    const [activeKey, setActiveKey] = useState<string>('a');
    const [list, setList] = useState<any>([]);

    const items: TabsProps['items'] = [
        {
            key: 'a',
            label: '终止结算待办',
            children: <EntryTabsNum listData={list} />,
        },
    ];

    const tabChange = (key: string) => {
        setActiveKey(key);
    };

    const getDetectionCounts = async () => {
        const res: any = await request.post('/lib/geneHome/getGeneCounts', {
            page: 1,
            page_size: 10,
            data_params: {
                vl_genecount: {
                    gene_platform: {
                        value: '鉴定',
                        is_null: -1,
                        is_precision: 1,
                    },
                },
            },
        });
        const { data, status, msg } = res;
        if (status.value === 200) {
            const dataset = [
                {
                    task_name: 'terminateOrderSettle',
                },
                {
                    task_name: 'terminateProposalSettle',
                },
            ];

            const entryTabs: ObjType[] = [];
            dataset.forEach((item) => {
                if (getPermission(TAB_DATAMAP[item.task_name].code)) {
                    entryTabs.push({
                        ...item,
                        num: 100,
                        ...TAB_DATAMAP[item.task_name],
                    });
                }
            });
            setList(entryTabs);
        } else {
            message.error(msg);
        }
    };

    useEffect(() => {
        getDetectionCounts();
    }, [activeKey]);

    return (
        <div className={'enterTabs'}>
            <Tabs destroyOnHidden={true} activeKey={activeKey} items={items} onChange={tabChange} />
        </div>
    );
};

export default Index;
