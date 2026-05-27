import styles from "./styles.module.css";

import { Tag } from "../../shared/ui/Tag/Tag.jsx";

export const QuestionCard = ({ question, isOpen = false, onToggle }) => {
  const answer =
    question.longAnswer || question.shortAnswer || question.description;

  return (
    <article
      className={[styles.questionCard, !isOpen ? styles.questionCardClosed : ""]
        .filter(Boolean)
        .join(" ")}
    >
      <header className={styles.questionCardHeader}>
        <div className={styles.questionCardTitleWrap}>
          <span className={styles.questionCardDot} />
          <h2 className={styles.questionCardTitle}>{question.title}</h2>
        </div>

        <button
          className={[
            styles.questionCardCollapseButton,
            isOpen ? styles.questionCardCollapseButtonOpen : "",
          ]
            .filter(Boolean)
            .join(" ")}
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
        >
          ^
        </button>
      </header>

      {isOpen && (
        <div className={styles.questionCardContent}>
          <div className={styles.questionCardTags}>
            <Tag label="Рейтинг" value={question.rate} />
            <Tag label="Сложность" value={question.complexity} />
          </div>

          {question.code && (
            <pre className={styles.questionCardCode}>
              <code>{question.code}</code>
            </pre>
          )}

          {answer && (
            <div
              className={styles.questionCardText}
              dangerouslySetInnerHTML={{ __html: answer }}
            />
          )}
        </div>
      )}
    </article>
  );
};
