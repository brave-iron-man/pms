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
export const getCreateUser = (item: ObjType[], j: number) => {
    // workflow_status：1-不是结束节点、2-是结束节点
    // 流程结束不需要返还任何值但有时存在只有审批后才知道后续审批流程这个时候流程没有结束
    if (j + 1 !== item.length || (j + 1 === item.length && item[j].workflow_status !== 2)) {
        return `（${j ? item[j].deal_user_name : item[j].create_user}）`;
    }
    return;
};

// 标签
export const getTag = (item: ObjType[], j: number) => {
    // workflow_status：1-不是结束节点、2-是结束节点
    // 审批流结束不需要标签但有时存在只有审批后才知道后续审批流程这个时候流程没有结束
    // 因发起人的节点状态与审批待/已办状态通用一个字段，姑发起人标签只能写死（第一条数据为发起人）
    return j + 1 === item.length && item[j].workflow_status === 2 ? undefined : (
        <Tag
            style={{
                width: 52,
                textAlign: 'center',
                marginRight: 0,
                cursor: 'default',
            }}
            bordered={false}
            color={j ? tagColorMap[item[j].state] : tagColorMap[1]}
        >
            {j ? tagTextMap[item[j].state] : tagTextMap[1]}
        </Tag>
    );
};

// 圆圈颜色
export const getStatus = (item: ObjType[], j: number) => {
    // workflow_status：1-不是结束节点、2-是结束节点
    // 因发起人的节点状态与审批待/已办状态通用一个字段，姑发人标签只能写死（第一条数据为发起人）
    if (j + 1 === item.length && item[j].workflow_status === 2) {
        return item[j].state === 3 || item[j].state === 0 ? stepMap[0] : stepMap[1];
    }
    return j ? stepMap[item[j].state] : stepMap[1];
};

// 子标题-时间
export const getSubTitle = (item: ObjType[], j: number) => {
    if (j + 1 !== item.length) {
        // 跳过、发起以及正常节点时间（待审批是没有处理时间所有只能显示待审批）
        return j ? item[j].deal_time : item[j].create_time;
    }
    // 审批流结束
    return;
};

// 描述-建议
export const getDescription = (item: ObjType[], j: number) => {
    // workflow_status：1-不是结束节点、2-是结束节点
    // 审批流结束但有时存在只有审批后才知道后续审批流程这个时候流程没有结束
    if (j + 1 === item.length && item[j].workflow_status === 2) {
        return;
    }
    // 已跳过和正常节点建议
    return item[j].state === 4 ? '已跳过' : item[j].suggestion || (item[j].state === 0 ? '待审批' : ' ');
};

export interface Props {
    business_id: string;
    workflow_id: number;
}
