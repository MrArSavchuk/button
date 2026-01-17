import { Ellipsis } from "lucide-react";
import { getStyle } from "../../lib/getStyle/getStyle";
import styles from "./Button.module.scss";

export const Button = ({
  children,
  className,
  color = "primary", // secondary / outline / transparent / disabled
  circle,
  cta,
  loading,
  disabled,
  type = "button",
  ...otherProps
}) => {
  const mapColorClasses = {
    primary: styles.primary,
    secondary: styles.secondary,
    outline: styles.outline,
    transparent: styles.transparent,
    disabled: styles.disabled,
  };

  const isDisabled = disabled || color === "disabled";
  const showUnderline = !cta && !loading && !isDisabled;

  const mode = {
    [styles.circle]: circle,
    [styles.cta]: cta,
    [styles.loading]: loading,
  };

  const additional = [mapColorClasses[color], isDisabled && styles.disabled, className];

  return (
    <button
      type={type}
      disabled={isDisabled || loading}
      className={getStyle(styles.button, mode, additional)}
      {...otherProps}
    >
      {loading ? <Ellipsis className={styles.loader} /> : children}
      {showUnderline && <span className={styles.underLine} />}
    </button>
  );
};
