import React, { Fragment } from "react";
import { message } from "antd";
import ButtonRemarkModal from "@/components/buttonRemarkModal";
import request, { apiMap } from "@/server";
import { getPermission } from "@/utils/tools";

const codesMap: ObjType = {
  apply: {
    submit: "pms_business_value_enable_apply_submit",
    delete: "pms_business_value_enable_apply_delete",
    withdraw: "pms_business_value_enable_apply_withdraw"
  },
  changeApply: {
    submit: "pms_business_value_change_apply_submit",
    delete: "pms_business_value_change_apply_delete",
    withdraw: "pms_business_value_change_apply_withdraw"
  },
  disabledApply: {
    submit: "pms_business_value_disable_apply_submit",
    delete: "pms_business_value_disable_apply_delete",
    withdraw: "pms_business_value_disable_apply_withdraw"
  }
};

const saleCodesMap: ObjType = {
  apply: {
    submit: "pms_sale_value_apply_submit",
    delete: "pms_sale_value_apply_delete",
    withdraw: "pms_sale_value_apply_withdraw"
  },
  changeApply: {
    submit: "pms_sale_value_changeApply_submit",
    delete: "pms_sale_value_changeApply_delete",
    withdraw: "pms_sale_value_changeApply_withdraw"
  }
};

const apis: Record<string, string> = {
  submit: apiMap.addValueApplySubmit,
  delete: apiMap.addValueApplyDelete,
  retract: apiMap.addValueApplyRetract
};
type Props = {
  page: string;
  activeKey: string;
  selectedRowKeys: React.Key[];
  list: () => void;
  module?: string;
};

const Index = ({ page, activeKey, selectedRowKeys, list, module }: Props) => {
  // 提交、删除、撤回
  const onChange = (page: string) => {
    return async (remark?: string) => {
      const { status, msg } = await request.post(apis[page], {
        remark,
        ids: selectedRowKeys
      });
      if (status.value === 200) {
        list();
      } else {
        message.error(msg);
      }
    };
  };

  return activeKey === "-1" ? (
    <Fragment>
      <ButtonRemarkModal
        text="提交"
        type="cancel"
        icon="icon-tijaio"
        title="确定要把单据提交到下一个页面"
        titleIcon="icon-c_tijaio"
        selectedRowKeys={selectedRowKeys}
        list={onChange("submit")}
        code={
          module === "sale"
            ? getPermission(saleCodesMap[page].submit)
            : getPermission(codesMap[page].submit)
        }
      />
      {getPermission(codesMap[page].delete) && (
        <ButtonRemarkModal
          text="删除"
          type="danger"
          icon="icon-del2"
          title="确定要删除此单据"
          titleIcon="icon-c_del"
          selectedRowKeys={selectedRowKeys}
          list={onChange("delete")}
          code={
            module === "sale"
              ? getPermission(saleCodesMap[page].delete)
              : getPermission(codesMap[page].delete)
          }
        />
      )}
    </Fragment>
  ) : (
    <ButtonRemarkModal
      text="撤回"
      type="cancel"
      icon="icon-back1"
      title="确定要把已提交的单据撤回"
      titleIcon="icon-c_back"
      selectedRowKeys={selectedRowKeys}
      list={onChange("retract")}
      code={
        module === "sale"
          ? getPermission(saleCodesMap[page].withdraw)
          : getPermission(codesMap[page].withdraw)
      }
    />
  );
};
export default Index;
