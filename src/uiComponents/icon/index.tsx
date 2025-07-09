interface IconProps {
  type?: "font" | "symbol";
  icon: string;
  iconClass?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}

const BaseIcon: React.FC<IconProps> = (props) => {
  const { type = "symbol", icon, iconClass = "", style, onClick } = props;

  return type === "symbol" ? (
    <svg
      className={iconClass}
      aria-hidden="true"
      style={style}
      onClick={onClick}
    >
      <use xlinkHref={`#${icon}`} />
    </svg>
  ) : (
    <i
      className={`iconfont ${icon} ${iconClass}`}
      style={style}
      onClick={onClick}
    ></i>
  );
};

export default BaseIcon;
