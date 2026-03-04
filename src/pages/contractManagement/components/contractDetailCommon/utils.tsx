import React from "react";
import { SearchOutlined } from "@ant-design/icons";
import type { FilterDropdownProps } from "antd/es/table/interface";
import { Input, Space, Button, Popover } from "antd";

export const getColumnSearchProps = (
  dataIndex: string,
  searchData: any,
  setSearchData: (data: any) => void,
  searchInputRef: any,
) => ({
  filterDropdown: ({
    setSelectedKeys,
    selectedKeys,
    confirm,
    clearFilters,
  }: FilterDropdownProps) => (
    <div
      style={{ padding: 8 }}
      onKeyDown={(e) => e.stopPropagation()}
    >
      <Input
        ref={searchInputRef}
        placeholder="查询"
        value={selectedKeys[0]}
        onChange={(e) =>
          setSelectedKeys(e.target.value ? [e.target.value] : [])
        }
        onPressEnter={() => {
          confirm();
          searchData[dataIndex] = selectedKeys[0];
          setSearchData({ ...searchData });
        }}
        style={{ marginBottom: 8, display: "block" }}
      />
      <Space>
        <Button
          type="primary"
          onClick={() => {
            confirm();
            searchData[dataIndex] = selectedKeys[0];
            setSearchData({ ...searchData });
          }}
          icon={<SearchOutlined />}
          size="small"
          style={{ width: 90 }}
        >
          查询
        </Button>
        <Button
          onClick={() => {
            if (clearFilters) {
              clearFilters();
            } else {
              setSelectedKeys([]);
            }
            searchData[dataIndex] = "";
            setSearchData({ ...searchData });
          }}
          size="small"
          style={{ width: 90 }}
        >
          重置
        </Button>
      </Space>
    </div>
  ),
  filterIcon: (filtered: boolean) => (
    <SearchOutlined style={{ color: filtered ? "#1677ff" : undefined }} />
  ),

  render: (text: any) => {
    const displayText = text || "";

    const haveData =
      Object.keys(searchData).includes(dataIndex) &&
      searchData[dataIndex] !== "" &&
      searchData[dataIndex] !== undefined;

    return (
      <Popover content={displayText}>
        <div
          style={{
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            maxWidth: 200,
          }}
        >
          {haveData
            ? highlightText(displayText.toString(), [searchData[dataIndex]])
            : displayText}
        </div>
      </Popover>
    );
  },
});

// 自定义高亮函数，替代Highlighter组件
const highlightText = (
  text: string,
  searchWords: string[],
): React.ReactNode => {
  if (!text || !searchWords || searchWords.length === 0) {
    return text;
  }

  let highlightedText = text;
  // 对每个查询词进行高亮处理
  searchWords.forEach((word) => {
    if (word) {
      const regex = new RegExp(`(${word})`, "gi");
      highlightedText = highlightedText.replace(
        regex,
        '<mark style="background-color: #ffc069; padding: 0;">$1</mark>',
      );
    }
  });

  return <span dangerouslySetInnerHTML={{ __html: highlightedText }} />;
};
