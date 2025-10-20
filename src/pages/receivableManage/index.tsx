import { useEffect, useState } from 'react';
import { EntryTabs } from '@/components/projectEntryTabs';
import { message, TabsProps, Tabs } from 'antd';
import { BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import { getPermission } from '@/utils/tools';

const TAB_DATAMAP: ObjType = {
    receivableData: {
        code: 'pms_business_receivable_data',
        icon: 'icon-receipt_data',
        label: '应收数据',
        color: '#2BBA25',
        task_name: 'receivableData',
    },
    badDebtApply: {
        code: 'pms_business_receivable_bad_debt_apply',
        icon: 'icon-a-bad_debt_apply',
        label: '坏账申请',
        color: '#C578F6',
        task_name: 'badDebtApply',
    },
    badDebtReview: {
        code: 'pms_business_receivable_bad_debt_audit',
        icon: 'icon-a-bad_debt_check',
        label: '坏账审核',
        color: '#C578F6',
        task_name: 'badDebtReview',
    },
};

const Index = () => {
    const [activeKey, setActiveKey] = useState<string>('a');
    const [list, setList] = useState<any>([]);

    const items: TabsProps['items'] = [
        {
            key: 'a',
            label: '应收管理',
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
                    task_name: 'receivableData',
                },
                {
                    task_name: 'badDebtApply',
                },
                {
                    task_name: 'badDebtReview',
                },
            ];

            const entryTabs: ObjType[] = [];
            dataset.forEach((item) => {
                if (getPermission(TAB_DATAMAP[item.task_name].code)) {
                    entryTabs.push({
                        ...item,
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
