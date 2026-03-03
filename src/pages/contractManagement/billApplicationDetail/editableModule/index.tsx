import React, { useContext, useEffect, useRef, useState } from "react";
import type { GetRef, InputRef } from "antd";
import { Form, Input, Select, DatePicker } from "antd";
import dayjs from "dayjs";
import "../styles/edittable.scss";

interface EditableCellProps<T extends Record<string, any> = {}> {
  title: React.ReactNode;
  editable: boolean;
  dataIndex: keyof T;
  record: T;
  type?: "input" | "select" | "date";
  required?: boolean;
  options?: ObjType[];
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

const transTime = (time: Date) => {
  return dayjs(time).format("YYYY-MM-DD HH:mm:ss");
};

const EditableCell: React.FC<React.PropsWithChildren<EditableCellProps>> = ({
  title,
  editable,
  children,
  dataIndex,
  record,
  handleSave,
  type = "input",
  required = false,
  options,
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
    if (type === "date" && record[dataIndex]) {
      form.setFieldsValue({ [dataIndex]: dayjs(record[dataIndex]) });
    } else {
      form.setFieldsValue({ [dataIndex]: record[dataIndex] });
    }
  };

  const save = async () => {
    try {
      const values = await form.validateFields();
      for (const key in values) {
        if (typeof values[key] === "object") {
          values[key] = transTime(values[key]);
        }
      }
      handleSave({ ...record, ...values });
      toggleEdit();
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
        rules={[{ required: required, message: `${title} is required.` }]}
      >
        {type === "input" && (
          <Input
            ref={inputRef}
            onPressEnter={save}
            onBlur={save}
          />
        )}
        {type === "select" && (
          <Select
            options={options}
            placeholder="请选择"
            onChange={(value) => {
              form.setFieldsValue({ [dataIndex]: value });
              save();
            }}
          />
        )}
        {type === "date" && (
          <DatePicker
            style={{ width: "100%" }}
            showTime
            defaultValue={dayjs(record[dataIndex])}
            format="YYYY-MM-DD HH:mm:ss"
            onChange={(date, dateString) => {
              form.setFieldValue(dataIndex, date);
              save();
            }}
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

export { EditableCell, EditableRow };
