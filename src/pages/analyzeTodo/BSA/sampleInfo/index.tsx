import React, { useState } from "react";
import { Card, Radio, Input, Form, Row, Col } from "antd";
import { FormInstance } from "antd/lib";
import { FormListType } from "../compareGroup/config";

interface IProps {
  form: FormInstance;
  formList: FormListType;
}
const Index: React.FC<IProps> = (props) => {
  const { form, formList } = props;
  const parentSource = Form.useWatch("parent_source", form);
  const childType = Form.useWatch("child_type", form);
  const isEms = Form.useWatch("is_ems", form);

  const renderRow = () => {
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
                  rules={[{ required: true, message: "请输入表型" }]}
                >
                  <Input placeholder="请输入表型" />
                </Form.Item>
              </Col>

              <Col
                span={6}
                offset={1}
              >
                <Form.Item
                  label="基因型"
                  name={`${item.name}_gene_type`}
                  rules={[{ required: true, message: "请输入基因型" }]}
                >
                  <Input placeholder="请输入基因型" />
                </Form.Item>
              </Col>

              <Col
                span={6}
                offset={1}
              >
                <Form.Item
                  label={"是否纯合"}
                  name={`${item.name}_pure`}
                  rules={[{ required: true, message: "请选择" }]}
                >
                  <Radio.Group
                    options={[
                      { label: "是", value: 1 },
                      { label: "否", value: -1 },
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
    return resultList.map((item) => item);
  };

  return (
    <Card
      title={"样本信息"}
      style={{ marginTop: "20px" }}
    >
      <Form form={form}>
        <div
          style={{
            backgroundColor: "#fafafa",
            padding: "20px 20px 0px 20px",
            borderRadius: "4px",
            marginBottom: "10px",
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
                    { label: "其他，请说明", value: 0 },
                  ]}
                />
              </Form.Item>
            </Col>

            {parentSource === 0 && (
              <Col
                span={8}
                offset={1}
              >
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
                    { label: "其他，请说明", value: 0 },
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
                    { label: "否，请说明其他类型", value: -1 },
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
