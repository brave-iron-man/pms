import React, { useState } from "react";
import { BaseModal } from "@/uiComponents";

const Index: React.FC = () => {
  const [open, setOpen] = useState<boolean>(false);

  const openModal = (e: any) => {
    e.preventDefault();
    setOpen(true);
  };

  return (
    <div style={{ display: "inline-block" }}>
      <a
        style={{ marginRight: "10px" }}
        onClick={openModal}
      >
        查看
      </a>
      <BaseModal
        width={1200}
        open={open}
        onCancel={() => setOpen(false)}
        title={"项目详情"}
      ></BaseModal>
    </div>
  );
};

export default Index;
