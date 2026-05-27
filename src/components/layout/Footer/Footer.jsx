import styles from "./styles.module.css";
import FooterLogo from "../../../shared/assets/images/Footer_Logo.svg";
import FigmaLogo from "../../../shared/assets/images/Figma_Logo.svg";
import GithubLogo from "../../../shared/assets/images/Github_Logo.svg";
import YoutubeLogo from "../../../shared/assets/images/Youtube_Logo.svg";
import TiktokLogo from "../../../shared/assets/images/Tiktok_Logo.svg";
import TelegramLogo from "../../../shared/assets/images/Telegram_Logo.svg";

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.content}>
          <img
            src={FooterLogo}
            alt="Логотип Yeahub"
            className={styles.brand}
          />
          <h4 className={styles.tagline}>
            Выбери, каким будет IT завтра, вместе с нами
          </h4>
          <p className={styles.description}>
            YeaHub - это полностью открытый проект, призванный объединить и
            улучшить IT-сферу. Наш исходный код доступен для просмотра на
            GitHub. Дизайн проекта также открыт для ознакомления в Figma.
          </p>
        </div>

        <div className={styles.bottom}>
          <div className={styles.legal}>
            <p className={styles.copyright}>© 2026 YeaHub</p>
            <a href="#" className={styles.docsLink}>
              Документы
            </a>
          </div>

          <div className={styles.socials}>
            <p className={styles.socialText}>
              Ищите нас и в других соцсетях @yeahub_it
            </p>

            <ul className={styles.socialList}>
              <li>
                <a href="#" className={styles.socialLink} aria-label="Figma">
                  <img src={FigmaLogo} alt="" />
                </a>
              </li>
              <li>
                <a href="#" className={styles.socialLink} aria-label="Telegram">
                  <img src={TelegramLogo} alt="" />
                </a>
              </li>
              <li>
                <a href="#" className={styles.socialLink} aria-label="YouTube">
                  <img src={YoutubeLogo} alt="" />
                </a>
              </li>
              <li>
                <a href="#" className={styles.socialLink} aria-label="TikTok">
                  <img src={TiktokLogo} alt="" />
                </a>
              </li>
              <li>
                <a href="#" className={styles.socialLink} aria-label="GitHub">
                  <img src={GithubLogo} alt="" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};
