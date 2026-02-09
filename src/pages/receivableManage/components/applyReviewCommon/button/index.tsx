import React, { Fragment } from "react";
import { message } from "antd";
import { BaseButton } from "@/uiComponents";
import ButtonRemarkModal from "@/components/buttonRemarkModal";
import request, { apiMap } from "@/server";
import { tabsStore } from "@/stores";
import { getPermission } from "@/utils/tools";

interface Apply {
  pageData: ObjType;
  activeKey: string;
  selectedRowKeys: React.Key[];
  list: () => void;
  module: string;
}

const apis: Record<string, string> = {
  submit: apiMap.badDebtApplyListSubmit,
  delete: apiMap.badDebtApplyListDelete,
  withdraw: apiMap.badDebtApplyListWithdraw
};
const ApplyButton = ({
  pageData,
  activeKey,
  selectedRowKeys,
  list,
  module
}: Apply) => {
  const { addTabKeys } = tabsStore;

  // 提交、删除、撤回
  const onChange = (type: string) => {
    return async (remark?: string) => {
      const { status, msg } = await request.post(apis[type], {
        ids: selectedRowKeys,
        datas: {
          remark
        }
      });
      if (status.value === 200) {
        list();
      } else {
        message.error(msg);
      }
    };
  };
  return activeKey === "0" ? (
    <Fragment>
      {getPermission(
        module === "business"
          ? "pms_business_receivable_bad_debt_apply_create"
          : "pms_sale_receivable_apply_apply"
      ) && (
        <BaseButton
          type="primary"
          icon="icon-bad_debt_apply"
          iconType="font"
          style={{ marginRight: 16 }}
          onClick={() => {
            pageData.setData({
              list,
              type: "create",
              activeKey
            });
            addTabKeys(pageData.detail);
          }}
        >
          新建申请
        </BaseButton>
      )}
      {getPermission(
        module === "business"
          ? "pms_business_receivable_bad_debt_apply_submit"
          : "pms_sale_receivable_apply_submit"
      ) && (
        <ButtonRemarkModal
          text="提交"
          type="cancel"
          icon="icon-bad_debt_submit"
          title="确定要把单据提交到下一个页面"
          titleIcon="icon-bad_debt_submit"
          selectedRowKeys={selectedRowKeys}
          list={onChange("submit")}
        />
      )}
      {getPermission(
        module === "business"
          ? "pms_business_receivable_bad_debt_apply_delete"
          : "pms_sale_receivable_apply_delete"
      ) && (
        <ButtonRemarkModal
          text="删除"
          type="danger"
          icon="icon-bad_debt_del"
          title="确定要删除此单据"
          titleIcon="icon-bad_debt_del"
          selectedRowKeys={selectedRowKeys}
          list={onChange("delete")}
        />
      )}
    </Fragment>
  ) : (
    getPermission(
      module === "business"
        ? "pms_business_receivable_bad_debt_apply_withdraw"
        : "pms_sale_receivable_apply_withdraw"
    ) && (
      <ButtonRemarkModal
        text="撤回"
        type="cancel"
        icon="icon-bad_debt_back"
        title="确定要把已提交的单据撤回"
        titleIcon="icon-bad_debt_back"
        selectedRowKeys={selectedRowKeys}
        list={onChange("withdraw")}
      />
    )
  );
};

interface Review {
  activeKey: string;
  selectedRowKeys: React.Key[];
  list: () => void;
  module: string;
}
const ReviewButton = ({ activeKey, selectedRowKeys, list, module }: Review) => {
  // 退回
  const badDebtAuditList = async (remark?: string) => {
    const { status, msg } = await request.post(apiMap.badDebtAuditList, {
      ids: selectedRowKeys,
      datas: {
        remark,
        tab_status: -1 // 0，通过；-1，驳回
      }
    });
    if (status.value === 200) {
      list();
    } else {
      message.error(msg);
    }
  };
  return (
    activeKey === "0" &&
    getPermission(
      module === "business"
        ? "pms_business_receivable_bad_debt_audit_reject"
        : "pms_sale_receivable_audit_return"
    ) && (
      <ButtonRemarkModal
        text="退回"
        type="danger"
        icon="icon-back1-copy"
        title="确定要把订单退回到上一个页面"
        titleIcon="icon-c_back-copy"
        selectedRowKeys={selectedRowKeys}
        list={badDebtAuditList}
      />
    )
  );
};

interface Props {
  type: string;
  pageData: ObjType;
  activeKey: string;
  selectedRowKeys: React.Key[];
  list: () => void;
  module?: string;
}
const Index = ({
  type,
  pageData,
  activeKey,
  selectedRowKeys,
  list,
  module = "business"
}: Props) => {
  return type === "review" ? (
    <ReviewButton
      activeKey={activeKey}
      selectedRowKeys={selectedRowKeys}
      list={list}
      module={module}
    />
  ) : (
    <ApplyButton
      pageData={pageData}
      activeKey={activeKey}
      selectedRowKeys={selectedRowKeys}
      list={list}
      module={module}
    />
  );
};

export default Index;
