import React, { useEffect, useState } from "react";
import { Table } from "antd";
import { BaseButton } from "@/uiComponents";
import request, { apiMap } from "@/server";

interface IProps {
  contractInfo: ObjType;
  code: string;
  setContractId: (code: string) => void;
}

const Index: React.FC<IProps> = (props) => {
  const { contractInfo, code, setContractId } = props;

  const [dataSource, setDataSource] = useState<ObjType[]>([]);
  const [pagesObj, setPagesObj] = useState<PageSizeType>({
    page: 1,
    size: 10,
  });

  const columns = [
    {
      title: "序号",
      width: 50,
      render: (_: number, record: any, index: number) =>
        pagesObj?.size! * (pagesObj?.page! - 1) + index + 1,
    },
    {
      title: "合同编号",
      dataIndex: "contract_code",
      width: 120,
    },
    {
      title: "合同生效日期",
      dataIndex: "effective_date",
    },
    {
      title: "客户单位",
      dataIndex: "part_a_company",
    },
    {
      title: "课题组",
      dataIndex: "group_name",
    },
    {
      title: "课题组负责人",
      dataIndex: "group_director",
    },
    {
      title: "客户姓名",
      dataIndex: "contact_name",
    },
    {
      title: "合同返还日期",
      dataIndex: "return_date",
    },
    {
      title: "合同金额",
      dataIndex: "total_amount",
    },
    {
      title: "已开票金额",
      dataIndex: "invoiced_amount",
    },
    {
      title: "已收款金额",
      dataIndex: "collected_amount",
    },
    {
      title: "转出金额",
      dataIndex: "transfer_out_amount",
    },
    {
      title: "转入金额",
      dataIndex: "transfer_in_amount",
    },
    {
      title: "总收款金额",
      dataIndex: "total_collected_amount",
    },
    {
      title: "已开题金额",
      dataIndex: "proposed_amount",
    },
    {
      title: "已结题金额",
      dataIndex: "completed_amount",
    },
    {
      title: "未核销分析结果释放信用金额",
      dataIndex: "analysis_credit_amount",
    },
    {
      title: "增值总金额",
      dataIndex: "increment_amount",
    },
    {
      title: "已用增值金额",
      dataIndex: "incremented_amount",
    },
    {
      title: "垫款金额",
      dataIndex: "make_advances_amount",
    },
  ];

  const tableChange = (page: number, size: number) => {
    setPagesObj({ page, size });
  };

  const getTableList = async () => {
    try {
      const { status, data } = await request.post(
        apiMap.getContractInfoListByProposalCode,
        {
          page: pagesObj.page,
          page_size: pagesObj.size,
          data_params: {
            o_proposaltask: {
              task_code: {
                value: code,
                is_null: -1,
                is_precision: 1,
              },
            },
          },
        }
      );
      if (status.value === 200) {
        const dataArr = data.result.map((item: ObjType) => {
          return {
            id: item.o_proposaltask.id,
            contract_code: item.m_contract.contract_code,
            effective_date: item.m_contract.effective_date,
            group_name: item.m_group.name_cn,
            group_director: item.m_group.group_director,
            contact_name: item.m_contact.name_cn,
            return_date: item.m_contract.return_date,
            total_amount: item.m_contract.total_amount,
            invoiced_amount: item.m_contract.invoiced_amount,
            collected_amount: item.m_contract.collected_amount,
            transfer_out_amount: item.m_contract.transfer_out_amount,
            transfer_in_amount: item.m_contract.transfer_in_amount,
            total_collected_amount: item.m_contract.total_collected_amount,
            proposed_amount: item.m_contract.proposed_amount,
            completed_amount: item.m_contract.completed_amount,
            analysis_credit_amount: item.m_contract.analysis_credit_amount,
            increment_amount: item.m_contract.increment_amount,
            incremented_amount: item.m_contract.incremented_amount,
            make_advances_amount: item.m_contract.make_advances_amount,
            part_a_company: item.m_customer.name_cn,
          };
        });
        setDataSource(dataArr);
        setContractId(data.result[0].o_proposaltask.id);
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (Object.keys(contractInfo).length > 0) {
      setDataSource([contractInfo]);
    } else if (code) {
      getTableList();
    } else {
      setDataSource([]);
    }
  }, [contractInfo, code]);

  return (
    <div style={{ padding: "16px" }}>
      <Table
        bordered
        dataSource={dataSource}
        scroll={{ x: 600 }}
        rowKey={"id"}
        columns={columns}
        pagination={{
          total: dataSource.length,
          showTotal: (total) => `共 ${total} 条`,
          showSizeChanger: true,
          showQuickJumper: true,
          pageSizeOptions: ["10", "20", "50", "100"],
          current: pagesObj.page,
          pageSize: pagesObj.size,
          onChange: tableChange,
        }}
      />
    </div>
  );
};

export default Index;
