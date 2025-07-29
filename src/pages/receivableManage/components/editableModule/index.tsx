import React, { useContext, useEffect, useRef } from 'react';
import type { GetRef, InputRef } from 'antd';
import { Form, Input, TableProps, SelectProps, Select, InputNumber } from 'antd';
import { decimalNumRe } from '@/utils/regular';
import './index.scss';

interface EditableCellProps<T extends Record<string, any> = {}> {
    rowIndex: number;
    title: React.ReactNode;
    editable: boolean;
    alias: keyof T;
    dataIndex: keyof T;
    record: T;
    type?: string;
    options: SelectProps['options'];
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
    type,
    rules,
    options,
    handleSave,
    ...restProps
}) => {
    const form = useContext(EditableContext)!;

    // useEffect(() => {
    // if (editable) {
    //     form.setFieldValue(dataIndex, record[alias]);
    // }
    // }, []);

    const save = async () => {
        try {
            const values = await form.validateFields([
                `bad_project_amount_${rowIndex}`,
                `bad_completed_amount_${rowIndex}`,
                `bad_invoice_amount_${rowIndex}`,
            ]);
            handleSave({ ...record, ...values });
        } catch (errInfo) {
            console.log('Save failed:', errInfo);
        }
    };
    const inputSave = async () => {
        try {
            // const values = await form.validateFields([dataIndex]);
            const values = await form.validateFields();
            handleSave({ ...record, ...values });
        } catch (errInfo) {
            console.log('Save failed:', errInfo);
        }
    };

    let childNode = children;

    if (editable) {
        const getRules = () => {
            return [
                {
                    required: true,
                    validator: (rules: any, value: number) => {
                        if (rowIndex || rowIndex === 0) {
                            const badDebtType = form.getFieldValue(`bad_debt_type_${rowIndex}`);
                            if (badDebtType === 1) {
                                if (dataIndex !== `bad_project_amount_${rowIndex}`) {
                                    return Promise.resolve();
                                }
                            } else if (badDebtType === 2) {
                                if (dataIndex === `bad_completed_amount_${rowIndex}`) {
                                    return Promise.resolve();
                                }
                            } else if (badDebtType === 3) {
                                if (dataIndex !== `bad_completed_amount_${rowIndex}`) {
                                    return Promise.resolve();
                                }
                            }
                        }
                        if (!value && value !== 0) {
                            return Promise.reject(`请输入${title}`);
                        } else if (!decimalNumRe.test(value.toString())) {
                            return Promise.reject(`请输入正确的${title}`);
                        } else if (Number(value) < 0) {
                            return Promise.reject(`${title}不能小于0`);
                        }
                        return Promise.resolve();
                    },
                },
            ];
        };

        childNode = (
            <Form.Item style={{ margin: 0 }} name={dataIndex} rules={rules || getRules()} initialValue={record[alias]}>
                {type === 'select' ? (
                    <Select
                        options={options}
                        onBlur={save}
                        onChange={() => {
                            form.validateFields([
                                `bad_project_amount_${rowIndex}`,
                                `bad_completed_amount_${rowIndex}`,
                                `bad_invoice_amount_${rowIndex}`,
                            ]).then(() => {});
                        }}
                    />
                ) : (
                    <InputNumber
                        style={{ width: '100%' }}
                        min={0}
                        step={0.01}
                        onPressEnter={inputSave}
                        onBlur={inputSave}
                    />
                )}
            </Form.Item>
        );
    }

    return <td {...restProps}>{childNode}</td>;
};

export { EditableCell, EditableRow, EditableRowHook };
