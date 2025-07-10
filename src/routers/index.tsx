import { lazy } from 'react';
import { MailOutlined, SettingOutlined } from '@ant-design/icons';
import { Navigate, useRoutes } from 'react-router-dom';

const Home = lazy(() => import('@/pages/home'));
const BussinessLedger = lazy(() => import('@/pages/bussinessLedger'));
const ContractManagement = lazy(() => import('@/pages/contractManagement'));
const NotFind = lazy(() => import('@/pages/notFind'));

export const routers: IRouterModule[] = [
    {
        path: '/pms/',
        element: <Home />,
        children: [
            {
                key: 'home',
                label: '商务中心',
                icon: <MailOutlined />,
                children: [
                    {
                        key: 'contractManagement',
                        path: 'contractManagement',
                        label: '合同管理',
                        element: <ContractManagement />,
                    },
                    {
                        key: 'bussinessLedger',
                        path: 'bussinessLedger',
                        label: '商务台账',
                        element: <BussinessLedger />,
                    },
                ],
            },
            {
                key: 'baseData',
                label: '基础数据',
                icon: <SettingOutlined />,
                children: [
                    { key: 'O9', label: 'Option 9' },
                    { key: 'O10', label: 'Option 10' },
                    { key: 'O11', label: 'Option 11' },
                    { key: 'O12', label: 'Option 12' },
                ],
            },
        ],
    },
    {
        path: '/pms',
        element: <Navigate to="/pms/contractManagement" />,
    },
    {
        path: '/pms/*',
        element: <NotFind />,
    },
];

const RouterComponent = (): React.ReactElement | null => {
    return useRoutes(routers);
};

export default RouterComponent;
