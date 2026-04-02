import { useEffect, useState } from 'react';
import { Card, message } from 'antd';
import { BaseButton } from '@/uiComponents';
import EditTable from '../../editTable';
import AddSampleButton from './addSampleButton';
import ImportDataTableModal from '@/components/importDataTableModal';
import { SAMPNAME_GROUP_NAME_RE } from '@/utils/regular';
import style from './index.module.scss';
import { analyzeManageStore } from '@/stores';

interface IProps {
    fullSampleList: ObjType[];
    sampleList: ObjType[];
    setSampleList: (data: ObjType[]) => void;
}
const Index: React.FC<IProps> = (props) => {
    const { sampleList, setSampleList, fullSampleList } = props;
    const { groupTableDetail } = analyzeManageStore;
    const [restData, setRestData] = useState<ObjType[]>([]);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
        page: 1,
        size: 10,
    });
    const [importModal, setImportModal] = useState<boolean>(false);

    const columns: ObjType[] = [
        {
            title: '序号',
            render: (_: React.Key, record: ObjType, index: number) => {
                return (pagesObj.size as number) * ((pagesObj.page as number) - 1) + index + 1;
            },
        },
        {
            title: '订单编号',
            required: true,
            editable: false,
            dataIndex: 'sample_bath',
        },
        {
            title: '样品名称',
            required: true,
            editable: false,
            dataIndex: 'name_cn',
        },
        {
            title: '结题报告中展示的样品名称',
            editable: true,
            required: true,
            regex: SAMPNAME_GROUP_NAME_RE,
            regexMessage: '必须是英文字母开头的字母数字下划线组成的字符串，且长度不能超过12个字符',
            dataIndex: 'rep_samName',
        },
        {
            title: '组名',
            editable: true,
            required: true,
            regex: SAMPNAME_GROUP_NAME_RE,
            regexMessage: '必须是英文字母开头的字母数字下划线组成的字符串，且长度不能超过12个字符',
            dataIndex: 'groupName',
        },
        {
            title: '备注',
            editable: true,
            dataIndex: 'remark',
        },
    ];

    const addSampleData = (data: ObjType[]) => {
        setSampleList([...sampleList, ...data]);
    };

    const deleteSample = () => {
        if (!selectedRowKeys.length) {
            message.warning('请选择需要删除的样品');
            return;
        }
        const restValues = sampleList.filter((item) => selectedRowKeys.includes(item.id));
        const targetData = sampleList.filter((item) => !selectedRowKeys.includes(item.id));
        setRestData(restValues);
        setSampleList(targetData);
        setSelectedRowKeys([]);
    };

    const handleImportData = (data: ObjType[]) => {
        if (!data || data.length === 0) {
            setTimeout(() => {
                message.error('导入数据不能为空');
            }, 500);
            return;
        }
        // 统一的错误处理函数
        const showError = (errorMessage: string) => {
            setTimeout(() => {
                message.error(errorMessage);
            }, 500);
            throw new Error(errorMessage);
        };

        try {
            // 上云平台校验规则

            // 1. 校验每行的groupName和rep_samName字段
            for (let i = 0; i < data.length; i++) {
                const row = data[i];

                // groupName字段不能为空
                if (!row.groupName?.trim()) {
                    showError(`第${i + 1}行的组名(GroupName)字段不能为空`);
                }

                // groupName字段要符合正则表达式
                if (!SAMPNAME_GROUP_NAME_RE.test(row.groupName)) {
                    showError(`第${i + 1}行的组名(GroupName)字段不符合命名规则`);
                }

                // rep_samName字段不能为空
                if (!row.rep_samName?.trim()) {
                    showError(`第${i + 1}行的结题报告中展示的样品名称(rep_samName)字段不能为空`);
                }

                // rep_samName字段要符合正则表达式
                if (!SAMPNAME_GROUP_NAME_RE.test(row.rep_samName)) {
                    showError(`第${i + 1}行的结题报告中展示的样品名称(rep_samName)字段不符合命名规则`);
                }
            }

            // 2. 检查groupName的所有值不能全部相同
            const groupNameValues = data.map((row) => row.groupName);
            const firstGroupName = groupNameValues[0];
            const allSameGroupName = groupNameValues.every((value) => value === firstGroupName);
            if (allSameGroupName) {
                showError('组名(GroupName)的所有值不能全部相同');
            }

            // 3. 检查rep_samName的值必须是唯一的
            const repSamNameSet = new Set();
            for (let i = 0; i < data.length; i++) {
                const repSamName = data[i].rep_samName;
                if (repSamNameSet.has(repSamName)) {
                    showError(`第${i + 1}行的结题报告中展示的样品名称(rep_samName)与其他行重复`);
                }
                repSamNameSet.add(repSamName);
            }
        } catch (error) {
            // 校验失败，不执行导入操作
            return;
        }

        // 校验通过，执行替换操作
        setSampleList(data);
        setTimeout(() => {
            message.success('数据导入成功');
        }, 1000);
    };

    // 导出数据为Excel文件
    const handleExportData = () => {
        if (!sampleList.length) {
            message.warning('没有可导出的数据');
            return;
        }

        // 导入xlsx库
        import('xlsx')
            .then((XLSX) => {
                // 构建表头映射（列标题 -> dataIndex）
                const headerMap = columns.reduce(
                    (map, col) => {
                        if (col.dataIndex) {
                            map[col.title as string] = col.dataIndex;
                        }
                        return map;
                    },
                    {} as Record<string, string>,
                );

                // 准备Excel数据
                const headers = Object.keys(headerMap);
                const rows = sampleList.map((item) => {
                    return headers.map((header) => item[headerMap[header]] || '');
                });

                // 创建工作簿和工作表
                const worksheet = XLSX.utils.aoa_to_sheet([headers, ...rows]);
                const workbook = XLSX.utils.book_new();
                XLSX.utils.book_append_sheet(workbook, worksheet, '样本列表');

                // 导出文件
                XLSX.writeFile(workbook, '样本列表.xlsx');
                message.success('数据导出成功');
            })
            .catch((error) => {
                console.error('导出数据失败:', error);
                message.error('数据导出失败，请稍后重试');
            });
    };

    useEffect(() => {
        setSampleList(sampleList);
    }, [sampleList]);

    return (
        <>
            <Card title={'样本列表'} className={style.card}>
                {groupTableDetail?.epigenetic?.tab === 1 && (
                    <>
                        <AddSampleButton fullSampleList={fullSampleList} restData={restData} onChange={addSampleData} />
                        <BaseButton
                            type="danger"
                            icon={'icon-del_samples1'}
                            style={{ marginRight: '16px' }}
                            onClick={deleteSample}
                        >
                            删除样品
                        </BaseButton>
                        <BaseButton
                            type="cancel"
                            style={{ marginRight: '16px' }}
                            onClick={() => {
                                setImportModal(true);
                            }}
                            icon={'icon-import_file'}
                        >
                            在线导入
                        </BaseButton>
                        <BaseButton
                            type="primary"
                            style={{ marginRight: '16px' }}
                            onClick={handleExportData}
                            icon={'icon-down'}
                        >
                            导出数据
                        </BaseButton>
                    </>
                )}
                <ImportDataTableModal
                    isHeader={true}
                    dataSource={sampleList}
                    columns={columns.slice(1, columns.length)}
                    open={importModal}
                    setOpen={setImportModal}
                    list={handleImportData}
                />
                <EditTable
                    dataSource={sampleList}
                    setDataSource={setSampleList}
                    columns={columns}
                    rowKey={'id'}
                    rowSelection={{
                        selectedRowKeys,
                        onChange: (keys) => {
                            setSelectedRowKeys(keys);
                        },
                    }}
                    pagination={{
                        current: pagesObj.page,
                        pageSize: pagesObj.size,
                        total: sampleList.length,
                        showSizeChanger: true,
                        showTotal: (total) => `共 ${total} 条数据`,
                        onChange: (page, size) => {
                            setPagesObj({
                                page,
                                size,
                            });
                        },
                    }}
                />
            </Card>
        </>
    );
};

export default Index;
