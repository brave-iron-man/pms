import React, { Fragment } from "react";
import { message } from "antd";
import ButtonRemarkModal from "@/components/buttonRemarkModal";
import request, { apiMap } from "@/server";
import { getPermission } from "@/utils/tools";

const codesMap: ObjType = {
  review: {
    submit: "pms_business_value_enable_audit_approve",
    back: "pms_business_value_enable_audit_reject"
  },
  changeReview: {
    submit: "pms_business_value_change_audit_approve",
    back: "pms_business_value_change_audit_reject"
  },
  disabledReview: {
    submit: "pms_business_value_disable_audit_approve",
    back: "pms_business_value_disable_audit_reject"
  }
};

const saleCodesMap: ObjType = {
  review: {
    submit: "pms_sale_value_audit_pass",
    back: "pms_sale_value_audit_return"
  },
  changeReview: {
    submit: "pms_sale_value_changeAudit_pass",
    back: "pms_sale_value_changeAudit_return"
  }
};

const apis: Record<string, string> = {
  check: apiMap.addValueCheck,
  back: apiMap.addValueCheckBack
};

type Props = {
  page: string;
  activeKey: string;
  selectedRowKeys: React.Key[];
  list: () => void;
  removeChange?: () => void;
  module?: string;
};
const Index = ({
  page,
  activeKey,
  selectedRowKeys,
  list,
  removeChange,
  module
}: Props) => {
  // 审核
  const onChange = (page: string) => {
    return async (remark?: string) => {
      const { status, msg } = await request.post(apis[page], {
        remark,
        ids: selectedRowKeys
      });
      if (status.value === 200) {
        list();
        removeChange?.();
      } else {
        message.error(msg);
      }
    };
  };

  return (
    activeKey === "-1" && (
      <Fragment>
        <ButtonRemarkModal
          text="审核通过"
          type="cancel"
          icon="icon-zengzhishenhe"
          title="确定要把单据通过审核"
          titleIcon="icon-c_zengzhishenhe"
          selectedRowKeys={selectedRowKeys}
          list={onChange("check")}
          code={
            module === "sale"
              ? getPermission(saleCodesMap[page].submit)
              : getPermission(codesMap[page].submit)
          }
        />
        <ButtonRemarkModal
          text="退回"
          type="danger"
          icon="icon-back1-copy"
          title="确定要把订单退回到上一个页面"
          titleIcon="icon-c_back-copy"
          selectedRowKeys={selectedRowKeys}
          list={onChange("back")}
          code={
            module === "sale"
              ? getPermission(saleCodesMap[page].back)
              : getPermission(codesMap[page].back)
          }
        />
      </Fragment>
    )
  );
};
export default Index;
