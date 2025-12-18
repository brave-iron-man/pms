import style from "@/pages/analyzeTodo/styles/explain.module.scss";
const Index = () => {
  return (
    <div className={style.explain}>
      <p className={style.title}>文件上传与样品命名规范</p>
      <p>1.文件上传：只能上传.xls、.xlsx格式文件 2.报告中样品名称命名规则：</p>
      <p>· 只包含字母、数字和下划线且只能以字母开头，不能以下划线结尾</p>
      <p>· 总字符长度不超过12个</p>
      <p>· 不能有重名</p>
    </div>
  );
};

export default Index;
