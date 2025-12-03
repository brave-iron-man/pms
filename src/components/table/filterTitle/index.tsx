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
    showTime?: boolean;
    singleSearch?: boolean;
    rangeSearch?: boolean;
    serachValueType?: 'number' | 'string';
    tableName: string;
    allowEmpty?: [boolean, boolean];
    checkboxOptions?: CheckboxOptionsType[];
    onFilter?: (params: any, tagData: TagItem) => void;
    onCancle?: () => void;
}

const { RangePicker } = DatePicker;

const dateFormat = 'YYYY-MM-DD';

const FilterTitle: React.FC<FilterTitleProps> = (props) => {
    const {
        tableName,
        filterValue,
        filterKey = '',
        title = '',
        serachValueType = 'string',
        checkboxOptions = [],
        showTime = false,
        singleSearch = false,
        rangeSearch = false,
        allowEmpty = [true, true],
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
    const [isExact, setIsExact] = useState<boolean>(false);

    useEffect(() => {
        if (!filterValue) {
            setEmpty(false);
            setDisabled(false);
            setSearchValue('');
            setCheckboxValue([]);
            setTime([null, null]);
            setSearchDisabled(false);
            setTimeDisabled(false);
        }
    }, [filterValue]);

    const checkboxChange = (value: any[]) => {
        setCheckboxValue(value);
    };

    const inputChange: InputProps['onChange'] = (e) => {
        setSearchValue(e.target.value);
        setDisabled(e.target.value ? true : false);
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
        setIsExact(e.target.checked);
    };

    const searchChange = (e: CheckboxChangeEvent) => {
        setIsExact(e.target.checked);
    };

    const onConfirm = () => {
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
                        values: checkboxValue,
                        is_null: -1,
                        is_precision: 1,
                    },
                };
                params[tableName] = checkboxValue.length ? data : undefined;
            }

            if (showTime) {
                tagData = {
                    tableName,
                    fieldName: filterKey,
                    text: title + ': ' + (empty ? '空值' : timeValue.join(' ~ ')),
                };
                const data = {
                    [filterKey]: {
                        value: empty ? undefined : timeValue[0],
                        value_end: empty ? undefined : timeValue[1],
                        is_null: empty ? 1 : -1,
                        is_precision: -1,
                        // is_precision: 1,
                    },
                };
                params[tableName] = empty || timeValue[0] ? data : undefined;
            }

            if (singleSearch) {
                tagData = {
                    tableName,
                    fieldName: filterKey,
                    text: title + ': ' + (empty ? '空值' : searchValue),
                };
                const data = {
                    [filterKey]: {
                        value: empty ? undefined : serachValueType === 'number' ? +searchValue : searchValue,
                        is_null: empty ? 1 : -1,
                        is_precision: serachValueType === 'number' ? 1 : -1,
                    },
                };
                params[tableName] = empty || searchValue ? data : undefined;
            }
            onFilter(params, tagData);
        }
    };

    const onPopupClick = (e: any) => {
        e.stopPropagation();
    };

    return (
        <div className={style.filterTitle}>
            <span className={style.titleText}>{title}</span>
            <Popconfirm
                icon={null}
                description={
                    <div className={style.content}>
                        {singleSearch && (
                            <Input
                                disabled={searchDisabled}
                                value={searchValue}
                                className={style.searchInput}
                                onChange={inputChange}
                                placeholder="搜索关键字"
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
                        {(showTime || singleSearch || rangeSearch) && (
                            <div>
                                <Checkbox disabled={disabled} checked={empty} onChange={emptyChange}>
                                    {'内容为空'}
                                </Checkbox>
                                {/* <Checkbox disabled={empty} checked={isExact} onChange={searchChange}>
                                    精确
                                </Checkbox> */}
                            </div>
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
