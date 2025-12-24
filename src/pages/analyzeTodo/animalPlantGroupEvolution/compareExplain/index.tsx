import style from "../../styles/explain.module.scss";
const Index = () => {
  return (
    <div className={style.explain}>
      <p className={style.title}>填表说明:</p>
      <p>
        1. 请您务必认真填写本表各项内容，标
        <span className={style.redStar}>*</span>为必填项。
      </p>
      <p>
        2."需要绘制Venn图的比较分组"：A/B指的是一个两两比较分组，绘制Venn图的两两比较分组数需满足
        2≤两两比较分组数≤5；
      </p>
    </div>
  );
};

export default Index;
