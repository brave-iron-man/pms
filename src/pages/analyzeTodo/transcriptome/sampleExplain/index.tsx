import style from "../../styles/explain.module.scss";
const Index = () => {
  return (
    <div className={style.explain}>
      <p className={style.title}>填表说明:</p>
      <p>
        1. 请您务必认真填写本表各项内容，标
        <span className={style.redStar}>*</span>项为必填项。
      </p>
      <p>
        2."比较分组方式"：只能某两个分组或两个样品之间进行比较，不可多个之间同时进行比较，eg.A为对照组样品，B为处理组样品,比较时为B/A（结题结果中展示为A
        VS B）；
      </p>
    </div>
  );
};

export default Index;
