import { useEffect, useState } from 'react';
import { EntryTabs } from '@/components/projectEntryTabs';
import { message, TabsProps, Tabs } from 'antd';
import { BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import { getPermission } from '@/utils/tools';

const TAB_DATAMAP: ObjType = {
    saleReverseWriteOffApply: {
        code: 'pms_sale_verification_apply',
        icon: 'icon-contract_return',
        label: '收款反核销申请',
        color: '#FF762E',
        task_name: 'saleReverseWriteOffApply',
    },
    saleReverseWriteOffReview: {
        code: 'pms_sale_verification_audit',
        icon: 'icon-collection_list',
        label: '收款反核销审核',
        color: '#C578F6',
        task_name: 'saleReverseWriteOffReview',
    },
};

const Index = () => {
    const [activeKey, setActiveKey] = useState<string>('a');
    const [list, setList] = useState<any>([]);

    const items: TabsProps['items'] = [
        {
            key: 'a',
            label: '核销管理',
            children: <EntryTabs listData={list} />,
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
                task_name: 'saleReverseWriteOffApply',
                code: 'pms_sale_verification_apply',
            },
            {
                task_name: 'saleReverseWriteOffReview',
                code: 'pms_sale_verification_audit',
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
