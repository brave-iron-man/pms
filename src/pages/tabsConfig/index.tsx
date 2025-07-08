import { lazy } from 'react';
import { componentTabs, componentSet } from './data';
import { AppstoreFilled } from '@ant-design/icons';
import { LazyHoc } from '@/components';

export interface TabsValue {
    key: string;
    label: string;
    children: any;
    closable?: boolean;
    icon?: React.ReactNode;
}

export const tabsValue: TabsValue[] = [];

const paths = Object.keys(componentSet);

for (let key in componentTabs) {
    const path: string | undefined = paths.find((item: string) => item.indexOf(key + '/index.tsx') !== -1);
    const Comp = LazyHoc(lazy(componentSet[path!]));
    tabsValue.push({
        key,
        label: componentTabs[key],
        closable: key === 'mainConsole' ? false : true,
        children: <Comp />,
        icon: key === 'mainConsole' ? <AppstoreFilled /> : undefined,
    });
}
