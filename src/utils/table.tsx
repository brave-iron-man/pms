import { Button, Input, Space } from "antd";
import { useRef } from "react";
import { SearchOutlined } from "@ant-design/icons";
import { FilterDropdownProps } from "antd/es/table/interface";

export const getColumnSearchProps = (dataIndex: string, label: string, setParams: (params: ObjType) => void) => {
    const searchInput = useRef<any>(null);
    return {
        filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }: FilterDropdownProps) => (
            <div style={{ padding: 8 }} onKeyDown={(e) => e.stopPropagation()}>
                <Input
                    ref={searchInput}
                    placeholder={`搜索${label}`}
                    value={selectedKeys[0]}
                    onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
                    onPressEnter={() => {
                        confirm();
                        setParams((preParams: any) => ({
                            ...preParams,
                            filterParams: { ...preParams.filterParams, [dataIndex]: selectedKeys[0] },
                        }));
                    }}
                    style={{ marginBottom: 8, display: "block" }}
                />
                <Space>
                    <Button
                        type="primary"
                        onClick={() => {
                            confirm();
                            setParams((preParams: any) => {
                                return {
                                    sortParams: preParams.sortParams,
                                    filterParams: { ...preParams.filterParams, [dataIndex]: selectedKeys[0] },
                                };
                            });
                        }}
                        icon={<SearchOutlined />}
                        size="small"
                        style={{ width: 90 }}
                    >
                        搜索
                    </Button>
                    <Button
                        onClick={() => {
                            clearFilters!();
                            setSelectedKeys([]);
                            confirm();
                            const field = dataIndex;
                            setParams((preParams: any) => {
                                const { filterParams, sortParams } = preParams;
                                return {
                                    sortParams,
                                    filterParams: {
                                        ...filterParams,
                                        [field]: "",
                                    },
                                };
                            });
                            // 调用confirm通知表格筛选条件已更改
                        }}
                        size="small"
                        style={{ width: 90 }}
                    >
                        重置
                    </Button>
                </Space>
            </div>
        ),
        filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? "#1677ff" : undefined }} />,
        onFilterDropdownOpenChange: (visible: boolean) => {
            if (visible) {
                setTimeout(() => searchInput.current?.select(), 100);
            }
        },
    };
};
