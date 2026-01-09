import React, { useContext, useEffect, useRef } from 'react';
import type { GetRef, InputRef } from 'antd';
import { Form, Input, TableProps, SelectProps, Select, InputNumber } from 'antd';
import { decimalNumRe, negativeDecimalNumRe } from '@/utils/regular';
import { getNumThousandth, getAmountThousandth } from '@/utils/tools';
import './index.scss';

const getMin = (dataIndex: string) => {
    return dataIndex.includes('proposal_amount') ? {} : { min: 0 };
};
const amountChange = (title: string, dataIndex: string) => {
    return [
        {
            required: true,
            validator: (rule: any, value: number) => {
                const re = dataIndex.includes('proposal_amount') ? negativeDecimalNumRe : decimalNumRe;
                if (!value && value !== 0) {
                    return Promise.reject(`请输入${title}`);
                } else if (!re.test(value.toString())) {
                    return Promise.reject(`请输入正确的${title}`);
                }
                return Promise.resolve();
            },
        },
    ];
};

interface EditableCellProps<T extends Record<string, any> = {}> {
    rowIndex: number;
    title: React.ReactNode;
    editable: boolean;
    alias: keyof T;
    dataIndex: keyof T;
    record: T;
    dataSource: ObjType[];
    rules?: Record<string, any>[];
    handleSave: (record: T) => void;
}

interface EditableRowProps {
    index: number;
}

type FormInstance<T> = GetRef<typeof Form<T>>;

const EditableContext = React.createContext<FormInstance<any> | null>(null);

const EditableRow: React.FC<EditableRowProps> = ({ index, ...props }) => {
    const [form] = Form.useForm();
    return (
        <Form form={form} component={false}>
            <EditableContext.Provider value={form}>
                <tr {...props} />
            </EditableContext.Provider>
        </Form>
    );
};

const EditableRowHook = (form: any) => {
    const EditableRowCustom: React.FC<EditableRowProps> = ({ index, ...props }) => {
        return (
            <Form form={form} component={false}>
                <EditableContext.Provider value={form}>
                    <tr {...props} />
                </EditableContext.Provider>
            </Form>
        );
    };
    return EditableRowCustom;
};

const EditableCell: React.FC<React.PropsWithChildren<EditableCellProps>> = ({
    rowIndex,
    title,
    editable,
    children,
    dataIndex,
    alias,
    record,
    rules,
    dataSource,
    handleSave,
    ...restProps
}) => {
    const form = useContext(EditableContext)!;

    const save = async () => {
        try {
            const validateFields: string[] = [];
            dataSource.forEach((item, i) => {
                validateFields.push(`proposal_amount_${i}`, `increment_amount_${i}`);
            });
            // const values = await form.validateFields();
            // const values = await form.validateFields([dataIndex]);
            const values = await form.validateFields(validateFields);
            handleSave({ ...record, ...values });
        } catch (errInfo) {
            console.log('Save failed:', errInfo);
        }
    };

    let childNode = children;

    if (editable) {
        childNode = (
            <Form.Item
                style={{ margin: 0 }}
                name={dataIndex}
                rules={rules || amountChange(title as string, dataIndex)}
                initialValue={record[alias]}
                preserve={false}
            >
                <InputNumber
                    {...getMin(dataIndex)}
                    formatter={(value) => getAmountThousandth({ value })}
                    parser={(value: string = '') => Number(value.replace(/,/g, ''))}
                    style={{ width: '100%' }}
                    step={0.01}
                    onPressEnter={save}
                    onBlur={save}
                />
            </Form.Item>
        );
    }

    return <td {...restProps}>{childNode}</td>;
};

export { EditableCell, EditableRow, EditableRowHook };
