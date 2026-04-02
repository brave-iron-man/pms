import React, { useState } from "react";
import { Card, Radio, Input, Form, Row, Col, message } from "antd";
import { FormInstance } from "antd/lib";
import { FormListType } from "../compareGroup/config";
import type { RuleObject } from "antd/es/form";

interface IProps {
  form: FormInstance;
  formList: FormListType;
}
const Index: React.FC<IProps> = props => {
  const { form, formList } = props;
  const parentSource = Form.useWatch("parent_source", form);
  const childType = Form.useWatch("child_type", form);
  const isEms = Form.useWatch("is_ems", form);

  const renderRow = () => {
    // 收集所有的表型字段 name
    const allTableTypeFields: string[] = [];
    for (const k in formList) {
      if (formList.hasOwnProperty(k)) {
        formList[k].forEach(item => {
          allTableTypeFields.push(`${item.name}_table_type`);
        });
      }
    }

    const resultList = [];
    for (const k in formList) {
      if (formList.hasOwnProperty(k)) {
        const rowData = formList[k].map((item, index) => {
          return (
            <Row key={index}>
              <Col span={8}>
                <Form.Item
                  label={`${item.label}     表型`}
                  name={`${item.name}_table_type`}
                  dependencies={allTableTypeFields.filter(
                    name => name !== `${item.name}_table_type`
                  )}
                  rules={[
                    { required: true, message: "请输入表型" },
                    {
                      validator: (_, value) =>
                        checkRules(value, `${item.name}_table_type`)
                    } // 绑定自定义校验
                  ]}
                >
                  <Input placeholder="请输入表型" />
                </Form.Item>
              </Col>

              <Col span={6} offset={1}>
                <Form.Item
                  label="基因型"
                  name={`${item.name}_gene_type`}
                  rules={[{ required: true, message: "请输入基因型" }]}
                >
                  <Input placeholder="请输入基因型" />
                </Form.Item>
              </Col>

              <Col span={6} offset={1}>
                <Form.Item
                  label={"是否纯合"}
                  name={`${item.name}_pure`}
                  rules={[{ required: true, message: "请选择" }]}
                >
                  <Radio.Group
                    options={[
                      { label: "是", value: 1 },
                      { label: "否", value: -1 }
                    ]}
                  />
                </Form.Item>
              </Col>
            </Row>
          );
        });
        resultList.push(rowData);
      }
    }
    return resultList.map(item => item);
  };

  // 检查是否为空
  const isEmpty = (value: any): boolean => {
    if (value === null || value === undefined) return true;
    if (typeof value === "string") return value.trim() === "";
    if (Array.isArray(value)) return value.length === 0;
    return false;
  };

  const checkRules = (value: any, currentField: string) => {
    if (!value) {
      return Promise.resolve();
    }

    // 获取当前正在校验的字段名
    const isWildField = currentField.includes("wild");
    const isMutationField = currentField.includes("mutation");

    const wildSet = new Set();
    const mutationSet = new Set();
    const set = new Set();
    const values = form.getFieldsValue();

    // 只收集表型 table_type 的字段
    for (const key in values) {
      if (key.includes("table_type") && !isEmpty(values[key])) {
        if (key.includes("wild")) {
          wildSet.add(values[key]);
          set.add(values[key]);
        }
        if (key.includes("mutation")) {
          mutationSet.add(values[key]);
          set.add(values[key]);
        }
      }
    }

    // 如果当前是野生型字段，且野生型表型不一致
    if (isWildField && wildSet.size > 1) {
      return Promise.reject(new Error("野生型的亲本与子代的表型必须相同"));
    }

    // 如果当前是突变型字段，且突变型表型不一致
    if (isMutationField && mutationSet.size > 1) {
      return Promise.reject(new Error("突变型的亲本与子代的表型必须相同"));
    }

    // 突变和野生型表型不能完全相同
    if (wildSet.size === 1 && mutationSet.size === 1 && set.size === 1) {
      return Promise.reject(new Error("突变型与野生型的表型必须不同"));
    }

    return Promise.resolve();
  };

  return (
    <Card title={"样本信息"} style={{ marginTop: "20px" }}>
      <Form form={form}>
        <div
          style={{
            backgroundColor: "#fafafa",
            padding: "20px 20px 0px 20px",
            borderRadius: "4px",
            marginBottom: "10px"
          }}
        >
          <Row>
            <Col span={8}>
              <Form.Item
                label="亲本来源"
                name={"parent_source"}
                rules={[{ required: true, message: "请选择子代类型" }]}
              >
                <Radio.Group
                  options={[
                    { label: "株系", value: "株系" },
                    { label: "品种", value: "品种" },
                    { label: "其他，请说明", value: 0 }
                  ]}
                />
              </Form.Item>
            </Col>

            {parentSource === 0 && (
              <Col span={8} offset={1}>
                <Form.Item
                  label="其他亲本来源"
                  name="other_parent_source"
                  rules={[{ required: true, message: "请输入子代类型" }]}
                >
                  <Input placeholder="请输入子代类型" />
                </Form.Item>
              </Col>
            )}

            <Col span={8}>
              <Form.Item
                label="子代类型"
                name={"child_type"}
                rules={[{ required: true, message: "请选择子代类型" }]}
              >
                <Radio.Group
                  options={[
                    { label: "F2", value: "F2" },
                    { label: "RIL", value: "RIL" },
                    { label: "其他，请说明", value: 0 }
                  ]}
                />
              </Form.Item>
            </Col>

            {childType === 0 && (
              <Col span={8}>
                <Form.Item
                  label="其他子代类型"
                  name="other_child_type"
                  rules={[{ required: true, message: "请输入子代类型" }]}
                >
                  <Input placeholder="长度为40个字符" />
                </Form.Item>
              </Col>
            )}
          </Row>

          <Row>
            <Col span={8}>
              <Form.Item
                label="是否为EMS诱变"
                name={"is_ems"}
                rules={[{ required: true, message: "请选择子代类型" }]}
              >
                <Radio.Group
                  options={[
                    { label: "是", value: 1 },
                    { label: "否，请说明其他类型", value: -1 }
                  ]}
                />
              </Form.Item>
            </Col>

            {isEms === -1 && (
              <Col span={8}>
                <Form.Item
                  label="其他突变类型"
                  name="other_mutation_type"
                  rules={[{ required: true, message: "请输入其他突变类型" }]}
                >
                  <Input placeholder="请输入其他突变类型" />
                </Form.Item>
              </Col>
            )}
          </Row>

          <Row>
            <Col span={8}>
              <Form.Item
                label="F2中形状分离比"
                name={"f2"}
                rules={[{ required: true, message: "请选择子代类型" }]}
              >
                <Input placeholder="请输入F2中形状分离比" />
              </Form.Item>
            </Col>
          </Row>
        </div>
        {renderRow()}
      </Form>
    </Card>
  );
};

export default Index;
