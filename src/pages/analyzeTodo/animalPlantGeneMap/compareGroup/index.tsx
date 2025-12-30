import React, { useEffect, useState } from "react";
import { Card, Select, Form, Row, Col, message } from "antd";
import { BaseButton } from "@/uiComponents";
import { convertFlatToFormListStructure } from "@/utils/tools";
import { FormInstance } from "antd/lib";

interface IProps {
  groupOptions: OptionsType[];
  compareFields: ObjType;
  form: FormInstance;
  formListData: ObjType;
}

interface FormItem {
  label: string;
  name: string;
  value?: string;
}

export interface FormListType {
  father: FormItem[];
  mother: FormItem[];
  son: FormItem[];
}

const Index: React.FC<IProps> = (props) => {
  const { groupOptions, form, compareFields, formListData } = props;
  const [type, setType] = useState<keyof FormListType>();

  const [formList, setFormList] = useState<FormListType>({
    father: [
      {
        label: "父本1",
        name: "father1",
      },
    ],
    mother: [
      {
        label: "母本1",
        name: "mother1",
      },
    ],
    son: [
      {
        label: "子代1",
        name: "son1",
      },
      {
        label: "子代2",
        name: "son2",
      },
    ],
  });

  const addForm = () => {
    if (!type) {
      message.warning("请选择类型");
      return;
    }

    const NAME_MAP: ObjType = {
      father: "父本",
      mother: "母本",
      son: "子代",
    };

    setFormList({
      ...formList,
      [type]: [
        ...formList[type],
        {
          label: `${NAME_MAP[type]}${formList[type].length + 1}`,
          name: `${type}${formList[type].length + 1}`,
        },
      ],
    });
  };

  const deleteFormList = (itemType: keyof FormListType) => {
    if (
      formList.father.length > 0 ||
      formList.mother.length > 0 ||
      formList.son.length > 0
    ) {
      formList[itemType].pop();
      setFormList({
        ...formList,
        [itemType]: formList[itemType],
      });
    } else {
      message.error("请至少保留一条数据");
    }
  };

  useEffect(() => {
    if (Object.keys(compareFields).length > 0) {
      setFormList(convertFlatToFormListStructure(compareFields));
    }
  }, [compareFields]);

  useEffect(() => {
    if (formListData) {
      setFormList(convertFlatToFormListStructure(formListData));
    }
  }, [formListData]);
  const renderFormRow = (items: FormItem[], itemType: keyof FormListType) => {
    if (items.length === 0) return null;

    return (
      <Row key={itemType}>
        {items.map((item, index) => (
          <Col
            span={6}
            key={`${itemType}-${index}`}
            offset={index % 3 === 0 ? 0 : 2}
          >
            <Form.Item
              label={item.label}
              name={item.name}
              rules={[
                {
                  required: true,
                  message: `${item.label}请选择`,
                },
              ]}
            >
              <Select
                style={{ width: "100%" }}
                options={groupOptions}
                placeholder={"请选择"}
              />
            </Form.Item>
          </Col>
        ))}
        <Col
          span={1}
          offset={0.5}
        >
          <BaseButton
            type={"danger"}
            style={{ marginLeft: "10px" }}
            onClick={() => deleteFormList(itemType)}
          >
            删除
          </BaseButton>
        </Col>
      </Row>
    );
  };

  return (
    <Card
      title={"比较组"}
      style={{ marginTop: "20px" }}
    >
      <div
        style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}
      >
        <Select
          style={{ width: "200px", marginRight: "10px" }}
          placeholder={"请选择"}
          onChange={(value) => setType(value)}
          options={[
            {
              label: "父本",
              value: "father",
            },
            {
              label: "母本",
              value: "mother",
            },
            {
              label: "子代",
              value: "son",
            },
          ]}
        />
        <BaseButton
          type={"cancel"}
          onClick={addForm}
        >
          添加
        </BaseButton>
      </div>

      <Form form={form}>
        {renderFormRow(formList.father, "father")}
        {renderFormRow(formList.mother, "mother")}
        {renderFormRow(formList.son, "son")}
      </Form>
    </Card>
  );
};

export default Index;
