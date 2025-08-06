import { useEffect, useState } from 'react';
import { EntryTabsNum } from '@/components/projectEntryTabs';
import { message, TabsProps, Tabs } from 'antd';
import { BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';

const TAB_DATAMAP: ObjType = {
    projectOrder: {
        icon: 'icon-contract_data',
        label: '项目订单',
        color: '#2BBA25',
        task_name: 'projectOrder',
    },
    projectProposal: {
        icon: 'icon-contract_return',
        label: '项目开题',
        color: '#FF762E',
        task_name: 'projectProposal',
    },
    proposalAgency: {
        icon: 'icon-collection_list',
        label: '开题代办',
        color: '#C578F6',
        task_name: 'proposalAgency',
    },
    proposalSummary: {
        icon: 'icon-collection_list',
        label: '开题汇总',
        color: '#C578F6',
        task_name: 'proposalSummary',
    },
    projectProposalDetail: {
        icon: 'icon-collection_list',
        label: '开题详情',
        color: '#C578F6',
        task_name: 'projectProposalDetail',
    },
};

const Index = () => {
    const [activeKey, setActiveKey] = useState<string>('a');
    const [list, setList] = useState<any>([]);

    const items: TabsProps['items'] = [
        {
            key: 'a',
            label: '开题任务',
            children: <EntryTabsNum listData={list} />,
        },
    ];
    const tabChange = (key: string) => {
        setActiveKey(key);
    };

    const getDetectionCounts = async () => {
        // const res: any = await request.post('/lib/geneHome/getGeneCounts', {
        //     page: 1,
        //     page_size: 10,
        //     data_params: {
        //         vl_genecount: {
        //             gene_platform: {
        //                 value: '鉴定',
        //                 is_null: -1,
        //                 is_precision: 1,
        //             },
        //         },
        //     },
        // });
        // const { data, status, msg } = res;
        // if (status.value === 200) {
        const dataset = [
            {
                task_name: 'projectOrder',
            },
            {
                task_name: 'projectProposal',
            },
            {
                task_name: 'proposalAgency',
            },
            {
                task_name: 'proposalSummary',
            },
            {
                task_name: 'projectProposalDetail',
            },
        ];

        const entryTabs = dataset.map((item) => ({
            ...item,
            num: 10,
            ...TAB_DATAMAP[item.task_name],
        }));
        setList(entryTabs);
        // } else {
        //     message.error(msg);
        // }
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
