import React, { useContext, useEffect, useRef, useState } from "react";
import type { GetRef, InputRef, TableProps } from "antd";
import { Form, Input, message, Select, Table } from "antd";
import "./index.scss";

type FormInstance<T> = GetRef<typeof Form<T>>;

const EditableContext = React.createContext<FormInstance<any> | null>(null);

interface EditableRowProps {
  index: number;
}

const EditableRow: React.FC<EditableRowProps> = ({ index, ...props }) => {
  const [form] = Form.useForm();
  return (
    <Form
      form={form}
      component={false}
    >
      <EditableContext.Provider value={form}>
        <tr {...props} />
      </EditableContext.Provider>
    </Form>
  );
};

interface EditableCellProps {
  title: React.ReactNode;
  editable: boolean;
  dataIndex: keyof ObjType;
  record: ObjType;
  handleSave: (record: ObjType) => void;
  titleName?: string;
  editType?: "input" | "select";
  groupOptions?: OptionsType[];
  required?: boolean;
  regex?: RegExp;
  regexMessage?: string;
}

const EditableCell: React.FC<React.PropsWithChildren<EditableCellProps>> = ({
  title,
  titleName,
  editable,
  children,
  dataIndex,
  record,
  handleSave,
  editType,
  groupOptions,
  required,
  regex,
  regexMessage,
  ...restProps
}) => {
  const [editing, setEditing] = useState(false);
  const inputRef = useRef<InputRef>(null);
  const form = useContext(EditableContext)!;

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
    }
  }, [editing]);

  const toggleEdit = () => {
    setEditing(!editing);
    form.setFieldsValue({ [dataIndex]: record[dataIndex] });
  };

  const save = async () => {
    try {
      const values = await form.validateFields();
      const treatmentGroup = values.treatmentGroup || record.treatmentGroup;
      const controlGroup = values.controlGroup || record.controlGroup;
      let target = record.compareMethod;
      if (treatmentGroup && controlGroup) {
        if (treatmentGroup === controlGroup) {
            setTimeout(() => {
              message.error("请勿选择相同的组别！");
            }, 500);
            return; // 发现错误立即终止
          } else {
          target = `${treatmentGroup}/${controlGroup}`;
        }
      }

      toggleEdit();
      handleSave({ ...record, ...values, compareMethod: target });
    } catch (errInfo) {
      console.log("Save failed:", errInfo);
    }
  };

  let childNode = children;

  if (editable) {
    childNode = editing ? (
      <Form.Item
        style={{ margin: 0 }}
        name={dataIndex}
        rules={[
          // 必填项校验规则 - 从columns配置中获取required属性
          ...(required
            ? [
                {
                  required: true,
                  message: `${
                    typeof title === "string" ? title : titleName
                  }为必填项！`,
                },
              ]
            : []),
          // 正则表达式校验规则 - 从columns配置中获取regex和regexMessage属性
          // regex: 用于验证输入格式的正则表达式
          // regexMessage: 验证失败时显示的自定义错误信息，默认为"{title}格式不正确！"
          ...(regex
            ? [
                {
                  pattern: regex,
                  message:
                    regexMessage ||
                    `${
                      typeof title === "string" ? title : titleName
                    }格式不正确！`,
                },
              ]
            : []),
        ]}
      >
        {editType === "input" ? (
          <Input
            ref={inputRef}
            onPressEnter={save}
            onBlur={save}
            placeholder={"请输入"}
          />
        ) : (
          <Select
            options={groupOptions}
            placeholder={"请选择"}
            onChange={save}
          />
        )}
      </Form.Item>
    ) : (
      <div
        className="editable-cell-value-wrap"
        style={{ paddingInlineEnd: 24 }}
        onClick={toggleEdit}
      >
        {children}
      </div>
    );
  }

  return <td {...restProps}>{childNode}</td>;
};

interface EditTableProps extends TableProps<ObjType> {
  columns: ObjType[];
  dataSource: ObjType[];
  setDataSource: (data: ObjType[]) => void;
  groupOptions?: OptionsType[];
}

const EditTable: React.FC<EditTableProps> = (props) => {
  const { columns, dataSource, setDataSource, groupOptions, ...rest } = props;

  const handleSave = (row: ObjType) => {
    const newData = [...dataSource];
    const index = newData.findIndex((item) => row.id === item.id);
    const item = newData[index];

    // 校验字段
    // 1. 检查rep_samName和compareMethod字段的唯一性
    const uniqueFields = ["rep_samName", "compareMethod"];
    for (const field of uniqueFields) {
      if (row.hasOwnProperty(field)) {
        const currentValue = row[field];
        if (
          currentValue !== undefined &&
          currentValue !== null &&
          currentValue !== ""
        ) {
          // 检查当前值是否与其他行的相同字段值重复
          const duplicateIndex = newData.findIndex(
            (item, i) => i !== index && item[field] === currentValue
          );

          if (duplicateIndex !== -1) {
            // 获取字段的中文名称
            const column = columns.find((col) => col.dataIndex === field);
            const fieldName = column
              ? typeof column.title === "string"
                ? column.title
                : column.titleName
              : field;

            setTimeout(() => {
              message.error(
                `第${
                  duplicateIndex + 1
                }行的${fieldName}值与当前编辑值重复，请修改后重试`
              );
            }, 500);
            return; // 有重复值，不保存数据
          }
        }
      }
    }

    // 2. 检查比较组相关字段的有效性（仅当存在treatmentGroup和controlGroup字段时）
    if (row.hasOwnProperty("treatmentGroup") && row.hasOwnProperty("controlGroup")) {
      const { treatmentGroup, controlGroup } = row;
      
      // 检查处理组和比较组是否在groupOptions范围内
      if (groupOptions && groupOptions.length > 0) {
        const groupValues = groupOptions.map(item => item.value);
        
        if (treatmentGroup && !groupValues.includes(treatmentGroup)) {
          setTimeout(() => {
            message.error("处理组不在可选范围内");
          }, 500);
          return;
        }
        
        if (controlGroup && !groupValues.includes(controlGroup)) {
          setTimeout(() => {
            message.error("比较组不在可选范围内");
          }, 500);
          return;
        }
      }
      
      // 检查处理组和比较组的组合是否唯一
      if (treatmentGroup && controlGroup) {
        const combination = `${treatmentGroup}-${controlGroup}`;
        const duplicateIndex = newData.findIndex(
          (item, i) => i !== index && `${item.treatmentGroup}-${item.controlGroup}` === combination
        );
        
        if (duplicateIndex !== -1) {
          setTimeout(() => {
            message.error("处理组和比较组的组合与之前的行重复");
          }, 500);
          return;
        }
      }
    }

    // 2. 检查groupName相关字段
    const groupNameFields: string[] = [];
    if (row.hasOwnProperty("groupName")) groupNameFields.push("groupName");
    // 添加所有以groupName开头的字段
    Object.keys(row).forEach((key) => {
      if (key.startsWith("groupName") && !groupNameFields.includes(key)) {
        groupNameFields.push(key);
      }
    });

    // 获取所有groupName相关字段的值集合
    const fieldValues: { [key: string]: any[] } = {};
    for (const field of groupNameFields) {
      fieldValues[field] = newData.map((item, i) => {
        // 如果是当前编辑的行，使用编辑后的值
        if (i === index) {
          return row[field];
        }
        return item[field];
      });
    }

    // 检查每个groupName字段内部的所有值是否完全相同
    for (const [field, values] of Object.entries(fieldValues)) {
      // 过滤掉空值
      const nonEmptyValues = values.filter(
        (value) => value !== undefined && value !== null && value !== ""
      );

      // 如果没有非空值或只有一个非空值，跳过检查
      if (nonEmptyValues.length <= 1) {
        continue;
      }

      // 检查所有非空值是否都相同
      const allSame = nonEmptyValues.every(
        (value) => value === nonEmptyValues[0]
      );
      if (allSame) {
        // 获取字段的中文名称
        const column = columns.find((col) => col.dataIndex === field);
        const fieldName = column
          ? typeof column.title === "string"
            ? column.title
            : column.titleName
          : field.replace("groupName", "组名");

        setTimeout(() => {
          message.error(`组名字段(${fieldName})的所有非空值完全相同，请检查`);
        }, 500);
        return; // 字段内部所有值都相同，不保存数据
      }
    }

    // 如果有两个或更多groupName相关字段，检查它们之间是否完全相同
    if (groupNameFields.length >= 2) {
      const fieldValuesArray = Object.entries(fieldValues);
      for (let i = 0; i < fieldValuesArray.length; i++) {
        const [field1, values1] = fieldValuesArray[i];
        for (let j = i + 1; j < fieldValuesArray.length; j++) {
          const [field2, values2] = fieldValuesArray[j];

          // 比较两个字段的所有值是否完全相同
          if (JSON.stringify(values1) === JSON.stringify(values2)) {
            // 获取字段的中文名称
            const getFieldName = (field: string) => {
              const column = columns.find((col) => col.dataIndex === field);
              return column
                ? typeof column.title === "string"
                  ? column.title
                  : column.titleName
                : field.replace("groupName", "组名");
            };

            setTimeout(() => {
              message.error(
                `组名字段(${getFieldName(field1)})和(${getFieldName(
                  field2
                )})的所有值完全相同，请检查`
              );
            }, 500);
            return; // 有完全相同的字段，不保存数据
          }
        }
      }
    }

    // 所有校验通过，保存数据
    newData.splice(index, 1, {
      ...item,
      ...row,
    });
    setDataSource(newData);
  };

  const components = {
    body: {
      row: EditableRow,
      cell: EditableCell,
    },
  };

  const columnData = columns.map((col) => {
    const {
      required,
      editable,
      title,
      titleName,
      editType = "input",
      regex,
      regexMessage,
      ...rest
    } = col;

    // 处理 title 显示逻辑
    const formattedTitle = required ? (
      <div>
        <span style={{ color: "red" }}>*</span>
        {title}
      </div>
    ) : (
      title
    );

    // 处理单元格编辑逻辑
    const cellProps = editable
      ? {
          onCell: (record: ObjType) => ({
            record,
            editable,
            dataIndex: col.dataIndex,
            title,
            titleName,
            handleSave,
            editType,
            groupOptions,
            required,
            regex,
            regexMessage,
          }),
        }
      : {};

    return {
      ...rest,
      title: formattedTitle,
      ...cellProps,
    };
  });

  useEffect(() => {
    const target = columns.find((item) => item.dataIndex === "groupName");
    const type = target?.editType || "input";
    if (type === "select") {
      const compareMethods = dataSource.map((item) => item.compareMethod);
      const uniqueMethods = new Set(compareMethods);
      if (uniqueMethods.size !== compareMethods.length) {
        setTimeout(() => {
          message.error("比较方式不能重复！");
        }, 500);
      }
    }
  }, [dataSource]);

  return (
    <Table<ObjType>
      components={components}
      rowClassName={() => "editable-row"}
      bordered
      dataSource={dataSource}
      columns={columnData}
      {...rest}
    />
  );
};

export default EditTable;
