import React, { useState } from "react";
import { Dropdown } from "antd";
import { BaseModal } from "@/uiComponents";
import request, { apiMap } from "@/server";
import { tabsStore, saleCreditManageStore } from "@/stores";
import { message } from "antd";
import { contractReturnStore } from "@/stores";

interface IProps {
  record: ObjType;
  refreshList: () => void;
}
const Index: React.FC<IProps> = ({ record, refreshList }) => {
  const { addTabKeys } = tabsStore;
  const { setContractCode } = contractReturnStore;
  const { setSaleCreditAmountApplyDetail } = saleCreditManageStore;
  const [open, setOpen] = useState(false);
  const openModal = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setOpen(true);
  };

  const items = [
    {
      key: "1",
      label: <a onClick={openModal}>回款/转款开题</a>,
    },
    {
      key: "2",
      label: (
        <a
          onClick={() => {
            setSaleCreditAmountApplyDetail({
              ids: [record.id],
              type: "add",
              subNode: "pending",
              node: "apply",
              tab: 1,
              workflow_node: 1400,
              credit_type: record.credit_type?.value || 0,
              list: refreshList,
            });
            setTimeout(() => {
              addTabKeys("saleCreditAmountApplyDetail");
            }, 100);
          }}
        >
          信用金额申请
        </a>
      ),
    },
  ];

  const contractItems = [
    {
      key: "1",
      label: (
        <a
          onClick={
            record.role.label === "销售"
              ? openModal
              : () => {
                  setContractCode(record.contract_code);
                  setTimeout(() => {
                    addTabKeys("contractReturn");
                  }, 100);
                }
          }
        >
          返还合同
        </a>
      ),
    },
  ];

  const content_map: ObjType = {
    合同未返还: {
      value: "RETURN_CONTRACT",
      msg: "确认客户已返还合同，系统将通知对应商务人员处理合同返还状态更新",
    },
    开题金额不足: {
      value: "PAYMENT_PROPOSAL",
      msg: "确认回款开题吗？",
    },
  };

  const handleOk = async () => {
    try {
      const data = await request.post(apiMap.proposaltodoDeal, {
        id: record.id,
        proposalTodoDeal: content_map[record.exception_type]?.value,
      });
      if (data.code === 200) {
        message.success("处理成功！");
        refreshList();
      } else {
        message.error(data.msg);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setOpen(false);
    }
  };

  return (
    <div style={{ display: "inline-block" }}>
      <Dropdown
        menu={{
          items: record.exception_type === "合同未返还" ? contractItems : items,
        }}
        arrow={{ pointAtCenter: true }}
      >
        <a>处理</a>
      </Dropdown>
      <BaseModal
        open={open}
        title={"处理操作"}
        onOk={handleOk}
        onCancel={() => setOpen(false)}
      >
        <div>{content_map[record.exception_type]?.msg}</div>
      </BaseModal>
    </div>
  );
};

export default Index;
