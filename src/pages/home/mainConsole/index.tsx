import { Layout, Menu, MenuProps } from 'antd';
import { useRouter } from '@/hooks';
import { routers, menuRouters } from '@/routers';
import { getItem } from '@/utils/tools';
import { LoadingComponent } from '@/components';
import { useEffect, useState } from 'react';

const { Sider, Content } = Layout;

const siderStyle: React.CSSProperties = {
    width: 200,
    height: 'calc(100vh - 60px)',
    backgroundColor: '#fff',
    overflow: 'auto',
};

const menuStyle: React.CSSProperties = {
    width: 200,
    paddingBottom: 30,
    // height: 'calc(100vh - 60px)',
};

type MenuItem = Required<MenuProps>['items'][number];

const getRouteItem = (
    label: React.ReactNode,
    key: React.Key,
    icon?: React.ReactNode,
    children?: MenuItem[],
    type?: 'group',
): MenuItem => {
    return {
        key,
        icon,
        children,
        label,
        type,
    } as MenuItem;
};

const renderItems = (routers: IRouterModule[]): MenuItem[] | undefined => {
    const result: MenuItem[] = [];

    routers.forEach((item: IRouterModule) => {
        if (!item.key || item.hidden) return;
        const menuItem = getRouteItem(
            item.label,
            item.key as React.Key,
            item.icon,
            item.children ? renderItems(item.children) : void 0,
        );
        result.push(menuItem);
    });

    return result.length > 0 ? result : void 0;
};

const getPath = (data: ObjType[]) => {
    for (let i = 0; i < data.length; i++) {
        if (data[i].path) {
            return data[i].path;
        } else if (data[i].children) {
            return getPath(data[i].children);
        }
    }
};

const Index = () => {
    const [selectedKeys, setSelectKeys] = useState<string[]>(['']);
    const [openKeys, setOpenKeys] = useState<string[]>(['']);
    const { Outlet, navigate, location } = useRouter();

    const onClick: MenuProps['onClick'] = (e) => {
        navigate(e.key);
    };

    const onOpenChange: MenuProps['onOpenChange'] = (keys: string[]) => {
        setOpenKeys(keys);
    };

    useEffect(() => {
        const { isAdmin, permissions = [] } = getItem('userStore');
        const keys = location.pathname.split('/');
        if (location.pathname === '/pms') {
            if (isAdmin) {
                navigate('/pms/contractManagement');
            } else if (permissions.some((item: ObjType) => item.startsWith('pms_business'))) {
                const arr = menuRouters.filter((item) => item.code?.startsWith('pms_business'));
                const path = getPath(arr);
                navigate(`/pms/${path}`);
            } else if (permissions.some((item: ObjType) => item.startsWith('pms_operation'))) {
                const arr = menuRouters.filter((item) => item.code?.startsWith('pms_operation'));
                const path = getPath(arr);
                navigate(`/pms/${path}`);
            } else if (permissions.some((item: ObjType) => item.startsWith('pms_sale'))) {
                const arr = menuRouters.filter((item) => item.code?.startsWith('pms_sale'));
                const path = getPath(arr);
                navigate(`/pms/${path}`);
            } else {
                return navigate('/pms/todoHandle');
            }
        }
        setSelectKeys([keys[2]]);
    }, [location]);

    return (
        <Layout hasSider>
            <Sider style={siderStyle} width={200}>
                <Menu
                    style={menuStyle}
                    selectedKeys={selectedKeys}
                    openKeys={openKeys}
                    onOpenChange={onOpenChange}
                    // mode={'vertical'}
                    // triggerSubMenuAction={'hover'}
                    mode={'inline'}
                    onClick={onClick}
                    items={renderItems(routers[0].children as IRouterModule[])}
                />
            </Sider>
            <Content style={{ padding: '12px 10px' }}>
                <LoadingComponent>
                    <Outlet />
                </LoadingComponent>
            </Content>
        </Layout>
    );
};

export default Index;
