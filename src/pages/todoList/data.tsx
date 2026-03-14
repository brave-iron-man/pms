import { Popover, Tag, message } from "antd";
import { CheckCircleOutlined, ClockCircleOutlined } from "@ant-design/icons";
import ViewModal from "./viewModal";
import HandleModal from "./handleModal";
import request, { apiMap } from "@/server";
import { getColumnSearchProps } from "@/utils/table";
export const columns: any = (
  params: ObjType,
  getTableList: (params: ObjType) => void,
) => {
  return [
    {
      title: "开题单号",
      dataIndex: "task_code",
      width: 160,
      fixed: "left",
      render: (data: string) => {
        return (
          <Popover content={data}>
            <div
              style={{
                width: "100%",
                textOverflow: "ellipsis",
                overflow: "hidden",
              }}
            >
              {data}
            </div>
          </Popover>
        );
      },
    },
    {
      title: "合同编号",
      dataIndex: "contract_num",
      width: 150,
    },
    {
      title: "流程名称",
      dataIndex: "flow_name",
      width: 150,
      render: (data: string) => {
        return (
          <Popover content={data}>
            <div
              style={{
                width: "100%",
                textOverflow: "ellipsis",
                overflow: "hidden",
              }}
            >
              {data}
            </div>
          </Popover>
        );
      },
    },
    {
      title: "主题",
      dataIndex: "exception_type",
      width: 150,
    },
    {
      title: "开题差额",
      dataIndex: "outstanding_fee",
      width: 150,
    },
    {
      title: "开题状态",
      dataIndex: "proposal_status",
      width: 120,
      render: (data: ObjType) => data?.label,
    },
    {
      title: "处理意见",
      dataIndex: "deal_opinion",
      width: 120,
      render: (data: string) => {
        return (
          <Popover content={data}>
            <div
              style={{
                width: "100%",
                textOverflow: "ellipsis",
                overflow: "hidden",
              }}
            >
              {data}
            </div>
          </Popover>
        );
      },
    },
    {
      title: "接收时间",
      dataIndex: "insert_time",
      width: 160,
      render: (data: string) => {
        return (
          <Popover content={data}>
            <div
              style={{
                width: "100%",
                textOverflow: "ellipsis",
                overflow: "hidden",
              }}
            >
              {data}
            </div>
          </Popover>
        );
      },
    },
    {
      title: "待办状态",
      dataIndex: "is_deal",
      width: 120,
      render: (data: ObjType, record: ObjType) => {
        const handleData = async (num: number) => {
          try {
            const data = await request.post(apiMap.proposaltodoDeal, {
              id: record.id,
            });
            if (data.code === 200) {
              message.success("处理成功！");
              getTableList(params);
            } else {
              message.error(data.msg);
            }
          } catch (err) {
            console.log(err);
          }
        };

        return (
          data?.label && (
            <Tag
              style={{ borderRadius: 10, cursor: "pointer" }}
              onClick={() => handleData(data.value)}
              color={data.value === 1 ? "success" : "processing"}
              icon={
                data.value === 1 ? (
                  <CheckCircleOutlined />
                ) : (
                  <ClockCircleOutlined />
                )
              }
            >
              {data?.label}
            </Tag>
          )
        );
      },
    },
    {
      title: "操作",
      width: 120,
      fixed: "right",
      render: (record: ObjType) => {
        return (
          <>
            <ViewModal id={record.id} />
            <HandleModal
              record={record}
              refreshList={() => getTableList(params)}
            />
          </>
        );
      },
    },
  ];
};
