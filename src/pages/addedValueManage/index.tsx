import { useEffect, useState } from 'react';
import { EntryTabs } from '@/components/projectEntryTabs';
import { message, TabsProps, Tabs } from 'antd';
import { BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import { getPermission } from '@/utils/tools';

const TAB_DATAMAP: ObjType = {
    addValueData: {
        code: 'pms_business_value_data',
        icon: 'icon-appreciation',
        label: '增值数据',
        color: '#2BBA25',
        task_name: 'addValueData',
    },
    addValueApply: {
        code: 'pms_business_value_enable_apply',
        icon: 'icon-appreciation_apply',
        label: '增值启用申请',
        color: '#FF762E',
        task_name: 'addValueApply',
    },
    addValueReview: {
        code: 'pms_business_value_enable_audit',
        icon: 'icon-appreciation_check',
        label: '增值启用审核',
        color: '#C578F6',
        task_name: 'addValueReview',
    },
    addValueChangeApply: {
        code: 'pms_business_value_change_apply',
        icon: 'icon-appreciation_change',
        label: '增值变更申请',
        color: '#00BEF8',
        task_name: 'addValueChangeApply',
    },
    addValueChangeReview: {
        code: 'pms_business_value_change_audit',
        icon: 'icon-appreciation_change_review',
        label: '增值变更审核',
        color: '#FF9500',
        task_name: 'addValueChangeReview',
    },
    addValueDisableApply: {
        code: 'pms_business_value_disable_apply',
        icon: 'icon-appreciation_disabled',
        label: '增值禁用申请',
        color: '#FF9500',
        task_name: 'addValueDisableApply',
    },
    addValueDisableReview: {
        code: 'pms_business_value_disable_audit',
        icon: 'icon-appreciation_disabling_review',
        label: '增值禁用审核',
        color: '#FF9500',
        task_name: 'addValueDisableReview',
    },
};

const Index = () => {
    const [activeKey, setActiveKey] = useState<string>('a');
    const [list, setList] = useState<any>([]);

    const items: TabsProps['items'] = [
        {
            key: 'a',
            label: '增值管理',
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
                    task_name: 'addValueData',
                },
                {
                    task_name: 'addValueApply',
                },
                {
                    task_name: 'addValueReview',
                },
                {
                    task_name: 'addValueChangeApply',
                },
                {
                    task_name: 'addValueChangeReview',
                },
                {
                    task_name: 'addValueDisableApply',
                },
                {
                    task_name: 'addValueDisableReview',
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
