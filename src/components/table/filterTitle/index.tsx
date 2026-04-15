import React, { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import {
    Checkbox,
    Popconfirm,
    Space,
    CheckboxOptionType,
    Input,
    InputProps,
    DatePicker,
    TimeRangePickerProps,
    InputNumber,
    Form,
    Row,
} from 'antd';
import { TagItem } from '../tags';
import { DownCircleOutlined, FilterOutlined } from '@ant-design/icons';
import { CheckboxChangeEvent } from 'antd/es/checkbox';
import style from './index.module.scss';

type CheckboxOptionsType = CheckboxOptionType | string | number;

interface FilterTitleProps {
    filterValue?: any;
    filterKey?: string;
    title?: string;
    step?: number;
    min?: number;
    max?: number;
    showTime?: boolean;
    singleSearch?: boolean;
    rangeSearch?: boolean;
    batchSearch?: boolean;
    searchValueType?: 'number' | 'string';
    tableName: string;
    allowEmpty?: [boolean, boolean];
    checkboxOptions?: CheckboxOptionsType[];
    isNull?: boolean; // 为了适配审批那块不支持空值
    isPrecision?: boolean; // 为了适配审批那块不支持精确
    onFilter?: (params: any, tagData: TagItem) => void;
    onCancle?: () => void;
}

const { RangePicker } = DatePicker;

const dateFormat = 'YYYY-MM-DD';

const FilterTitle: React.FC<FilterTitleProps> = (props) => {
    const {
        step,
        min,
        max,
        tableName,
        filterValue,
        filterKey = '',
        title = '',
        searchValueType = 'string',
        checkboxOptions = [],
        showTime = false,
        singleSearch = false,
        rangeSearch = false,
        batchSearch = false,
        allowEmpty = [true, true],
        isNull = true,
        isPrecision = true,
        onCancle,
        onFilter,
    } = props;

    const [checkboxValue, setCheckboxValue] = useState<any[]>([]);
    const [searchValue, setSearchValue] = useState<Key>('');
    const [time, setTime] = useState<any>([null, null]);
    const [empty, setEmpty] = useState<boolean>(false);
    const [disabled, setDisabled] = useState<boolean>(false);
    const [searchDisabled, setSearchDisabled] = useState<boolean>(false);
    const [timeDisabled, setTimeDisabled] = useState<boolean>(false);
    const [precision, setPrecision] = useState<number>(-1);
    const [rangeStart, setRangeStart] = useState<number | null>(null);
    const [rangeEnd, setRangeEnd] = useState<number | null>(null);
    const [batchSearchValue, setBatchSearchValue] = useState<string>('');

    useEffect(() => {
        if (!filterValue) {
            setEmpty(false);
            setDisabled(false);
            setSearchValue('');
            setBatchSearchValue('');
            setCheckboxValue([]);
            setTime([null, null]);
            setSearchDisabled(false);
            setTimeDisabled(false);
            setPrecision(-1);
            setRangeStart(null);
            setRangeEnd(null);
        }
    }, [filterValue]);

    const checkboxChange = (value: any[]) => {
        setCheckboxValue(value);
    };

    const inputChange = (value: string, setState: (value: string) => void) => {
        setState(value);
        setDisabled(value ? true : false);
    };

    const timeChange: TimeRangePickerProps['onChange'] = (value) => {
        if (value) {
            setTime(value);
            setDisabled(true);
        } else {
            setDisabled(false);
            setTime([null, null]);
        }
    };

    const emptyChange = (e: CheckboxChangeEvent) => {
        setEmpty(e.target.checked);
        setSearchDisabled(e.target.checked);
        setTimeDisabled(e.target.checked);
        setPrecision(e.target.checked ? 1 : -1);
    };

    const onConfirm = (e: any) => {
        if (onFilter) {
            let tagData: any = {};
            let checkboxText: string[] = [];
            checkboxOptions.forEach((item: any, index: number) => {
                if (typeof item === 'object') {
                    if (checkboxValue.includes(item.value)) {
                        checkboxText.push(item.label);
                    }
                } else {
                    checkboxText = checkboxValue as string[];
                }
            });

            const timeValue: (string | null)[] = time.map((item: any) => {
                return item === null ? null : dayjs(new Date(item)).format(dateFormat);
            });

            const params: ObjType = {};

            if (checkboxOptions.length > 0) {
                tagData = {
                    tableName,
                    fieldName: filterKey,
                    text: title + ': ' + checkboxText.join(' / '),
                };
                const data = {
                    [filterKey]: {
                        values: checkboxValue.length ? checkboxValue : undefined,
                        // values: checkboxValue,
                        is_null: -1,
                        is_precision: 1,
                    },
                };
                params[tableName] = data;
                // params[tableName] = checkboxValue.length ? data : undefined;
            }

            if (showTime) {
                let time = '';
                if (timeValue[0] && timeValue[1]) {
                    time = timeValue.join(' ~ ');
                } else if (timeValue[0] && !timeValue[1]) {
                    time = `大于等于${timeValue[0]}`;
                } else if (!timeValue[0] && timeValue[1]) {
                    time = `小于等于${timeValue[1]}`;
                }
                tagData = {
                    tableName,
                    fieldName: filterKey,
                    text: title + ': ' + (empty ? '空值' : time),
                };
                const data = {
                    [filterKey]: {
                        value: empty ? undefined : timeValue[0],
                        value_end: empty ? undefined : timeValue[1],
                        is_null: empty ? 1 : -1,
                        is_precision: precision,
                    },
                };
                params[tableName] = data;
                // params[tableName] = empty || timeValue[0] ? data : undefined;
            }

            if (singleSearch) {
                tagData = {
                    tableName,
                    fieldName: filterKey,
                    text: title + ': ' + (empty ? '空值' : searchValue),
                };
                const data = {
                    [filterKey]: {
                        value: empty ? undefined : searchValueType === 'number' ? +searchValue : searchValue,
                        is_null: empty ? 1 : -1,
                        is_precision: searchValueType === 'number' ? 1 : precision,
                    },
                };
                params[tableName] = data;
                // params[tableName] = empty || searchValue ? data : undefined;
            }
            if (batchSearch) {
                const multiArr = batchSearchValue.split('\n');
                const valueKey = multiArr.length === 1 ? 'value' : 'values';
                tagData = {
                    tableName,
                    fieldName: filterKey,
                    text: title + ': ' + (empty ? '空值' : multiArr.join(';')),
                };
                const data = {
                    [filterKey]: {
                        [valueKey]: empty ? undefined : multiArr.length === 1 ? multiArr[0] : multiArr,
                        is_null: empty ? 1 : -1,
                        is_precision: precision,
                    },
                };
                params[tableName] = data;
            }

            if (rangeSearch) {
                let rangeValue;
                const rangeStartValue = isNaN(Number(JSON.stringify(rangeStart)));
                const rangeEndValue = isNaN(Number(JSON.stringify(rangeEnd)));
                if (rangeStartValue && !rangeEndValue) {
                    rangeValue = `小于等于${rangeEnd}`;
                } else if (!rangeStartValue && rangeEndValue) {
                    rangeValue = `大于等于${rangeStart}`;
                } else {
                    rangeValue = `${rangeStart} ~ ${rangeEnd}`;
                }

                tagData = {
                    tableName,
                    fieldName: filterKey,
                    text: title + ': ' + (empty ? '空值' : rangeValue),
                };
                const data = {
                    [filterKey]: {
                        value: empty ? undefined : rangeStart,
                        value_end: empty ? undefined : rangeEnd,
                        is_null: empty ? 1 : -1,
                        is_precision: precision,
                    },
                };
                params[tableName] = data;
            }
            onFilter(params, tagData);
        }
    };

    const onPopupClick = (e: any) => {
        e.stopPropagation();
    };

    return (
        <div
            className={style.filterTitle}
            onKeyDown={(e: any) => {
                if (e.key === 'Enter') {
                    e.stopPropagation(); // 阻止事件冒泡
                }
            }}
        >
            <span className={style.titleText}>{title}</span>
            <Popconfirm
                icon={null}
                description={
                    <div className={style.content}>
                        {singleSearch && (
                            <Input
                                allowClear
                                disabled={searchDisabled}
                                value={searchValue}
                                className={style.searchInput}
                                onChange={(e: any) => inputChange(e.target.value, setSearchValue)}
                                placeholder="搜索关键字"
                            />
                        )}
                        {batchSearch && (
                            <Input.TextArea
                                allowClear
                                rows={4}
                                value={batchSearchValue}
                                className={style.textArea}
                                placeholder="多值时换行输入"
                                onChange={(e: any) => inputChange(e.target.value, setBatchSearchValue)}
                            />
                        )}
                        {checkboxOptions.length > 0 && (
                            <Checkbox.Group
                                value={checkboxValue}
                                onChange={checkboxChange}
                                className={style.checkboxGroup}
                            >
                                <Space direction="vertical">
                                    {checkboxOptions.map((item: CheckboxOptionsType, index: number) => {
                                        return (
                                            <Checkbox key={index} value={typeof item === 'object' ? item.value : item}>
                                                {typeof item === 'object' ? item.label : item}
                                            </Checkbox>
                                        );
                                    })}
                                </Space>
                            </Checkbox.Group>
                        )}
                        {showTime && (
                            <RangePicker
                                allowEmpty={allowEmpty}
                                className={style.rangePicker}
                                value={time}
                                disabled={timeDisabled}
                                format={dateFormat}
                                onChange={timeChange}
                                getPopupContainer={(trigger: any) => trigger.parentNode}
                            />
                        )}
                        {rangeSearch && (
                            <Form layout="vertical" clearOnDestroy={true} className={style.rangeForm}>
                                <Row>
                                    <Form.Item label="从" style={{ marginBottom: 10 }}>
                                        <InputNumber
                                            style={{ width: '100%' }}
                                            placeholder="请输入"
                                            min={min}
                                            step={step}
                                            value={rangeStart}
                                            disabled={empty}
                                            onChange={(value) => {
                                                setRangeStart(value);
                                                setDisabled(
                                                    value || value === 0 || rangeEnd || rangeEnd === 0 ? true : false,
                                                );
                                            }}
                                        />
                                    </Form.Item>
                                </Row>
                                <Row>
                                    <Form.Item label="到" style={{ marginBottom: 0 }}>
                                        <InputNumber
                                            style={{ width: '100%' }}
                                            placeholder="请输入"
                                            max={max}
                                            step={step}
                                            value={rangeEnd}
                                            disabled={empty}
                                            onChange={(value) => {
                                                setRangeEnd(value);
                                                setDisabled(
                                                    value || value === 0 || rangeStart || rangeStart === 0
                                                        ? true
                                                        : false,
                                                );
                                            }}
                                        />
                                    </Form.Item>
                                </Row>
                            </Form>
                        )}
                        {isNull && (showTime || singleSearch || rangeSearch || batchSearch) && (
                            <Checkbox disabled={disabled} checked={empty} onChange={emptyChange}>
                                内容为空
                            </Checkbox>
                        )}
                        {isPrecision && ((singleSearch && searchValueType !== 'number') || batchSearch) && (
                            <Checkbox
                                disabled={empty}
                                checked={precision === 1}
                                onChange={(e: any) => setPrecision(e.target.checked ? 1 : -1)}
                            >
                                精确
                            </Checkbox>
                        )}
                    </div>
                }
                placement={'bottom'}
                destroyOnHidden={true}
                title={
                    <>
                        <FilterOutlined className={style.filterIcon} />
                        <span className={style.filterText}>筛选</span>
                    </>
                }
                onCancel={onCancle}
                onConfirm={onConfirm}
                onPopupClick={onPopupClick}
            >
                <DownCircleOutlined className={style.circleIcon} onClick={onPopupClick} />
            </Popconfirm>
        </div>
    );
};

export default FilterTitle;
