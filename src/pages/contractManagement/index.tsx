import { useEffect, useState } from 'react';
import ProjectEntryTabs from '@/components/projectEntryTabs';
import { message, TabsProps, Tabs } from 'antd';
import { BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';

const TAB_DATAMAP: ObjType = {
    contractData: {
        icon: 'icon-jianding_enter',
        label: '合同数据',
        color: '#2BBA25',
        task_name: 'contractData',
    },
    contractReturn: {
        icon: 'icon-job_list',
        label: '合同返还',
        color: '#FF762E',
        task_name: 'contractReturn',
    },
    reminderRecordList: {
        icon: 'icon-result_list',
        label: '催返记录表',
        color: '#C578F6',
        task_name: 'reminderRecordList',
    },
    billApplication: {
        icon: 'icon-result',
        label: '对账单申请',
        color: '#00BEF8',
        task_name: 'billApplication',
    },
    billReview: {
        icon: 'icon-report_audit',
        label: '对账单审核',
        color: '#FF9500',
        task_name: 'billReview',
    },
};

const Index = () => {
    const [activeKey, setActiveKey] = useState<string>('a');
    const [list, setList] = useState<any>([]);

    const items: TabsProps['items'] = [
        {
            key: 'a',
            label: '合同管理',
            children: <ProjectEntryTabs listData={list} />,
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
                    task_name: 'contractData',
                    num: 10,
                },
                {
                    task_name: 'contractReturn',
                    num: 10,
                },
                {
                    task_name: 'reminderRecordList',
                    num: 10,
                },
                {
                    task_name: 'billApplication',
                    num: 10,
                },
                {
                    task_name: 'billReview',
                    num: 10,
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
            <Tabs destroyInactiveTabPane={true} activeKey={activeKey} items={items} onChange={tabChange} />
        </div>
    );
};

export default Index;
