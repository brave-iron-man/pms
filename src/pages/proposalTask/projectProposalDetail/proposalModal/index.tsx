import React, { useState } from 'react';
import { message, Select } from 'antd';
import { BaseModal } from '@/uiComponents';

interface Props {
    onChange: (value: string) => void;
    open: boolean;
    setOpen: (open: boolean) => void;
}
const Index = ({ open, setOpen, onChange }: Props) => {
    const [value, setValue] = useState<string>('');
    const handleOk = () => {
        if (!value) {
            message.warning('请选择开题单号！');
            return;
        }
        setOpen(false);
        onChange(value);
    };
    const selectChange = (value: string) => {
        setValue(value);
    };
    return (
        <BaseModal
            title="请选择开题单号"
            titleIcon="icon-replace"
            open={open}
            onCancel={() => setOpen(false)}
            onOk={handleOk}
        >
            <div>开题单号</div>
            <Select
                style={{
                    width: '100%',
                    marginTop: 12,
                }}
                options={[
                    {
                        label: 'aa',
                        value: 1,
                    },
                ]}
                placeholder="请选择开题单号"
                onChange={selectChange}
            />
        </BaseModal>
    );
};
export default Index;
