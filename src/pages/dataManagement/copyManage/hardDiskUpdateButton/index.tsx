import React, { useEffect, useState } from "react";
import { BaseButton, BaseModal } from "@/uiComponents";
import HardDisks from "./hardDisks";
import { message, Table } from "antd";
import request, { apiMap } from "@/server";

interface IProps {
  ids: string[];
  refreshList?: () => void;
  resetKeys?: () => void;
}

const columns = [
  {
    title: "硬盘编号",
    dataIndex: "code",
    key: "code",
  },
  {
    title: "派森诺硬盘编号",
    dataIndex: "psn_code",
    key: "psn_code",
  },
  {
    title: "硬盘类型",
    dataIndex: "type",
    key: "type",
  },
  {
    title: "销售区域",
    dataIndex: "sale_area",
    key: "sale_area",
  },
];

const Index: React.FC<IProps> = (props) => {
  const { ids, refreshList, resetKeys } = props;
  const [open, setOpen] = useState(false);
  const [selectedKeys, setSelectedKeys] = useState<Key[]>([]);
  const [dataSource, setDataSource] = useState<ObjType[]>([]);
  const [pagesObj, setPagesObj] = useState<PageSizeType>({
    page: 1,
    size: 100,
  });
  const handleOk = async () => {
    try {
      const { status } = await request.post(apiMap.hardDiskChange, {
        ids: ids,
        datas: {
          disk_ids: selectedKeys,
        },
      });
      if (status.value === 200) {
        refreshList?.();
        resetKeys?.();
        setOpen(false);
        message.success("更好成功");
      } else {
        message.error("更新失败");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = () => {
    if (selectedKeys.length < 1) {
      message.warning("请选择要删除的行");
      return;
    }
    setDataSource(
      dataSource.filter((item) => {
        return !selectedKeys.includes(item.id);
      })
    );
    setSelectedKeys([]);
  };

  const openModal = () => {
    if (ids.length < 1) {
      return;
    }
    setOpen(true);
  };

  const harddiskChange = (value: ObjType) => {
    const data = {
      id: value.id,
      code: value.code,
      psn_code: value.psn_code,
      type: value.type.label,
      sale_area: value.sale_area,
    };
    setDataSource([...dataSource, data]);
  };

  const selectChange = (selectedRowKeys: Key[]) => {
    setSelectedKeys(selectedRowKeys);
  };

  const getHardDiskList = async () => {
    try {
      const { data, status } = await request.get(
        apiMap.getHardDiskList + ids[0]
      );
      if (status.value === 200) {
        setDataSource(data.disk_list);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (open) {
      getHardDiskList();
    }
  }, [open]);

  return (
    <div style={{ display: "inline-block", marginRight: "10px" }}>
      <BaseButton
        onClick={openModal}
        type={"cancel"}
      >
        硬盘变更
      </BaseButton>
      <BaseModal
        open={open}
        width={800}
        title={"更换磁盘"}
        titleIcon={"icon-b_submit"}
        onCancel={() => setOpen(false)}
        onOk={handleOk}
      >
        <div style={{ marginBottom: "20px" }}>
          <HardDisks onChange={harddiskChange} />
          <BaseButton
            type={"danger"}
            onClick={handleDelete}
          >
            删除
          </BaseButton>
        </div>
        <Table
          rowKey={"id"}
          dataSource={dataSource}
          columns={columns}
          rowSelection={{
            selectedRowKeys: selectedKeys,
            onChange: selectChange as any,
          }}
          pagination={{
            total: ids.length,
            current: pagesObj.page,
            pageSize: pagesObj.size,
            onChange: (page, pageSize) => {
              setPagesObj({
                page: page,
                size: pageSize,
              });
            },
          }}
        />
      </BaseModal>
    </div>
  );
};

export default Index;
