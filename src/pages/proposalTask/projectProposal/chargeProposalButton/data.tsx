import { Tooltip } from 'antd';

export const columns = [
    {
        title: '合同编号',
        dataIndex: 'contract_code',
        width: 150,
        props: {
            tableName: 'm_project',
            singleSearch: true,
        },
    },
    {
        title: '子项目编号',
        dataIndex: 'project_code',
        width: 200,
        props: {
            tableName: 'm_project',
            singleSearch: true,
        },
    },
    {
        title: '子项目名称',
        dataIndex: 'name_cn',
        width: 350,
        ellipsis: true,
        props: {
            tableName: 'm_project',
            singleSearch: true,
        },
        render: (text: string) =>
            text && (
                <Tooltip title={text}>
                    <span>{text}</span>
                </Tooltip>
            ),
    },
    {
        title: '客户名称',
        dataIndex: 'contact_name', // name_cn
        props: {
            tableName: 'm_contact',
            singleSearch: true,
        },
        width: 170,
    },
    {
        title: '客户单位',
        dataIndex: 'customer_name', // name_cn
        props: {
            tableName: 'm_customer',
            singleSearch: true,
        },
        width: 250,
        ellipsis: true,
        render: (text: string) =>
            text && (
                <Tooltip title={text}>
                    <span>{text}</span>
                </Tooltip>
            ),
    },
    {
        title: '子项目金额',
        dataIndex: 'project_price',
        width: 150,
        props: {
            tableName: 'm_project',
            singleSearch: true,
        },
    },
];
