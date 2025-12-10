import React, { Fragment, useEffect, useState } from 'react';
import { Drawer, message, Steps, Tag } from 'antd';
import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';
import request, { apiMap } from '@/server';
import styles from './index.module.scss';

const tagColorMap: Record<string, string> = {
    1: 'processing',
    2: 'success',
    3: 'error',
};
const tagTextMap: Record<string, string> = {
    1: '申请',
    2: '通过',
    3: '驳回',
};

const statusMap: ObjType = {
    1: 'process',
    2: 'process',
    3: 'error',
};

interface Props {
    business_id: string;
    workflow_id: number;
}
const Index = ({ business_id, workflow_id }: Props) => {
    const [open, setOpen] = useState(true);
    const [dataSource, setDataSource] = useState<ObjType[]>([]);

    useEffect(() => {
        if (!open || !business_id || !workflow_id) return;
        workflowNodePreview();
    }, [open, business_id, workflow_id]);

    useEffect(() => {
        if (!business_id || !workflow_id) return;
        scrollChange();
    }, [dataSource]);

    // 滚动到底部
    const scrollChange = () => {
        const el = document.querySelector('.ant-drawer-body');
        el?.scrollTo({ top: el?.scrollHeight });
    };

    // 审批数据
    const workflowNodePreview = () => {
        request
            .post(apiMap.workflowNodePreview, {
                businessId: business_id,
                workflowId: workflow_id,
            })
            .then(({ code, msg, data }: ObjType) => {
                if (code == 200) {
                    setDataSource(data);
                } else {
                    message.error(msg);
                }
            })
            .catch(() => {});
    };

    return (
        business_id &&
        workflow_id && (
            <Fragment>
                <div
                    id="workflow-container"
                    className={`${styles.container} ${open ? styles.workflowOpen : styles.workflowClose}`}
                    onClick={() => setOpen(!open)}
                >
                    {open ? <MenuFoldOutlined /> : <MenuUnfoldOutlined />}
                </div>
                <Drawer
                    title="审批流程"
                    open={open}
                    mask={false}
                    destroyOnHidden={true}
                    rootStyle={{ position: 'fixed' }}
                    getContainer="#workflow-container"
                    onClose={() => setOpen(false)}
                >
                    <Steps
                        direction="vertical"
                        size="small"
                        className={styles.stepBox}
                        items={
                            dataSource.map((item, i) => ({
                                title: (
                                    <div className={styles.stepTitleBox} key={i}>
                                        <div className={styles.stepTitleBlock}>
                                            <span className={styles.stepTitleNode}>{item.node_name}</span>
                                            <span className={styles.stepTitleName}>
                                                （{i ? item.deal_user_name : item.create_user}）
                                            </span>
                                        </div>
                                        <Tag color={item.jump_node_tip ? 'default' : tagColorMap[item.state]}>
                                            {item.jump_node_tip ? '已跳过' : tagTextMap[item.state]}
                                        </Tag>
                                    </div>
                                ),
                                status: statusMap[item.state] || 'wait',
                                subTitle: i ? (item.jump_node_tip ? '已跳过' : item.deal_time) : item.create_time,
                                description: item.suggestion,
                            }))
                            //     [

                            //     {
                            //         title: (
                            //             <div className={styles.stepTitleBox}>
                            //                 <div className={styles.stepTitleBlock}>
                            //                     <span className={styles.stepTitleNode}>bddd</span>
                            //                     <span className={styles.stepTitleName}>（jjjj）</span>
                            //                 </div>
                            //                 <Tag color={'processing'}>通过</Tag>
                            //             </div>
                            //         ),
                            //         subTitle: 'ddd',
                            //         description: 'ddd',
                            //     },
                            // ]
                        }
                    />
                </Drawer>
            </Fragment>
        )
    );
};
export default Index;
