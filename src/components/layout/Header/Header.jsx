import { useState } from "react";

import styles from "./styles.module.css";
import { Button } from "../../../shared/ui/Button/Button.jsx";
import logo from "../../../shared/assets/images/Header_Logo.svg";
import chevronIcon from "../../../shared/assets/images/ChevronDown.svg";

const DESKTOP_NAV_ITEMS = [
  "База вопросов",
  "Тренажёр",
  "Материалы",
  "Навыки (hh)",
];

const TABLET_NAV_ITEMS = [
  "База вопросов",
  "Собеседования",
  "Тренажёр",
  "База ресурсов",
  "Обучение",
  "Навыки",
  "Задачи",
];

export const Header = () => {
  const [activeNavItem, setActiveNavItem] = useState(TABLET_NAV_ITEMS[0]);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isBurgerOpen, setIsBurgerOpen] = useState(false);

  const handleNavItemClick = (item) => {
    setActiveNavItem(item);
    setIsNavOpen(false);
  };

  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <div className={styles.leftSide}>
          <img className={styles.logo} src={logo} alt="Логотип Yeahub" />

          <ul className={styles.navDesktop}>
            {DESKTOP_NAV_ITEMS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className={styles.navMobile}>
            <button
              className={styles.navDropdown}
              type="button"
              aria-haspopup="menu"
              aria-expanded={isNavOpen}
              onClick={() => setIsNavOpen((isOpen) => !isOpen)}
            >
              <span>Меню</span>
              <img
                className={isNavOpen ? styles.navDropdownIconOpen : ""}
                src={chevronIcon}
                alt=""
                aria-hidden="true"
              />
            </button>

            {isNavOpen && (
              <ul className={styles.navMenu} role="menu">
                {TABLET_NAV_ITEMS.map((item) => (
                  <li key={item}>
                    <button
                      className={`${styles.navMenuItem} ${
                        item === activeNavItem ? styles.navMenuItemActive : ""
                      }`}
                      type="button"
                      role="menuitem"
                      onClick={() => handleNavItemClick(item)}
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className={styles.actionsDesktop}>
          <Button variant="text">Вход</Button>
          <Button variant="primary">Регистрация</Button>
        </div>

        <div className={styles.actionsMobile}>
          <button
            className={styles.burgerButton}
            type="button"
            aria-label={isBurgerOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={isBurgerOpen}
            onClick={() => setIsBurgerOpen((isOpen) => !isOpen)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>

          {isBurgerOpen && (
            <div className={styles.burgerMenu}>
              <Button variant="text">Вход</Button>
              <Button variant="primary">Регистрация</Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
