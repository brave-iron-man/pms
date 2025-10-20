import { useEffect, useState } from 'react';
import { EntryTabsNum } from '@/components/projectEntryTabs';
import { message, TabsProps, Tabs } from 'antd';
import { BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import { getPermission } from '@/utils/tools';

const TAB_DATAMAP: ObjType = {
    analyzeAbnormalExamine: {
        code: 'pms_operation_proposal_exception_analysis',
        icon: 'icon-analysis_anomalies',
        label: '分析异常审核',
        color: '#FB8235',
        task_name: 'analyzeAbnormalExamine',
    },
    experimentAbnormalExamine: {
        code: 'pms_operation_proposal_exception_experiment',
        icon: 'icon-experimental_anomaly',
        label: '实验异常审核',
        color: '#FF6666',
        task_name: 'experimentAbnormalExamine',
    },
};

const Index = () => {
    const [activeKey, setActiveKey] = useState<string>('a');
    const [list, setList] = useState<any>([]);

    const items: TabsProps['items'] = [
        {
            key: 'a',
            label: '异常处理',
            children: <EntryTabsNum listData={list} />,
        },
    ];

    const tabChange = (key: string) => {
        setActiveKey(key);
    };

    const getDetectionCounts = async () => {
        // const res: any = await request.post("/lib/geneHome/getGeneCounts", {
        //   page: 1,
        //   page_size: 10,
        //   data_params: {
        //     vl_genecount: {
        //       gene_platform: {
        //         value: "鉴定",
        //         is_null: -1,
        //         is_precision: 1,
        //       },
        //     },
        //   },
        // });
        // const { data, status, msg } = res;
        // if (status.value === 200) {
        const entryTabs: ObjType[] = [];
        const dataset = [
            {
                task_name: 'analyzeAbnormalExamine',
            },
            {
                task_name: 'experimentAbnormalExamine',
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
        // } else {
        //   message.error(msg);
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
