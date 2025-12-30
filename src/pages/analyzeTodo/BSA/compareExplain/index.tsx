import style from "../../styles/explain.module.scss";
const Index = () => {
  return (
    <div className={style.explain}>
      <p className={style.title}>
        <span className={style.redStar}>*</span>比较组说明:
      </p>
      <p>
        1.请您务必认真填写本表各项内容，标
        <span className={style.redStar}>*</span>
        为必填项。可参考“分组表示例”sheet栏进行填写；
      </p>
      <p>2.亲本/子代名称请与送样订单表或样品检测报告中的样品名称保持一致；</p>
      <p>3.不可以将（父本，母本，子代）3种类型都删除，必须保留其中一种类型；</p>
    </div>
  );
};

export default Index;
