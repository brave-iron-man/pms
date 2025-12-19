import React, { useCallback, useEffect, useState } from "react";
import { Card, Select, Form, Row, Col, message } from "antd";
import { BaseButton } from "@/uiComponents";
import { convertFlatToFormList } from "@/utils/tools";
import {
  IProps,
  FormItem,
  FormListType,
  mutOptions,
  qtlOptions,
  initQtlData,
  initMutData,
} from "./config";

const Index: React.FC<IProps> = (props) => {
  const { groupOptions, form, compareFields, formList, setFormList } = props;
  const [type, setType] = useState<string>("");

  const itemType = Form.useWatch("item_type", form);

  const addForm = () => {
    if (!type) {
      message.warning("请选择类型");
      return;
    }

    const NAME_MAP: ObjType = {
      father: "亲本",
      son: "子代",
      wildFather: "野生型亲本",
      wildSon: "野生型子代",
      mutationFather: "突变型亲本",
      mutationSon: "突变型子代",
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

  const deleteFormList = (field: string) => {
    if (
      formList.wildFather?.length > 0 ||
      formList.mutationFather?.length > 0 ||
      formList.wildSon?.length > 0 ||
      formList.mutationSon?.length > 0 ||
      formList.father?.length > 0 ||
      formList.son?.length > 0
    ) {
      formList[field].pop();
      setFormList({
        ...formList,
        [field]: formList[field],
      });
    } else {
      message.error("请至少保留一条数据");
    }
  };

  // useEffect(() => {
  //   if (Object.keys(compareFields).length > 0) {
  //     setFormList(convertFlatToFormList(compareFields));
  //   }
  // }, [compareFields]);

  const renderFormRow = () => {
    const resultList = [];
    for (const k in formList) {
      if (formList.hasOwnProperty(k)) {
        const RowData = (
          <Row key={k}>
            {formList[k].map((item: FormItem, index: number) => (
              <Col
                span={6}
                key={`${item.name}-${index}`}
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
                    placeholder={"请选择"}
                    options={groupOptions}
                  />
                </Form.Item>
              </Col>
            ))}
            {formList[k].length > 0 && (
              <Col
                span={1}
                offset={0.5}
              >
                <BaseButton
                  type={"danger"}
                  style={{ marginLeft: "10px" }}
                  onClick={() => deleteFormList(k)}
                >
                  删除
                </BaseButton>
              </Col>
            )}
          </Row>
        );
        resultList.push(RowData);
      }
    }
    return resultList.map((item) => item);
  };

  useEffect(() => {
    setFormList(itemType === "MutMap" ? initMutData : initQtlData);
  }, [itemType]);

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
          options={itemType === "QTL-Seq" ? qtlOptions : mutOptions}
        />
        <BaseButton
          type={"cancel"}
          onClick={addForm}
        >
          添加
        </BaseButton>
      </div>

      <Form form={form}>{renderFormRow()}</Form>
    </Card>
  );
};

export default Index;
