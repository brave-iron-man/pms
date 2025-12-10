import React, { Fragment, useEffect, useState } from 'react';
import { Drawer, Steps, Tag } from 'antd';
import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';
import request, { apiMap } from '@/server';
import styles from './index.module.scss';

const tagColorMap = {
    0: 'processing',
    1: 'default',
    2: 'success',
    3: 'error',
};
const Index = () => {
    const [open, setOpen] = useState(false);
    const [isInitial, setIsInitial] = useState(true);
    useEffect(() => {
        if (!open || !isInitial) return;
        setIsInitial(false);
        scrollChange();
    }, [open]);

    const scrollChange = () => {
        const el = document.querySelector('.ant-drawer-body');
        el?.scrollTo({ top: el?.scrollHeight });
    };

    return (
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
                // closable={false}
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
                    items={[
                        {
                            title: (
                                <div className={styles.stepTitleBox}>
                                    <div className={styles.stepTitleBlock}>
                                        <span className={styles.stepTitleNode}>bddd</span>
                                        <span className={styles.stepTitleName}>（jjjj）</span>
                                    </div>
                                    <Tag color={'processing'}>通过</Tag>
                                </div>
                            ),
                            subTitle: 'ddd',
                            description: 'ddd',
                        },
                        {
                            title: (
                                <div className={styles.stepTitleBox}>
                                    <div className={styles.stepTitleBlock}>
                                        <span className={styles.stepTitleNode}>bddd</span>
                                        <span className={styles.stepTitleName}>（jjjj）</span>
                                    </div>
                                    <Tag color={'default'}>通过</Tag>
                                </div>
                            ),
                            subTitle: 'ddd',
                            description: 'ddd',
                        },
                    ]}
                />
                <Steps
                    direction="vertical"
                    size="small"
                    className={styles.stepBox}
                    items={[
                        {
                            title: (
                                <div className={styles.stepTitleBox}>
                                    <div className={styles.stepTitleBlock}>
                                        <span className={styles.stepTitleNode}>bddd</span>
                                        <span className={styles.stepTitleName}>（jjjj）</span>
                                    </div>
                                    <Tag color={'success'}>通过</Tag>
                                </div>
                            ),
                            subTitle: 'ddd',
                            description: 'ddd',
                        },
                        {
                            title: (
                                <div className={styles.stepTitleBox}>
                                    <div className={styles.stepTitleBlock}>
                                        <span className={styles.stepTitleNode}>bddd</span>
                                        <span className={styles.stepTitleName}>（jjjj）</span>
                                    </div>
                                    <Tag color={'error'}>通过</Tag>
                                </div>
                            ),
                            subTitle: 'ddd',
                            description: 'ddd',
                        },
                    ]}
                />
                <Steps
                    direction="vertical"
                    size="small"
                    className={styles.stepBox}
                    items={[
                        {
                            title: (
                                <div className={styles.stepTitleBox}>
                                    <div className={styles.stepTitleBlock}>
                                        <span className={styles.stepTitleNode}>bddd</span>
                                        <span className={styles.stepTitleName}>（jjjj）</span>
                                    </div>
                                    <Tag color={'processing'}>通过</Tag>
                                </div>
                            ),
                            subTitle: 'ddd',
                            description: 'ddd',
                        },
                        {
                            title: (
                                <div className={styles.stepTitleBox}>
                                    <div className={styles.stepTitleBlock}>
                                        <span className={styles.stepTitleNode}>bddd</span>
                                        <span className={styles.stepTitleName}>（jjjj）</span>
                                    </div>
                                    <Tag color={'default'}>通过</Tag>
                                </div>
                            ),
                            subTitle: 'ddd',
                            description: 'ddd',
                        },
                    ]}
                />
                <Steps
                    direction="vertical"
                    size="small"
                    className={styles.stepBox}
                    items={[
                        {
                            title: (
                                <div className={styles.stepTitleBox}>
                                    <div className={styles.stepTitleBlock}>
                                        <span className={styles.stepTitleNode}>bddd</span>
                                        <span className={styles.stepTitleName}>（jjjj）</span>
                                    </div>
                                    <Tag color={'success'}>通过</Tag>
                                </div>
                            ),
                            subTitle: 'ddd',
                            description: 'ddd',
                        },
                        {
                            title: (
                                <div className={styles.stepTitleBox}>
                                    <div className={styles.stepTitleBlock}>
                                        <span className={styles.stepTitleNode}>bddd</span>
                                        <span className={styles.stepTitleName}>（jjjj）</span>
                                    </div>
                                    <Tag color={'error'}>通过</Tag>
                                </div>
                            ),
                            subTitle: 'ddd',
                            description: 'ddd',
                        },
                    ]}
                />
                <Steps
                    direction="vertical"
                    size="small"
                    className={styles.stepBox}
                    items={[
                        {
                            title: (
                                <div className={styles.stepTitleBox}>
                                    <div className={styles.stepTitleBlock}>
                                        <span className={styles.stepTitleNode}>bddd</span>
                                        <span className={styles.stepTitleName}>（jjjj）</span>
                                    </div>
                                    <Tag color={'processing'}>通过</Tag>
                                </div>
                            ),
                            subTitle: 'ddd',
                            description: 'ddd',
                        },
                        {
                            title: (
                                <div className={styles.stepTitleBox}>
                                    <div className={styles.stepTitleBlock}>
                                        <span className={styles.stepTitleNode}>bddd</span>
                                        <span className={styles.stepTitleName}>（jjjj）</span>
                                    </div>
                                    <Tag color={'default'}>通过</Tag>
                                </div>
                            ),
                            subTitle: 'ddd',
                            description: 'ddd',
                        },
                    ]}
                />
                <Steps
                    direction="vertical"
                    size="small"
                    className={styles.stepBox}
                    items={[
                        {
                            title: (
                                <div className={styles.stepTitleBox}>
                                    <div className={styles.stepTitleBlock}>
                                        <span className={styles.stepTitleNode}>bddd</span>
                                        <span className={styles.stepTitleName}>（jjjj）</span>
                                    </div>
                                    <Tag color={'success'}>通过</Tag>
                                </div>
                            ),
                            subTitle: 'ddd',
                            description: 'ddd',
                        },
                        {
                            title: (
                                <div className={styles.stepTitleBox}>
                                    <div className={styles.stepTitleBlock}>
                                        <span className={styles.stepTitleNode}>bddd</span>
                                        <span className={styles.stepTitleName}>（jjjj）</span>
                                    </div>
                                    <Tag color={'error'}>通过</Tag>
                                </div>
                            ),
                            subTitle: 'ddd',
                            description: 'ddd',
                        },
                    ]}
                />
                <Steps
                    direction="vertical"
                    size="small"
                    className={styles.stepBox}
                    items={[
                        {
                            title: (
                                <div className={styles.stepTitleBox}>
                                    <div className={styles.stepTitleBlock}>
                                        <span className={styles.stepTitleNode}>bddd</span>
                                        <span className={styles.stepTitleName}>（jjjj）</span>
                                    </div>
                                    <Tag color={'processing'}>通过</Tag>
                                </div>
                            ),
                            subTitle: 'ddd',
                            description: 'ddd',
                        },
                        {
                            title: (
                                <div className={styles.stepTitleBox}>
                                    <div className={styles.stepTitleBlock}>
                                        <span className={styles.stepTitleNode}>bddd</span>
                                        <span className={styles.stepTitleName}>（jjjj）</span>
                                    </div>
                                    <Tag color={'default'}>通过</Tag>
                                </div>
                            ),
                            subTitle: 'ddd',
                            description: 'ddd',
                        },
                    ]}
                />
                <Steps
                    direction="vertical"
                    size="small"
                    className={styles.stepBox}
                    items={[
                        {
                            title: (
                                <div className={styles.stepTitleBox}>
                                    <div className={styles.stepTitleBlock}>
                                        <span className={styles.stepTitleNode}>bddd</span>
                                        <span className={styles.stepTitleName}>（jjjj）</span>
                                    </div>
                                    <Tag color={'success'}>通过</Tag>
                                </div>
                            ),
                            subTitle: 'ddd',
                            description: 'ddd',
                        },
                        {
                            title: (
                                <div className={styles.stepTitleBox}>
                                    <div className={styles.stepTitleBlock}>
                                        <span className={styles.stepTitleNode}>bddd</span>
                                        <span className={styles.stepTitleName}>（jjjj）</span>
                                    </div>
                                    <Tag color={'error'}>通过</Tag>
                                </div>
                            ),
                            subTitle: 'ddd',
                            description: 'ddd',
                        },
                    ]}
                />
            </Drawer>
        </Fragment>
    );
};
export default Index;
