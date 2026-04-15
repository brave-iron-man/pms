import { Children, lazy } from 'react';
import { MailOutlined, SettingOutlined } from '@ant-design/icons';
import { Navigate, useRoutes } from 'react-router-dom';
import { getPermission } from '@/utils/tools';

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
const OutsourceBillApplication = lazy(() => import('@/pages/outsourceBillApplication'));
const AnalyzeTodo = lazy(() => import('@/pages/analyzeTodo'));
const ExceptHanding = lazy(() => import('@/pages/exceptHanding'));
const TerminateSettleAgency = lazy(() => import('@/pages/terminateSettleAgency'));
const SettlementTodo = lazy(() => import('@/pages/settlementTodoEnter/settlementTodo'));
const SettlementOrderSummary = lazy(() => import('@/pages/settlementOrderSummary'));
const SettleOrderUpdate = lazy(() => import('@/pages/settleOrderUpdate'));
const DeliveryMangement = lazy(() => import('@/pages/deliveryMangement'));
const DataManagement = lazy(() => import('@/pages/dataManagement'));
const SampleManagement = lazy(() => import('@/pages/sampleManagement'));
const SampleOperateManage = lazy(() => import('@/pages/sampleOperateManage'));

const SettlementConfirmation = lazy(() => import('@/pages/settlementTodoEnter/settlementConfirmation'));
const TosComponent = lazy(() => import('@/pages/dataManagement/tos'));
const TodoManage = lazy(() => import('@/pages/todoManage'));

const SaleContractManagement = lazy(() => import('@/pages/saleContractManagement'));
const SaleAddedValueManage = lazy(() => import('@/pages/saleAddedValueManage'));
const SaleCreditManage = lazy(() => import('@/pages/saleCreditManage'));
const SaleWriteOffManage = lazy(() => import('@/pages/saleWriteOffManage'));
const SaleAdvanceManage = lazy(() => import('@/pages/saleAdvanceManage'));
const SaleReceivableManage = lazy(() => import('@/pages/saleReceivableManage'));
const TodoList = lazy(() => import('@/pages/todoList'));
const OrderPreview = lazy(() => import('@/pages/orderData/previewPage'));
const ProposalSummary = lazy(() => import('@/pages/proposalSummary'));

export const menuRouters = [
    {
        code: 'pms_business',
        key: 'businessCenter',
        label: '商务中心',
        icon: <MailOutlined />,
        children: [
            {
                code: 'pms_business_contract',
                key: 'contractManagement',
                path: 'contractManagement',
                label: '合同管理',
                element: <ContractManagement />,
            },
            {
                code: 'pms_business_value',
                key: 'addedValueManage',
                path: 'addedValueManage',
                label: '增值管理',
                element: <AddedValueManage />,
            },
            {
                code: 'pms_business_credit',
                key: 'creditManage',
                path: 'creditManage',
                label: '信用管理',
                element: <CreditManage />,
            },
            {
                code: 'pms_business_verification',
                key: 'writeOffManage',
                path: 'writeOffManage',
                label: '核销管理',
                element: <WriteOffManage />,
            },
            {
                code: 'pms_business_advance',
                key: 'advanceManage',
                path: 'advanceManage',
                label: '预收管理',
                element: <AdvanceManage />,
            },
            {
                code: 'pms_business_receivable',
                key: 'receivableManage',
                path: 'receivableManage',
                label: '应收管理',
                element: <ReceivableManage />,
            },
            // {
            //     key: 'bussinessLedger',
            //     path: 'bussinessLedger',
            //     label: '商务台账',
            //     element: <BussinessLedger />,
            // },
        ],
    },
    {
        code: 'pms_operation',
        key: 'operationCenter',
        label: '运营中心',
        icon: <SettingOutlined />,
        children: [
            {
                code: 'pms_operation_proposal',
                key: 'proposalManage',
                label: '开题管理',
                children: [
                    {
                        code: 'pms_operation_proposal_task',
                        key: 'openingTask',
                        path: 'openingTask',
                        label: '开题任务',
                        element: <ProposalTask />,
                    },
                    {
                        code: 'pms_operation_proposal_exception',
                        key: 'exceptHanding',
                        path: 'exceptHanding',
                        label: '异常处理',
                        element: <ExceptHanding />,
                    },
                ],
            },
            {
                code: 'pms_operation_outsourcing',
                key: 'outsourceManage',
                label: '委外管理',
                children: [
                    {
                        code: 'pms_operation_outsourcing_order',
                        key: 'outsourceOrder',
                        path: 'outsourceOrder',
                        label: '委外订单',
                        element: <OutsourceOrder />,
                    },
                    {
                        code: 'pms_operation_outsourcing_task',
                        key: 'outsourceProposalTask',
                        path: 'outsourceProposalTask',
                        label: '委外开题任务',
                        element: <OutsourceProposalTask />,
                    },
                    {
                        code: 'pms_operation_outsourcing_data',
                        key: 'outsourceData',
                        path: 'outsourceData',
                        label: '委外数据',
                        element: <OutsourceData />,
                    },
                    {
                        key: 'outsourceBillApplication',
                        path: 'outsourceBillApplication',
                        label: '委外对账单',
                        element: <OutsourceBillApplication />,
                    },
                ],
            },
            {
                code: 'pms_operation_analysis',
                key: 'analyzeManage',
                label: '分析管理',
                children: [
                    {
                        code: 'pms_operation_analysis_todo',
                        key: 'analyzeTodo',
                        path: 'analyzeTodo',
                        label: '分析待办',
                        element: <AnalyzeTodo />,
                    },
                ],
            },
            {
                code: 'pms_operation_settlement',
                key: 'settlementManage',
                label: '结算管理',
                children: [
                    {
                        code: 'pms_operation_settlement_terminate_todo',
                        key: 'terminateSettleAgency',
                        path: 'terminateSettleAgency',
                        label: '终止结算待办',
                        element: <TerminateSettleAgency />,
                    },
                    {
                        code: 'pms_operation_settlement_todo',
                        key: 'settlementTodo',
                        path: 'settlementTodo',
                        label: '结算待办',
                        element: <SettlementTodo />,
                    },
                    {
                        code: 'pms_operation_settlement_summary',
                        key: 'settlementOrderSummary',
                        path: 'settlementOrderSummary',
                        label: '结算单汇总',
                        element: <SettlementOrderSummary />,
                    },
                    {
                        code: 'pms_operation_settlement_change',
                        key: 'settleOrderUpdate',
                        path: 'settleOrderUpdate',
                        label: '结算单变更',
                        element: <SettleOrderUpdate />,
                    },
                ],
            },
            {
                code: 'pms_operation_delivery',
                key: 'deliveryMangement',
                path: 'deliveryMangement',
                label: '交付管理',
                element: <DeliveryMangement />,
            },
            {
                code: 'pms_operation_data',
                key: 'dataManagement',
                path: 'dataManagement',
                label: '数据管理',
                element: <DataManagement />,
            },
            {
                code: 'pms_operation_sample',
                key: 'sampleOperateManage',
                path: 'sampleOperateManage',
                label: '样品管理',
                element: <SampleOperateManage />,
            },
        ],
    },
    {
        code: 'pms_sale',
        key: 'saleCenter',
        label: '销售中心',
        icon: <SettingOutlined />,
        children: [
            {
                code: 'pms_sale_contract',
                key: 'saleContractManagement',
                path: 'saleContractManagement',
                label: '合同管理',
                element: <SaleContractManagement />,
            },
            {
                code: 'pms_sale_value',
                key: 'saleAddedValueManage',
                path: 'saleAddedValueManage',
                label: '增值管理',
                element: <SaleAddedValueManage />,
            },
            {
                code: 'pms_sale_credit',
                key: 'saleCreditManage',
                path: 'saleCreditManage',
                label: '信用管理',
                element: <SaleCreditManage />,
            },
            {
                code: 'pms_sale_verification',
                key: 'saleWriteOffManage',
                path: 'saleWriteOffManage',
                label: '核销管理',
                element: <SaleWriteOffManage />,
            },
            {
                code: 'pms_sale_advance',
                key: 'saleAdvanceManage',
                path: 'saleAdvanceManage',
                label: '预收管理',
                element: <SaleAdvanceManage />,
            },
            {
                code: 'pms_sale_receivable',
                key: 'saleReceivableManage',
                path: 'saleReceivableManage',
                label: '应收管理',
                element: <SaleReceivableManage />,
            },
            {
                code: 'pms_sale_sample',
                key: 'sampleManagement',
                path: 'sampleManagement',
                label: '样品管理',
                element: <SampleManagement />,
            },
            {
                key: 'proposalSummary',
                path: 'proposalSummary',
                label: '开题汇总',
                element: <ProposalSummary />,
            },
        ],
    },
    {
        key: 'todoManage',
        label: '待办管理',
        icon: <MailOutlined />,
        children: [
            {
                key: 'task',
                label: '任务',
                children: [
                    {
                        key: 'todoManage',
                        path: 'todoManage',
                        label: '审批任务',
                        element: <TodoManage />,
                    },
                    {
                        key: 'todoList',
                        path: 'todoList',
                        label: '预开题任务',
                        element: <TodoList />,
                    },
                ],
            },
        ],
    },
];

const getRouters = (arr: ObjType[] = []) => {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i].code) {
            if (getPermission(arr[i].code)) {
                if (arr[i]?.children) {
                    getRouters(arr[i].children);
                }
            } else {
                arr.splice(i, 1);
                --i;
            }
        }
    }
};
// const getRouters = (arr: ObjType[] = []) => {
//     console.log(arr);
//     let index = 0;
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[index].code) {
//             if (getPermission(arr[index].code)) {
//                 console.log(arr[index].code, 22);
//                 console.log(arr[index].children);
//                 ++index;
//                 if (arr[index]?.children) {
//                     getRouters(arr[index].children);
//                 }
//             } else {
//                 // console.log(arr[index].code, 11);
//                 arr.splice(index, 1);
//             }
//         }
//     }
// };
getRouters(menuRouters);

export const routers: IRouterModule[] = [
    {
        key: 'pms',
        path: '/pms',
        element: <Home />,
        children: menuRouters,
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
        path: '/pms/orderPreview/:orderId',
        key: 'orderPreview',
        hidden: true,
        element: <OrderPreview />,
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
