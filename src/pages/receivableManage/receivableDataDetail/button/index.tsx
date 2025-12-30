import React, { Component, Fragment } from 'react';
import { message } from 'antd';
import { BaseButton } from '@/uiComponents';
import request, { apiMap } from '@/server';
import { tabsStore } from '@/stores';

const typeMap: Record<string, number> = {
    invoice: 1,
    payment: 2,
};

interface IProps {
    type: string;
    ids: string[];
    activeKey: string;
    detail: string;
}
const Index = ({ type, ids, activeKey, detail }: IProps) => {
    const { removeTabKeys } = tabsStore;
    // 导出
    const receivableDataDetailExport = async () => {
        const { data, status, msg } = await request.post(apiMap.receivableDataDetailExport + activeKey, {
            page: 1,
            page_size: 1000000, // 后期和后端商量如何解决这个问题
            data_params: {
                m_contract: {
                    id: {
                        values: ids,
                        is_null: -1,
                        is_precision: -1,
                        order_type: 'DESC',
                    },
                },
            },
        });
        if (status.value === 200) {
            message.success('下载成功！');
            location.href = data.url;
        } else {
            message.error(msg);
        }
    };

    // 提交
    const receivableDataSubmit = async () => {
        const { status, msg } = await request.post(apiMap.receivableDataSubmit, {
            ids: ids,
            datas: {
                type: typeMap[type],
            },
        });
        if (status.value === 200) {
            message.success('提交成功！');
            // removeTabKeys(detail);
        } else {
            message.error(msg);
        }
    };
    return (
        <Fragment>
            <BaseButton
                type="cancel"
                icon="icon-down1"
                style={{ marginRight: 16 }}
                onClick={receivableDataDetailExport}
            >
                导出
            </BaseButton>
            <BaseButton type="cancel" icon="icon-bad_debt_submit" onClick={receivableDataSubmit}>
                提交
            </BaseButton>
        </Fragment>
    );
};
export default Index;
