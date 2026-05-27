import { useState } from "react";

import styles from "./styles.module.css";
import { QuestionCard } from "../../entities/QuestionCard/QuestionCard.jsx";

export const QuestionsList = ({ questions }) => {
  const [openedQuestionIds, setOpenedQuestionIds] = useState([]);

  const handleToggleQuestion = (questionId) => {
    setOpenedQuestionIds((currentOpenedQuestionIds) => {
      const isQuestionOpen = currentOpenedQuestionIds.includes(questionId);

      if (isQuestionOpen) {
        return currentOpenedQuestionIds.filter((id) => id !== questionId);
      }

      return [...currentOpenedQuestionIds, questionId];
    });
  };

  if (questions.length === 0) {
    return <p className={styles.empty}>Вопросы не найдены</p>;
  }

  return (
    <div className={styles.wrapper}>
      {questions.map((question) => (
        <QuestionCard
          key={question.id}
          question={question}
          isOpen={openedQuestionIds.includes(question.id)}
          onToggle={() => handleToggleQuestion(question.id)}
        />
      ))}
    </div>
  );
};
