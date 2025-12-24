import style from "@/pages/analyzeTodo/styles/explain.module.scss";
const Index = () => {
  return (
    <div className={style.explain}>
      <p>
        ·申请将与其他来源数据一起分析，其他来源数据需要
        <span className={style.redStar}>额外支付分析费用</span>
        ，请您提前跟销售业务员确认。
      </p>
      <p>
        ·如果是其他公司测序的数据，请您提前联系销售业务员提供数据做好评估在填写，以防止数据无法使用耽误项目周期。
      </p>
    </div>
  );
};

export default Index;
