import React, { Fragment, useState } from "react";
import { message } from "antd";
import { BaseButton } from "@/uiComponents";
import ButtonRemarkModal from "@/components/buttonRemarkModal";
import ChangeProjectButton from "../chaingProjectButton";
import request, { apiMap } from "@/server";
import { tabsStore, sampleManageStore } from "@/stores";
import { getPermission } from "@/utils/tools";

const marginStyle = { marginRight: 16 };

interface Props {
  selectedRows: ObjType[];
  selectedRowKeys: React.Key[];
  list: () => void;
}
const Index = ({ selectedRows, selectedRowKeys, list }: Props) => {
  const { addTabKeys } = tabsStore;
  const { setSampleSettlement } = sampleManageStore;
  // 取消结算
  const sampleSettlementCancel = async () => {
    const { status, msg } = await request.post(apiMap.sampleSettlementCancel, {
      ids: selectedRowKeys,
    });
    if (status.value === 200) {
      list();
    } else {
      message.error(msg);
    }
  };

  const validatorChange = () => {
    if (!selectedRows.length) {
      message.warning("请至少选择一条数据！");
      return;
    } else if (selectedRows.length > 1) {
      const project_code = selectedRows[0].project_code;
      const arr = selectedRows.slice(1);
      if (arr.some((item) => item.project_code !== project_code)) {
        message.warning("所选订单的子项目不一致，请重新选择！");
        return;
      }
    }
    setSampleSettlement({
      list,
      orderId: selectedRowKeys,
      // project_code: selectedRows[0].project_code,
    });
    addTabKeys("sampleOperateSettlementDetail");
  };

  return (
    <Fragment>
      {getPermission("pms_operation_sample_settle_submit") && (
        <BaseButton
          type="cancel"
          icon="icon-present"
          style={marginStyle}
          onClick={validatorChange}
        >
          提交
        </BaseButton>
      )}

      {getPermission("pms_operation_sample_settle_modLinkProj") && (
        <ChangeProjectButton
          ids={selectedRowKeys}
          list={list}
        />
      )}

      {getPermission("pms_operation_sample_settle_cancel") && (
        <ButtonRemarkModal
          type="danger"
          icon="icon-cancel_settlement"
          text="取消结算"
          title="取消结算"
          content="确定要取消订单吗？"
          isRemark={false}
          list={sampleSettlementCancel}
        />
      )}
    </Fragment>
  );
};
export default Index;
