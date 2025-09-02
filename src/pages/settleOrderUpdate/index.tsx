import { useEffect, useState } from 'react';
import { EntryTabsNum } from '@/components/projectEntryTabs';
import { message, TabsProps, Tabs } from 'antd';
import { BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';

const TAB_DATAMAP: ObjType = {
    projectOrder: {
        icon: 'icon-contract_data',
        label: '结算单变更申请',
        color: '#2BBA25',
        task_name: 'projectOrder',
    },
    projectProposal: {
        icon: 'icon-contract_return',
        label: '结算单变更审核',
        color: '#FF762E',
        task_name: 'projectProposal',
    },
};

const Index = () => {
    const [activeKey, setActiveKey] = useState<string>('a');
    const [list, setList] = useState<any>([]);

    const items: TabsProps['items'] = [
        {
            key: 'a',
            label: '结算单变更',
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
