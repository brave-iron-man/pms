import React, { useEffect, useRef, Fragment } from 'react';
import { BaseModal } from '@/uiComponents';
import request, { apiMap } from '@/server';

import { createUniver, LocaleType, mergeLocales } from '@univerjs/presets';
import { UniverSheetsCorePreset } from '@univerjs/preset-sheets-core';
import UniverPresetSheetsCoreZhCN from '@univerjs/preset-sheets-core/locales/zh-CN';
import { UniverSheetsFilterPreset } from '@univerjs/preset-sheets-filter';
import UniverPresetSheetsFilterZhCN from '@univerjs/preset-sheets-filter/locales/zh-CN';
import { UniverSheetsSortPreset } from '@univerjs/preset-sheets-sort';
import UniverPresetSheetsSortZhCN from '@univerjs/preset-sheets-sort/locales/zh-CN';
import { UniverSheetsFindReplacePreset } from '@univerjs/preset-sheets-find-replace';
import UniverPresetSheetsFindReplaceZhCN from '@univerjs/preset-sheets-find-replace/locales/zh-CN';
import '@univerjs/preset-sheets-core/lib/index.css';
import '@univerjs/preset-sheets-filter/lib/index.css';
import '@univerjs/preset-sheets-sort/lib/index.css';
import '@univerjs/preset-sheets-find-replace/lib/index.css';

const Index = () => {
    const univerRef = useRef<any>();
    useEffect(() => {
        const { univer, univerAPI } = createUniver({
            locale: LocaleType.ZH_CN,
            locales: {
                [LocaleType.ZH_CN]: mergeLocales(
                    UniverPresetSheetsCoreZhCN,
                    UniverPresetSheetsFilterZhCN,
                    UniverPresetSheetsSortZhCN,
                    UniverPresetSheetsFindReplaceZhCN
                ),
            },
            presets: [
                UniverSheetsCorePreset({
                    container: 'univer-excel',
                    // header: false,
                    // toolbar: false,
                    footer: false,
                }),
                UniverSheetsFilterPreset(),
                UniverSheetsSortPreset(),
                UniverSheetsFindReplacePreset(),
            ],
        });
        univerAPI.createWorkbook({});
        univerRef.current = univerAPI;
    }, []);

    return (
        <BaseModal
            open={true}
            style={{ minWidth: 1400 }}
            title="批量导入导出"
            onOk={() => {
                const fWorkbook = univerRef.current.getActiveWorkbook();
                const fWorksheet = fWorkbook.getActiveSheet();
                console.log(fWorkbook);
                console.log(fWorksheet);
                console.log(fWorksheet.getLastColumn());
                console.log(fWorksheet.getLastColumns());
                console.log(fWorksheet.getMaxColumns());
                // if (fWorksheet.getMaxColumns() < 21) {
                //     fWorksheet.setColumnCount(21);
                // }

                // if (fWorksheet.getMaxRows() < 2) {
                //     fWorksheet.setRowCount(2);
                // }
                fWorksheet.setColumnCount(2);
                fWorksheet.setRowCount(2);
                console.log(fWorksheet.getSheet());
                // 获取 A1 单元格的范围：
                const fRange = fWorksheet.getRange('A1:B1');
                fRange.setValues([
                    ['A1', 'B1'],
                    ['A2', 'B2'],
                ]);
                // fRange.setValues({
                //     0: {
                //         0: 1,
                //         1: 2,
                //         2: 3,
                //     },
                //     1: {
                //         0: 1,
                //         1: 2,
                //         2: 3,
                //     },
                // });
                // fRange.setValues([
                //     [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21],
                //     [
                //         'Hello',
                //         'World',
                //         'This is a test',
                //         'Data',
                //         'In',
                //         'UniverJS',
                //         'Sheets',
                //         'Core',
                //         'Preset',
                //         'Example',
                //         'With',
                //         'Multiple',
                //         'Cells',
                //         'And',
                //         'Values',
                //         'To',
                //         'Demonstrate',
                //         'Functionality',
                //         'Of',
                //         'Setting',
                //         'Data',
                //     ],
                //     [
                //         'Hello',
                //         'World',
                //         'This is a test',
                //         'Data',
                //         'In',
                //         'UniverJS',
                //         'Sheets',
                //         'Core',
                //         'Preset',
                //         'Example',
                //         'With',
                //         'Multiple',
                //         'Cells',
                //         'And',
                //         'Values',
                //         'To',
                //         'Demonstrate',
                //         'Functionality',
                //         'Of',
                //         'Setting',
                //         'Data',
                //     ],
                // ]);
            }}
        >
            <div id="univer-excel" style={{ height: 600 }}></div>
        </BaseModal>
    );
};
export default Index;
