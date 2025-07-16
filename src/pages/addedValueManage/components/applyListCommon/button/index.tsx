import React, { Fragment } from 'react';
import ButtonRemarkModal from '@/components/buttonRemarkModal';
import request, { apiMap } from '@/server';
import { message } from 'antd';

const apis: Record<string, string> = {
    submit: apiMap.addValueApplySubmit,
    delete: apiMap.addValueApplyDelete,
    retract: apiMap.addValueApplyRetract,
};
type Props = {
    activeKey: string;
    selectedRowKeys: React.Key[];
    list: () => void;
};
const Index = ({ activeKey, selectedRowKeys, list }: Props) => {
    // 提交、删除、撤回
    const onChange = (type: string) => {
        return async (remark?: string) => {
            const { status, msg } = await request.post(apis[type], {
                remark,
                ids: selectedRowKeys,
            });
            if (status.value === 200) {
                list();
            } else {
                message.error(msg);
            }
        };
    };

    return activeKey === '-1' ? (
        <Fragment>
            <ButtonRemarkModal
                text="提交"
                type="cancel"
                icon="icon-tijaio"
                title="确定要把单据提交到下一个页面"
                titleIcon="icon-c_tijaio"
                selectedRowKeys={selectedRowKeys}
                list={() => onChange('submit')}
            />
            <ButtonRemarkModal
                text="删除"
                type="danger"
                icon="icon-del2"
                title="确定要删除此单据"
                titleIcon="icon-c_del"
                selectedRowKeys={selectedRowKeys}
                list={() => onChange('delete')}
            />
        </Fragment>
    ) : (
        <ButtonRemarkModal
            text="撤回"
            type="cancel"
            icon="icon-back1"
            title="确定要把已提交的单据撤回"
            titleIcon="icon-c_back"
            selectedRowKeys={selectedRowKeys}
            list={() => onChange('retract')}
        />
    );
};
export default Index;
