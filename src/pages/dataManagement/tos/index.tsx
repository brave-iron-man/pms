import React, { Fragment, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { message, Table, Button } from 'antd';
import ClipboardJS from 'clipboard';
import request, { apiMap } from '@/server';
import BaseLayout from '@/components/baseLayout';

const columns: ObjType[] = [
    {
        title: '类别',
        dataIndex: 'category',
        align: 'center',
    },
    {
        title: '内容',
        dataIndex: 'content',
        align: 'center',
    },
];
const Index = () => {
    // const { id, action } = useParams();
    const dataSource = [
        {
            id: '1',
            category: '使用教程',
            content: (
                <a href="https://personalbio.feishu.cn/docx/NtTAdIlLHoABzDx2THzcDUxZnZe" target="_blank">
                    https://personalbio.feishu.cn/docx/NtTAdIlLHoABzDx2THzcDUxZnZe
                </a>
            ),
        },
        {
            id: '2',
            category: '请复制"共享链接"信息到TOS客户端输入框，点击【登入】，批量下载数据',
            content: (
                <Fragment>
                    <a href="https://personalbio.feishu.cn/docx/NtTAdIlLHoABzDx2THzcDUxZnZe" target="_blank">
                        共享链接
                    </a>
                    <Button
                        type="text"
                        style={{ marginLeft: 20 }}
                        className="tos-link"
                        data-clipboard-text="https://personalbio.feishu.cn/docx/NtTAdIlLHoABzDx2THzcDUxZnZe"
                        onClick={() => {
                            const clipboard = new ClipboardJS('.tos-link');
                            clipboard.on('success', function (e) {
                                console.log(11);
                                console.info('Action:', e.action);
                                console.info('Text:', e.text);
                                console.info('Trigger:', e.trigger);
                                e.clearSelection();
                                message.success('复制成功');
                            });

                            clipboard.on('error', function (e) {
                                console.error('Action:', e.action);
                                console.error('Trigger:', e.trigger);
                                message.error('复制失败');
                            });
                        }}
                    >
                        点击复制共享链接
                    </Button>
                </Fragment>
            ),
        },
        {
            id: '3',
            category: '授权码',
            content: (
                <Button
                    type="text"
                    className="tos-auth-code"
                    data-clipboard-text="abcde"
                    onClick={() => {
                        const clipboard = new ClipboardJS('.tos-auth-code');
                        clipboard.on('success', function (e) {
                            console.log(11);
                            console.info('Action:', e.action);
                            console.info('Text:', e.text);
                            console.info('Trigger:', e.trigger);
                            e.clearSelection();
                            message.success('复制成功');
                        });

                        clipboard.on('error', function (e) {
                            console.error('Action:', e.action);
                            console.error('Trigger:', e.trigger);
                            message.error('复制失败');
                        });
                    }}
                >
                    点击复制授权码
                </Button>
            ),
        },
        {
            id: '4',
            category: '预设TOS路径',
            content: '/home/tos/tos-personal-bio',
        },
        {
            id: '5',
            category: '过期时间',
            content: '2026-01-01',
        },
    ];
    return (
        <BaseLayout>
            <div style={{ padding: '24px 12px 0 12px', backgroundColor: '#fff' }}>
                <Table rowKey="id" bordered columns={columns} dataSource={dataSource} pagination={false} />
            </div>
        </BaseLayout>
    );
};
export default Index;
