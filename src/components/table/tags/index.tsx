import { useState } from 'react';
import { CloseOutlined } from '@ant-design/icons';
import style from './index.module.scss';

export interface TagItem {
    tableName: string;
    fieldName: string;
    text: string;
}

export interface TagsProps {
    tagData: TagItem[];
    deleteTag: (data: TagItem) => void;
}

const Tag: React.FC<TagsProps> = (props) => {
    const { tagData, deleteTag } = props;
    return (
        <>
            {tagData.map((item: TagItem, index: number) => {
                return (
                    <div key={index} className={style.tagBox}>
                        <div className={style.tagName}>{item.text}</div>
                        <CloseOutlined className={style.closeIcon} onClick={() => deleteTag(item)} />
                    </div>
                );
            })}
        </>
    );
};

export default Tag;
