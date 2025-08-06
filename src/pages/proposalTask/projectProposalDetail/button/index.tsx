import React, { Fragment } from 'react';
import { BaseButton } from '@/uiComponents';
import ButtonRemarkModal from '@/components/buttonRemarkModal';
import Email from '@/components/email';
interface Props {
    state: number;
}
const Index = ({ state }: Props) => {
    return (
        <Fragment>
            <ButtonRemarkModal
                text="提交"
                type="success"
                icon="icon-save"
                title="确定要把单据提交到下一个页面"
                list={() => {}}
            />
            {state !== 6 && (
                // <BaseButton type="cancel" icon="icon-submitc">
                //     提交并发送
                // </BaseButton>
                <Email
                    type="cancel"
                    text="提交并发送"
                    icon="icon-submitc"
                    buttonStyle={{ marginRight: 0 }}
                    biz_src=""
                    selectedRowKeys={[]}
                />
            )}
        </Fragment>
    );
};
export default Index;
