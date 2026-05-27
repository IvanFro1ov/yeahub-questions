import { forwardRef, useState } from "react";

import styles from "./styles.module.css";
import SearchIcon from "../../assets/images/Search.svg";

export const SearchInput = forwardRef(
  (
    {
      placeholder = "Введите запрос...",
      value,
      onChange,
      type = "text",
      disabled = false,
      className = "",
      ...rest
    },
    ref,
  ) => {
    const [focused, setFocused] = useState(false);

    return (
      <div
        className={[
          styles.inputWrapper,
          focused ? styles.inputWrapperFocused : "",
          disabled ? styles.inputWrapperDisabled : "",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <span className={styles.inputIcon} aria-hidden="true">
          <img src={SearchIcon} alt="" />
        </span>
        <input
          ref={ref}
          type={type}
          className={styles.inputField}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          {...rest}
        />
      </div>
    );
  },
);

SearchInput.displayName = "SearchInput";
