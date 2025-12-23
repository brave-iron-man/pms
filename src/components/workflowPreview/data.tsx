import { Tag } from 'antd';

// tag颜色
export const tagColorMap: Record<string, string> = {
    0: 'default',
    1: 'processing',
    2: 'success',
    3: 'error',
    4: 'default',
};

// tag标签值
export const tagTextMap: Record<string, string> = {
    0: '待审批',
    1: '申请',
    2: '通过',
    3: '驳回',
    4: '已跳过',
};

// 圆圈颜色
export const stepMap: ObjType = {
    0: 'wait',
    1: 'process',
    2: 'process',
    3: 'error',
    4: 'wait',
};

// 发起人和审批人以及结束节点
export const getCreateUser = (item: ObjType[], subItem: ObjType, j: number) => {
    if (j + 1 !== item.length) {
        return `（${j ? subItem.deal_user_name : subItem.create_user}）`;
    }
    // 流程结束不需要返还任何值
    return;
};

// 标签
export const getTag = (item: ObjType[], subItem: ObjType, j: number) => {
    // 审批流结束不需要标签-( j + 1 === item.length审批流结束)
    // 因发起人的节点状态与审批待/已办状态通用一个字段，姑发人标签只能写死（第一条数据为发起人）（j ? tagColorMap[subItem.state] : tagColorMap[1]）
    return j + 1 === item.length ? undefined : (
        <Tag
            style={{
                width: 52,
                textAlign: 'center',
                marginRight: 0,
                cursor: 'default',
            }}
            bordered={false}
            color={j ? tagColorMap[subItem.state] : tagColorMap[1]}
        >
            {j ? tagTextMap[subItem.state] : tagTextMap[1]}
        </Tag>
    );
};

// 圆圈颜色
export const getStatus = (item: ObjType[], subItem: ObjType, j: number) => {
    // 审批流结束
    if (j + 1 === item.length) {
        // 只有发起和结束节点
        if (item.length === 2) {
            return stepMap[1];
        }
        return item[j - 1].state === 2 ? stepMap[1] : stepMap[0];
    } else {
        // 因发起人的节点状态与审批待/已办状态通用一个字段，姑发人标签只能写死（第一条数据为发起人）
        return j ? stepMap[subItem.state] : stepMap[1];
    }
};

// 子标题-时间
export const getSubTitle = (item: ObjType[], subItem: ObjType, j: number) => {
    // 审批流结束
    if (j + 1 === item.length) {
        return;
    } else {
        // 跳过、发起以及正常节点时间
        return j ? (subItem.state === 4 ? '已跳过' : subItem.deal_time) : subItem.create_time;
    }
};

// 描述-建议
export const getDescription = (item: ObjType[], subItem: ObjType, j: number) => {
    // 审批流结束、已跳过和正常节点建议（最后给个空格增加上下间隙）
    return j + 1 === item.length || subItem.state === 4 ? undefined : subItem.suggestion || ' ';
};

export interface Props {
    business_id: string;
    workflow_id: number;
}
