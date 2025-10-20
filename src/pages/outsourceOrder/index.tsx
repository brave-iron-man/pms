import { useEffect, useState } from 'react';
import { EntryTabsNum } from '@/components/projectEntryTabs';
import { message, TabsProps, Tabs } from 'antd';
import { BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import { getPermission } from '@/utils/tools';

const TAB_DATAMAP: ObjType = {
    outSourceOrderReview: {
        code: 'pms_operation_outsourcing_order_audit',
        icon: 'icon-outsourced_audit',
        label: '委外订单审核',
        color: '#FB8235',
        task_name: 'outSourceOrderReview',
    },
    outSourceQualityReview: {
        code: 'pms_operation_outsourcing_order_quality',
        icon: 'icon-outsourced_check',
        label: '委外订单质检审核',
        color: '#FF6666',
        task_name: 'outSourceQualityReview',
    },
};

const Index = () => {
    const [activeKey, setActiveKey] = useState<string>('a');
    const [list, setList] = useState<any>([]);

    const items: TabsProps['items'] = [
        {
            key: 'a',
            label: '委外订单',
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
                task_name: 'outSourceOrderReview',
            },
            {
                task_name: 'outSourceQualityReview',
            },
        ];

        dataset.forEach((item) => {
            if (getPermission(TAB_DATAMAP[item.task_name].code)) {
                entryTabs.push({
                    ...item,
                    num: 10,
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
