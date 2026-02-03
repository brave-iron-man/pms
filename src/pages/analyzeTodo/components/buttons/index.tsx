import React from "react";
import { BaseButton } from "@/uiComponents";
import request, { apiMap } from "@/server";
import { FormInstance, message } from "antd";
import { observer } from "mobx-react-lite";
import { analyzeManageStore, tabsStore } from "@/stores";
import { GroupTableType } from "@/stores/analyzeManageStore";

interface IProps {
  name: GroupTableType;
  remarkForm: FormInstance;
  saveMethod: (fn: () => Promise<void>) => void;
}

const Index: React.FC<IProps> = (props) => {
  const { groupTableDetail } = analyzeManageStore;
  const { removeTabKeys } = tabsStore;
  const { remarkForm, name, saveMethod } = props;
  const handleMethod = async (type: number) => {
    try {
      const MSG_MAP: ObjType = {
        1: "审核通过",
        2: "退回",
        3: "反审核",
      };
      const { remark } = await remarkForm.validateFields();
      const { status, msg } = await request.post(apiMap.groupOrderCheck, {
        ids: [groupTableDetail[name].id],
        type: type, // 1:审核通过 2:退回 3:反审核
        remark: remark || "",
      });
      if (status.value === 200) {
        message.success(MSG_MAP[type] + "成功");
        removeTabKeys(name);
        if (groupTableDetail[name]?.refreshList) {
          groupTableDetail[name].refreshList({
            filterParams: { storage_code: "", proposal_code: "" },
            sortParams: [
              {
                column: "update_time",
                asc: false,
              },
            ],
          });
        }
      } else {
        message.error(msg);
      }
    } catch (error: any) {
      error.message && message.error(error.message);
    }
  };

  const reviewMethod = (num: number) => {
    if (num === 1) {
      saveMethod(() => handleMethod(num));
      return;
    }
    handleMethod(num);
  };

  return (
    <div>
      {groupTableDetail[name].tab === 1 && (
        <BaseButton
          type={"primary"}
          onClick={() => reviewMethod(1)}
          style={{ marginRight: "10px" }}
        >
          审核通过
        </BaseButton>
      )}
      {groupTableDetail[name].tab === 1 && (
        <BaseButton
          type={"cancel"}
          onClick={() => reviewMethod(2)}
        >
          退回
        </BaseButton>
      )}
      {groupTableDetail[name].tab === 2 && (
        <BaseButton
          type={"primary"}
          onClick={() => reviewMethod(3)}
        >
          反审核
        </BaseButton>
      )}
    </div>
  );
};

export default observer(Index);
