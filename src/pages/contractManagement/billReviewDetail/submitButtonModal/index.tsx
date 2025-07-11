import React, { useState } from "react";
import { Input, message } from "antd";
import { BaseModal, BaseButton } from "@/uiComponents";
import { FormInstance } from "antd/lib";
import request, { apiMap } from "@/server";
import { contractManageStore } from "@/stores";
import dayjs from "dayjs";
import { toJS } from "mobx";

interface IProps {
  type: "back" | "pass";
}

const Index: React.FC<IProps> = (props) => {
  const { billReviewDetail } = contractManageStore;
  const { type } = props;
  const [open, setOpen] = useState<boolean>(false);
  const [inputValue, setInputValue] = useState<string>("");

  const confirmPass = async () => {
    try {
      const { status, msg } = await request.post(apiMap.approval, {
        ids: toJS(billReviewDetail.ids),
      });
      if (status.value === 200) {
        message.success("审核成功");
        setOpen(false);
      } else {
        message.error("审核失败:" + msg);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const confirmBack = async () => {
    try {
      const { status } = await request.post(apiMap.retract, {
        ids: toJS(billReviewDetail.ids),
        datas: {
          node: "approval",
          remark: inputValue,
        },
      });
      if (status.value === 200) {
        message.success("退回成功");
        setOpen(false);
      } else {
        message.error("退回失败");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <BaseButton
        type={type === "pass" ? "cancel" : "danger"}
        iconType="symbol"
        icon={
          type === "pass" ? "icon-statement_review" : "icon-statement_recall"
        }
        style={{ marginRight: "10px" }}
        onClick={() => setOpen(true)}
      >
        {type === "pass" ? "审核通过" : "退回"}
      </BaseButton>
      <BaseModal
        title={type === "pass" ? "审核操作" : "退回操作"}
        titleIcon={
          type === "pass"
            ? "icon-blue_statement_review"
            : "icon-red_statement_recall"
        }
        open={open}
        onOk={type === "pass" ? confirmPass : confirmBack}
        onCancel={() => setOpen(false)}
      >
        <span>{type === "pass" ? "确定要审核通过吗？" : "确定退回吗？"}</span>
        <Input
          value={inputValue}
          placeholder={"请输入备注信息"}
          style={{ marginTop: "10px" }}
          onChange={(e) => setInputValue(e.target.value)}
        />
      </BaseModal>
    </>
  );
};

export default Index;
