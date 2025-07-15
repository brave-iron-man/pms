import { useEffect, useState } from 'react';
import { EntryTabs } from '@/components/projectEntryTabs';
import { message, TabsProps, Tabs } from 'antd';
import { BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';

const TAB_DATAMAP: ObjType = {
    receiptData: {
        icon: 'icon-appreciation',
        label: '收款单数据',
        color: '#2BBA25',
        task_name: 'receiptData',
    },
    advanceClaimApply: {
        icon: 'icon-appreciation_apply',
        label: '垫款认领申请',
        color: '#FF762E',
        task_name: 'advanceClaimApply',
    },
    advanceClaimReview: {
        icon: 'icon-appreciation_check',
        label: '垫款认领审核',
        color: '#C578F6',
        task_name: 'advanceClaimReview',
    },
};

const Index = () => {
    const [activeKey, setActiveKey] = useState<string>('a');
    const [list, setList] = useState<any>([]);

    const items: TabsProps['items'] = [
        {
            key: 'a',
            label: '预收管理',
            children: <EntryTabs listData={list} />,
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
                    task_name: 'receiptData',
                },
                {
                    task_name: 'advanceClaimApply',
                },
                {
                    task_name: 'advanceClaimReview',
                },
            ];

            const entryTabs = dataset.map((item) => ({
                ...item,
                ...TAB_DATAMAP[item.task_name],
            }));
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
