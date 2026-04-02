import React, { useEffect, useRef } from 'react';
import { message } from 'antd';
import Spreadsheet from 'x-data-spreadsheet';
import zhCN from 'x-data-spreadsheet/src/locale/zh-cn';
import { BaseModal } from '@/uiComponents';
import { nanoid } from 'nanoid';
import { getXDataSpreadSheetRows } from '@/utils/tools';
Spreadsheet.locale('zh-cn', zhCN);

interface Props {
    modalWidth?: number;
    modalHeight?: number;
    isHeader?: boolean;
    columns?: any[];
    dataSource?: any[];
    open: boolean;
    setOpen: (value: boolean) => void;
    list: (value: ObjType[]) => void;
}
const Index = ({
    modalWidth = 1200,
    modalHeight = 600,
    isHeader = true,
    columns = [],
    dataSource = [],
    open,
    setOpen,
    list,
}: Props) => {
    const timerRef = useRef<number>(0);
    const sheetInstance = useRef<any>(null);
    const spreadsheetRef = useRef<any>(null);

    useEffect(() => {
        // 解决笔记本触摸板左右滑动时出现前进或后退情况
        const keepRoute = (event: PopStateEvent) => {
            event.preventDefault(); // 阻止默认的导航行为
        };

        if (open) {
            window.addEventListener('popstate', keepRoute, false);
        }

        return () => {
            window.removeEventListener('popstate', keepRoute, false);
        };
    }, [open]);

    const closeModal = () => {
        message.destroy();
        sheetInstance.current.loadData({});
    };

    useEffect(() => {
        if (!open) return;
        timerRef.current = window.setTimeout(() => {
            // 构建列配置，支持设置不可编辑列
            const colConfig = {
                len: 150,
                width: 100,
                indexWidth: 60,
                minWidth: 60,
                // 根据columns配置设置列的编辑属性
                columns: columns.map((col, index) => {
                    return {
                        index,
                        width: col.width || 100,
                        // 如果列配置了editable: false，则设置整列不可编辑
                        editable: col.editable !== false,
                    };
                }),
            };

            sheetInstance.current = new Spreadsheet(spreadsheetRef.current!, {
                showToolbar: true,
                showBottomBar: false,
                view: {
                    width: () => modalWidth,
                    height: () => modalHeight,
                },
                row: {
                    len: 15000,
                    height: 25,
                },
                col: colConfig,
            });
            sheetInstance.current.loadData(
                getXDataSpreadSheetRows({
                    columns: columns.map((item) => {
                        return {
                            ...item,
                            title: typeof item.title === 'string' ? item.title : item.titleName,
                        };
                    }),
                    dataSource,
                    isHeader,
                }),
            );
            clearTimeout(timerRef.current);
        }, 50);

        return () => {
            clearTimeout(timerRef.current);
        };
    }, [open, columns, dataSource, isHeader, modalWidth, modalHeight]);

    return (
        <BaseModal
            open={open}
            title="导入数据"
            titleIcon="icon-pilianggai"
            destroyOnHidden={true}
            width={modalWidth + 50}
            style={{ minWidth: modalWidth + 50 }}
            onCancel={() => {
                setOpen(false);
                sheetInstance.current.loadData({});
            }}
            afterClose={closeModal}
            onOk={() => {
                const data = sheetInstance.current.getData()[0].rows;
                const values: any = Object.values(Object.values(data)).slice(1);
                values.pop();
                const columnKeys = columns.map((item) => item.dataIndex);
                const result = [];
                for (let i = 0; i < values.length; i++) {
                    const item: any = values[i].cells;
                    const obj: ObjType = {
                        id: nanoid(),
                    };
                    let idx = 0;
                    for (let j in item) {
                        obj[columnKeys[idx]] = item[j].text;
                        idx++;
                    }
                    result.push(obj);
                }
                list(result);
                setOpen(false);
                sheetInstance.current.loadData({});
            }}
        >
            <div ref={spreadsheetRef}></div>
        </BaseModal>
    );
};
export default Index;
