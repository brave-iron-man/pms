import React, { Fragment, useEffect, useState, useRef } from 'react';
import { Drawer, message, Steps, Tag } from 'antd';
import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';
import request, { apiMap } from '@/server';
import { getItem } from '@/utils/tools';
import styles from './index.module.scss';
import { getCreateUser, getTag, getStatus, getSubTitle, getDescription, Props } from './data';

const Index = ({ business_id, workflow_id }: Props) => {
    const timeRef = useRef<number>(new Date().getTime());
    const [open, setOpen] = useState(true);
    const [dataSource, setDataSource] = useState<ObjType[][]>([]);

    // useEffect(() => {
    //     if (!open || !business_id || !workflow_id) return;
    //     workflowNodePreview();
    // }, [open, business_id, workflow_id]);

    useEffect(() => {
        // 关闭审批流预览后值有变化时请求接口
        if (open || !business_id || !workflow_id) return;
        workflowNodePreview();
    }, [business_id, workflow_id]);

    useEffect(() => {
        // 每次打开审批流预览是请求接口
        if (!open || !business_id || !workflow_id) return;
        workflowNodePreview();
    }, [open, business_id, workflow_id]);

    useEffect(() => {
        if (!business_id || !workflow_id || !dataSource.length) return;
        scrollChange();
    }, [dataSource]);

    // 每次打开都是滚动到底部（显示最新的数据）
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
                userId: getItem('userStore')?.userInfo?.id,
            })
            .then(({ code, msg, data }: ObjType) => {
                if (code === 200) {
                    setDataSource(data);
                } else {
                    message.error(msg);
                }
            })
            .catch(() => {});
    };

    return (
        business_id &&
        workflow_id &&
        !!dataSource.length && (
            <Fragment>
                <div
                    id={`workflow-container-${timeRef.current}`}
                    className={`${styles.container} ${open ? styles.workflowOpen : styles.workflowClose}`}
                    onClick={() => setOpen(!open)}
                >
                    {open ? <MenuFoldOutlined /> : <MenuUnfoldOutlined />}
                </div>
                <Drawer
                    title="审批流程"
                    open={open}
                    mask={false}
                    width={450}
                    destroyOnHidden={true}
                    rootStyle={{ position: 'fixed' }}
                    getContainer={`#workflow-container-${timeRef.current}`}
                    onClose={() => setOpen(false)}
                >
                    {dataSource.map((item: ObjType[], i: number) => (
                        <Steps
                            key={i}
                            size="small"
                            direction="vertical"
                            className={styles.stepBox}
                            items={item.map((subItem, j) => ({
                                title: (
                                    <div className={styles.stepTitleBox} key={j}>
                                        <div className={styles.stepTitleBlock}>
                                            <span className={styles.stepTitleNode}>{subItem.node_name}</span>
                                            <span className={styles.stepTitleName}>{getCreateUser(item, j)}</span>
                                        </div>
                                        {getTag(item, j)}
                                    </div>
                                ),
                                status: getStatus(item, j),
                                subTitle: getSubTitle(item, j),
                                description: getDescription(item, j),
                            }))}
                        />
                    ))}
                </Drawer>
            </Fragment>
        )
    );
};
export default Index;
