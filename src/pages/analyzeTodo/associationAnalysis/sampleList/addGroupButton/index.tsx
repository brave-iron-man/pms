import React, { useMemo, useState } from "react";
import { Col, Form, FormInstance, Input, Row } from "antd";
import { BaseButton, BaseModal } from "@/uiComponents";
import style from "./index.module.scss";

interface IProps {
  sonForm: FormInstance;
  num: number;
  setNum: (num: number) => void;
}
const Index: React.FC<IProps> = (props) => {
  const { sonForm, num, setNum } = props;

  const renderForm = useMemo(() => {
    return new Array(num).fill(0).map((item, index) => (
      <React.Fragment key={index}>
        <Col span={18}>
          <Form.Item
            label={`Phenotype${index + 1}`}
            name={`phenotype${index + 1}`}
            rules={[{ required: true, message: "不能为空" }]}
          >
            <Input />
          </Form.Item>
        </Col>
        {index === num - 1 && (
          <Col
            span={4}
            offset={1}
          >
            <BaseButton
              type={"danger"}
              onClick={() => setNum(num - 1)}
              className={style.deleteBtn}
            >
              删除
            </BaseButton>
          </Col>
        )}
      </React.Fragment>
    ));
  }, [num]);

  return (
    <div className={style.wraper}>
      <div className={style.tips}>
        <p>1.最多可添加10组表型数据，已达上限时将禁止添加；</p>
        <p>2.删除操作仅支持从最新添加的表型，删除后表格列数将自动同步减少。</p>
      </div>
      <BaseButton
        type={"cancel"}
        icon={"icon-add"}
        onClick={() => setNum(num + 1)}
        className={style.addBtn}
      >
        增加表型
      </BaseButton>
      <Form form={sonForm}>{<Row>{renderForm}</Row>}</Form>
      <div className={style.tips}>
        <p>1.若存在样本相应表型数据缺失，请用NA表示！</p>
        <p>
          2.表型不可以使用汉字，请您先填写表型说明：例如颜色，红色为0，绿色为1；株高，填写高度即可，备注单位（cm）。
        </p>
      </div>
    </div>
  );
};

export default Index;
