import { useEffect, useState } from 'react';
import { EntryTabs } from '@/components/projectEntryTabs';
import { message, TabsProps, Tabs } from 'antd';
import { BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import { getPermission } from '@/utils/tools';

const TAB_DATAMAP: ObjType = {
    creditAmountWriteOff: {
        code: 'pms_business_credit_verification',
        icon: 'icon-contract_data',
        label: '信用金额核销',
        color: '#2BBA25',
        task_name: 'creditAmountWriteOff',
    },
    creditAmountApply: {
        code: 'pms_business_credit_apply',
        icon: 'icon-contract_return',
        label: '信用金额申请',
        color: '#FF762E',
        task_name: 'creditAmountApply',
    },
    creditAmountReview: {
        code: 'pms_business_credit_audit',
        icon: 'icon-collection_list',
        label: '信用金额审核',
        color: '#C578F6',
        task_name: 'creditAmountReview',
    },
    creditAmountShare: {
        code: 'pms_business_credit_distribute',
        icon: 'icon-bill_application',
        label: '信用金额分配',
        color: '#00BEF8',
        task_name: 'creditAmountShare',
    },
    creditAmountUseLedger: {
        code: 'pms_business_credit_ledger',
        icon: 'icon-bill_review',
        label: '信用金额台账',
        color: '#FF9500',
        task_name: 'creditAmountUseLedger',
    },
    groupCreditAmountLedger: {
        code: 'pms_business_credit_group_ledger',
        icon: 'icon-bill_review',
        label: '课题组信用台账',
        color: '#FF9500',
        task_name: 'groupCreditAmountLedger',
    },
};

const Index = () => {
    const [activeKey, setActiveKey] = useState<string>('a');
    const [list, setList] = useState<any>([]);

    const items: TabsProps['items'] = [
        {
            key: 'a',
            label: '信用管理',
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
                    task_name: 'creditAmountWriteOff',
                },
                {
                    task_name: 'creditAmountApply',
                },
                {
                    task_name: 'creditAmountReview',
                },
                {
                    task_name: 'creditAmountShare',
                },
                {
                    task_name: 'creditAmountUseLedger',
                },
                {
                    task_name: 'groupCreditAmountLedger',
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
