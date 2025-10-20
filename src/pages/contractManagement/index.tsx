import { useEffect, useState } from 'react';
import { EntryTabs } from '@/components/projectEntryTabs';
import { message, TabsProps, Tabs } from 'antd';
import { BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import { getPermission } from '@/utils/tools';

const TAB_DATAMAP: ObjType = {
    contractData: {
        code: 'pms_business_contract_data',
        icon: 'icon-contract_data',
        label: '合同数据',
        color: '#2BBA25',
        task_name: 'contractData',
    },
    contractReturn: {
        code: 'pms_business_contract_return',
        icon: 'icon-contract_return',
        label: '合同返还',
        color: '#FF762E',
        task_name: 'contractReturn',
    },
    reminderRecordList: {
        code: 'pms_business_contract_reminder',
        icon: 'icon-collection_list',
        label: '催返记录表',
        color: '#C578F6',
        task_name: 'reminderRecordList',
    },
    billApplication: {
        code: 'pms_business_contract_apply',
        icon: 'icon-bill_application',
        label: '对账单申请',
        color: '#00BEF8',
        task_name: 'billApplication',
    },
    billReview: {
        code: 'pms_business_contract_audit',
        icon: 'icon-bill_review',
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
            const entryTabs: ObjType[] = [];
            const dataset = [
                {
                    task_name: 'contractData',
                },
                {
                    task_name: 'contractReturn',
                },
                {
                    task_name: 'reminderRecordList',
                },
                {
                    task_name: 'billApplication',
                },
                {
                    task_name: 'billReview',
                },
            ];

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
