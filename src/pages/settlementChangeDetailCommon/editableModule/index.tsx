import React, { useContext, useEffect, useRef } from 'react';
import type { GetRef, InputRef } from 'antd';
import { Form, Input, TableProps, SelectProps, Select, InputNumber } from 'antd';
import { decimalNumRe, numRe } from '@/utils/regular';
import { getNumThousandth, getAmountThousandth } from '@/utils/tools';
import './index.scss';

const rulesChange = (title: React.ReactNode, type: string) => {
    if (type === 'input') {
        return [
            {
                required: false,
                message: `请输入${title}`,
            },
        ];
    } else if (type === 'select') {
        return [
            {
                required: true,
                message: `请选择${title}`,
            },
        ];
    } else if (type === 'number') {
        return [
            {
                required: true,
                validator: (rule: any, value: number) => {
                    if (!value && value !== 0) {
                        return Promise.reject(`请输入${title}`);
                    } else if (!decimalNumRe.test(value.toString())) {
                        return Promise.reject(`请输入正确的${title}`);
                    }
                    return Promise.resolve();
                },
            },
        ];
    }
    return [
        {
            required: true,
            validator: (rule: any, value: number) => {
                if (!value && value !== 0) {
                    return Promise.reject(`请输入${title}`);
                } else if (!numRe.test(value.toString()) || value > 100) {
                    return Promise.reject(`请输入正确的${title}`);
                }
                return Promise.resolve();
            },
        },
    ];
};

interface EditableCellProps<T extends Record<string, any> = {}> {
    productList: ObjType[];
    editFields: string[];
    componentType: string;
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
    productList,
    editFields,
    componentType,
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
    const getValidateFields = () => {
        const arr: string[] = [];
        if (editFields.length) {
            dataSource.forEach((item, i) => {
                editFields.forEach((k: string) => {
                    arr.push(`${k}_${i}`);
                });
            });
        }
        return arr;
    };
    const save = async () => {
        try {
            // const values = await form.validateFields();
            // const values = await form.validateFields([dataIndex]);
            const values = await form.validateFields(getValidateFields());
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
                rules={rules || rulesChange(title, componentType)}
                initialValue={record[alias]}
                preserve={false}
            >
                {componentType === 'input' ? (
                    <Input placeholder={`请输入${title}`} onPressEnter={save} onBlur={save} />
                ) : componentType === 'select' ? (
                    <Select
                        showSearch
                        options={productList}
                        placeholder={`请选择${title}`}
                        onChange={save}
                        onBlur={save}
                    />
                ) : componentType === 'number' ? (
                    <InputNumber
                        formatter={(value) => getAmountThousandth({ value })}
                        parser={(value: string = '') => Number(value.replace(/,/g, ''))}
                        style={{ width: '100%' }}
                        min={0}
                        step={0.01}
                        onPressEnter={save}
                        onBlur={save}
                    />
                ) : (
                    <InputNumber
                        formatter={(value) => getAmountThousandth({ value })}
                        parser={(value: string = '') => Number(value.replace(/,/g, ''))}
                        style={{ width: '100%' }}
                        min={0}
                        max={100}
                        step={0.01}
                        onPressEnter={save}
                        onBlur={save}
                    />
                )}
            </Form.Item>
        );
    }

    return <td {...restProps}>{childNode}</td>;
};

export { EditableCell, EditableRow, EditableRowHook };
