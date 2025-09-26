import { lazy } from 'react';
import { MailOutlined, SettingOutlined } from '@ant-design/icons';
import { Navigate, useRoutes } from 'react-router-dom';

const Home = lazy(() => import('@/pages/home'));
const BussinessLedger = lazy(() => import('@/pages/bussinessLedger'));
const ContractManagement = lazy(() => import('@/pages/contractManagement'));
const NotFind = lazy(() => import('@/pages/notFind'));
const AddedValueManage = lazy(() => import('@/pages/addedValueManage'));
const CreditManage = lazy(() => import('@/pages/creditManage'));
const WriteOffManage = lazy(() => import('@/pages/writeOffManage'));
const AdvanceManage = lazy(() => import('@/pages/advanceManage'));
const ReceivableManage = lazy(() => import('@/pages/receivableManage'));
const ProposalTask = lazy(() => import('@/pages/proposalTask'));
const OutsourceOrder = lazy(() => import('@/pages/outsourceOrder'));
const OutsourceProposalTask = lazy(() => import('@/pages/outsourceProposalTask'));
const OutsourceData = lazy(() => import('@/pages/outsourceData'));
const AnalyzeTodo = lazy(() => import('@/pages/analyzeTodo'));
const ExceptHanding = lazy(() => import('@/pages/exceptHanding'));
const TerminateSettleAgency = lazy(() => import('@/pages/terminateSettleAgency'));
const SettlementTodo = lazy(() => import('@/pages/settlementTodoEnter/settlementTodo'));
const SettlementOrderSummary = lazy(() => import('@/pages/settlementOrderSummary'));
const SettleOrderUpdate = lazy(() => import('@/pages/settleOrderUpdate'));
const DeliveryMangement = lazy(() => import('@/pages/deliveryMangement'));
const DataManagement = lazy(() => import('@/pages/dataManagement'));
const SettlementConfirmation = lazy(() => import('@/pages/settlementTodoEnter/settlementConfirmation'));
const TosComponent = lazy(() => import('@/pages/dataManagement/tos'));

export const routers: IRouterModule[] = [
    {
        key: 'pms',
        path: '/pms',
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
                        key: 'addedValueManage',
                        path: 'addedValueManage',
                        label: '增值管理',
                        element: <AddedValueManage />,
                    },
                    {
                        key: 'creditManage',
                        path: 'creditManage',
                        label: '信用管理',
                        element: <CreditManage />,
                    },
                    {
                        key: 'writeOffManage',
                        path: 'writeOffManage',
                        label: '核销管理',
                        element: <WriteOffManage />,
                    },
                    {
                        key: 'advanceManage',
                        path: 'advanceManage',
                        label: '预收管理',
                        element: <AdvanceManage />,
                    },
                    {
                        key: 'receivableManage',
                        path: 'receivableManage',
                        label: '应收管理',
                        element: <ReceivableManage />,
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
                key: 'operationCenter',
                label: '运营中心',
                icon: <SettingOutlined />,
                children: [
                    {
                        key: 'openingTask',
                        path: 'openingTask',
                        label: '开题任务',
                        element: <ProposalTask />,
                    },
                    {
                        key: 'exceptHanding',
                        path: 'exceptHanding',
                        label: '异常处理',
                        element: <ExceptHanding />,
                    },
                    {
                        key: 'outsourceOrder',
                        path: 'outsourceOrder',
                        label: '委外订单',
                        element: <OutsourceOrder />,
                    },
                    {
                        key: 'outsourceProposalTask',
                        path: 'outsourceProposalTask',
                        label: '委外开题任务',
                        element: <OutsourceProposalTask />,
                    },
                    {
                        key: 'outsourceData',
                        path: 'outsourceData',
                        label: '委外数据',
                        element: <OutsourceData />,
                    },
                    {
                        key: 'analyzeTodo',
                        path: 'analyzeTodo',
                        label: '分析待办',
                        element: <AnalyzeTodo />,
                    },
                    {
                        key: 'terminateSettleAgency',
                        path: 'terminateSettleAgency',
                        label: '终止结算待办',
                        element: <TerminateSettleAgency />,
                    },
                    {
                        key: 'settlementTodo',
                        path: 'settlementTodo',
                        label: '结算待办',
                        element: <SettlementTodo />,
                    },
                    {
                        key: 'settlementOrderSummary',
                        path: 'settlementOrderSummary',
                        label: '结算单汇总',
                        element: <SettlementOrderSummary />,
                    },
                    {
                        key: 'settleOrderUpdate',
                        path: 'settleOrderUpdate',
                        label: '结算单变更',
                        element: <SettleOrderUpdate />,
                    },
                    {
                        key: 'deliveryMangement',
                        path: 'deliveryMangement',
                        label: '交付管理',
                        element: <DeliveryMangement />,
                    },
                    {
                        key: 'dataManagement',
                        path: 'dataManagement',
                        label: '数据管理',
                        element: <DataManagement />,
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
        path: '/pms/settlementConfirmation/:id/:action',
        element: <SettlementConfirmation />,
    },
    {
        path: '/pms/tos',
        element: <TosComponent />,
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
