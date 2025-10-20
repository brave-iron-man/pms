import { useEffect, useState } from 'react';
import { EntryTabsNum } from '@/components/projectEntryTabs';
import { message, TabsProps, Tabs } from 'antd';
import { BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import { getPermission } from '@/utils/tools';

const TAB_DATAMAP: ObjType = {
    outsourceProjectProposal: {
        code: 'pms_operation_outsourcing_task_project',
        icon: 'icon-outsourced_back',
        label: '委外项目开题',
        color: '#4099FF',
        task_name: 'outsourceProjectProposal',
    },
    outsourceProposalSummary: {
        code: 'pms_operation_outsourcing_task_summary',
        icon: 'icon-quality_inspection_audit',
        label: '委外开题汇总',
        color: '#FF6666',
        task_name: 'outsourceProposalSummary',
    },
};

const Index = () => {
    const [activeKey, setActiveKey] = useState<string>('a');
    const [list, setList] = useState<any>([]);

    const items: TabsProps['items'] = [
        {
            key: 'a',
            label: '委外开题任务',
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
            const entryTabs: ObjType[] = [];
            const dataset = [
                {
                    task_name: 'outsourceProjectProposal',
                },
                {
                    task_name: 'outsourceProposalSummary',
                },
            ];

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
