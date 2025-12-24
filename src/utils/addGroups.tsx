import { SAMPNAME_GROUP_NAME_RE } from "./regular";
export const addGroupColumns = (
  num: number,
  existingColumns: ObjType[]
): ObjType[] => {
  if (num <= 0) return existingColumns;

  // 深拷贝现有列配置
  const newColumns = [...existingColumns];

  // 找到所有以 groupName 开头的列
  const groupNameColumns = existingColumns.filter(
    (column) => column.dataIndex && column.dataIndex.startsWith("groupName")
  );

  // 找到最大的序号
  let maxIndex = 1; // 默认从1开始
  groupNameColumns.forEach((column) => {
    const match = column.dataIndex.match(/^groupName(\d+)$/);
    if (match) {
      const index = parseInt(match[1], 10);
      if (index > maxIndex) {
        maxIndex = index;
      }
    }
  });

  // 找到"组名1"列的索引作为插入位置参考
  const groupColumnIndex = newColumns.findIndex(
    (column) => column.dataIndex === `groupName${maxIndex}`
  );

  // 确定插入位置
  const insertIndex =
    groupColumnIndex !== -1 ? groupColumnIndex + 1 : newColumns.length - 1;

  // 生成新的组名列
  const newGroupColumns: ObjType[] = [];
  for (let i = 1; i <= num; i++) {
    const nextIndex = maxIndex + i;
    newGroupColumns.push({
      title: (
        <div style={{ display: "inline-block" }}>
          <div>组名{nextIndex}</div>
          <div>Treat{nextIndex}</div>
        </div>
      ),
      titleName: `组名${nextIndex}`,
      editable: true,
      required: false,
      regex: SAMPNAME_GROUP_NAME_RE,
      regexMessage:
        "必须是英文字母开头的字母数字下划线组成的字符串，且长度不能超过12个字符",
      dataIndex: `groupName${nextIndex}`,
    });
  }

  // 在指定位置插入新的组名列
  newColumns.splice(insertIndex, 0, ...newGroupColumns);

  return newColumns;
};

export const separateGroupNameFields = <T extends Record<string, any>>(
  obj: T,
  field: string
): {
  targetFields: Partial<T>;
  otherFields: Partial<T>;
} => {
  const targetFields = {} as Partial<T>;
  const otherFields = {} as Partial<T>;

  // 遍历对象的所有属性
  for (const key in obj) {
    if (key.startsWith(field)) {
      targetFields[key as keyof T] = obj[key];
    } else {
      otherFields[key as keyof T] = obj[key];
    }
  }

  return { targetFields, otherFields };
};
