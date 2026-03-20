import { getNumThousandth, getAmountThousandth } from '@/utils/tools';
import { Popover } from 'antd';
export const columns: ObjType[] = [
    {
        title: '序号',
        dataIndex: 'sort_num',
        width: 60,
        fixed: 'left',
        render: (text: any, record: ObjType, index: number) => index + 1,
    },
    {
        title: '合同编号',
        dataIndex: 'contract_code',
        fixed: 'left',
    },
    {
        title: '子项目编号',
        dataIndex: 'project_code',
    },
    {
        title: '子项目金额',
        dataIndex: 'project_price',
        align: 'right',
        render: (value: number) => getAmountThousandth({ value }),
    },
    {
        title: '已开题金额',
        dataIndex: 'proposed_amount',
        align: 'right',
        render: (value: number) => getAmountThousandth({ value }),
    },
    {
        title: '可开题金额',
        dataIndex: 'open_proposal_amt',
        align: 'right',
        render: (value: number) => getAmountThousandth({ value }),
    },
    {
        title: '信用金额',
        dataIndex: 'credit_amount',
        align: 'right',
        render: (value: number) => getAmountThousandth({ value }),
    },
    {
        title: '实际开题金额',
        dataIndex: 'actual_proposal_amount',
        align: 'right',
        render: (value: number) => getAmountThousandth({ value }),
    },
    {
        title: '开题金额',
        dataIndex: 'proposal_amount',
        fixed: 'right',
        editable: true,
        render: (value: number) => getAmountThousandth({ value }),
    },
    {
        title: '增值金额',
        dataIndex: 'increment_amount',
        fixed: 'right',
        editable: true,
        render: (value: number) => getAmountThousandth({ value }),
    },
];

export const addColumns: ObjType[] = [
    {
        title: '合同编号',
        dataIndex: 'contract_code',
        fixed: 'left',
        width: 150,
        props: {
            tableName: 'm_project',
            singleSearch: true,
        },
        render: (text: string) => {
            return (
                <Popover content={text}>
                    <div>{text}</div>
                </Popover>
            );
        },
    },
    {
        title: '子项目编号',
        dataIndex: 'project_code',
        width: 180,
        props: {
            tableName: 'm_project',
            singleSearch: true,
        },
        render: (text: string) => {
            return (
                <Popover content={text}>
                    <div>{text}</div>
                </Popover>
            );
        },
    },
    {
        title: '子项目名称',
        dataIndex: 'project_name',
        alias: 'name_cn',
        width: 300,
        props: {
            tableName: 'm_project',
            singleSearch: true,
        },
        render: (text: string) => {
            return (
                <Popover content={text}>
                    <div>{text}</div>
                </Popover>
            );
        },
    },
    {
        title: '客户名称',
        dataIndex: 'contact_name',
        alias: 'name_cn',
        width: 150,
        props: {
            tableName: 'm_contact',
            singleSearch: true,
        },
        render: (text: string) => {
            return (
                <Popover content={text}>
                    <div>{text}</div>
                </Popover>
            );
        },
    },
    {
        title: '客户单位',
        dataIndex: 'customer_name',
        alias: 'name_cn',
        width: 200,
        props: {
            tableName: 'm_customer',
            singleSearch: true,
        },
        render: (text: string) => {
            return (
                <Popover content={text}>
                    <div>{text}</div>
                </Popover>
            );
        },
    },
    {
        title: '子项目金额',
        dataIndex: 'project_price',
        // align: 'right',
        width: 150,
        props: {
            tableName: 'm_project',
            singleSearch: true,
            searchValueType: 'number',
        },
        render: (value: number) => {
            return (
                <Popover content={getAmountThousandth({ value })}>
                    <div style={{ textAlign: 'right' }}>{getAmountThousandth({ value })}</div>
                </Popover>
            );
        },
    },
];

export const editFields = ['proposal_amount', 'increment_amount'];

export const fieldsMap: Record<string, string> = {
    customer_name: 'name_cn',
    contact_nname: 'name_cn',
    project_name: 'name_cn',
};

// 合并扣费子项目列表
export const getSubprojectTable = ({ webOperateType, isRedo, proposalType, analyzeTodoType }: ObjType) => {
    if (webOperateType === 0 || webOperateType === 2 || webOperateType === 4) {
        return true;
    } else if (webOperateType === 1 || webOperateType === 5) {
        return isRedo ? proposalType === 7 : true;
    } else if (webOperateType === 3) {
        return analyzeTodoType !== 2;
    }
};

// 合并扣费子项目-判断开题金额和增值金额是否能编辑
export const getProposalIncrementDisabled = ({ disabled, webOperateType, field, outsourceType }: ObjType) => {
    const editFields = ['proposal_amount', 'increment_amount'];
    if (disabled) {
        return disabled;
    } else if (field && !editFields.includes(field)) {
        return true;
    } else if (webOperateType === 2 && outsourceType !== 1) {
        return true;
    } else if (webOperateType === 3 || webOperateType === 5) {
        return true;
    }
};
