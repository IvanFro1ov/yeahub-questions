import { useEffect, useState } from "react";

import styles from "./styles.module.css";
import { QuestionsList } from "../QuestionsList/QuestionsList.jsx";
import { Pagination } from "../../entities/Pagination/Pagination.jsx";
import { getPublicQuestions } from "../../shared/api/questions.js";
import { getQuestionsPanelTitle } from "../../shared/lib/questionFiltersState.js";
import filterIcon from "../../shared/assets/images/FilterSettings.svg";

const QUESTIONS_LIMIT = 10;

export const QuestionsPanel = ({
  search = "",
  filters = {},
  currentPage,
  onPageChange,
  specializationLabel = null,
  onOpenFilters,
}) => {
  const [questions, setQuestions] = useState([]);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const totalPages = Math.ceil(totalQuestions / QUESTIONS_LIMIT);
  const panelTitle = getQuestionsPanelTitle(specializationLabel);

  useEffect(() => {
    const loadQuestions = async () => {
      try {
        setIsLoading(true);
        setErrorMessage("");

        const result = await getPublicQuestions({
          page: currentPage,
          limit: QUESTIONS_LIMIT,
          search,
          filters,
        });

        setQuestions(result.data);
        setTotalQuestions(result.total);
      } catch (error) {
        setErrorMessage(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    loadQuestions();
  }, [currentPage, search, filters]);

  const handleNextPage = () => {
    onPageChange((prev) => Math.min(prev + 1, totalPages));
  };

  const handlePrevPage = () => {
    onPageChange((prev) => Math.max(prev - 1, 1));
  };

  const handlePageClick = (page) => {
    onPageChange(page);
  };

  const hasNoResults = !isLoading && !errorMessage && questions.length === 0;

  return (
    <section className={styles.questionsPanel}>
      <div className={styles.titleRow}>
        <h1 className={styles.title}>{panelTitle}</h1>
        <button
          className={styles.filtersToggle}
          type="button"
          aria-label="Открыть фильтры"
          onClick={onOpenFilters}
        >
          <img src={filterIcon} alt="" aria-hidden="true" />
        </button>
      </div>

      {isLoading && <p className={styles.message}>Загрузка вопросов...</p>}

      {errorMessage && <p className={styles.message}>{errorMessage}</p>}

      {hasNoResults && (
        <p className={styles.message}>По вашему запросу ничего не найдено</p>
      )}

      {!isLoading && !errorMessage && questions.length > 0 && (
        <QuestionsList questions={questions} />
      )}

      {totalPages > 1 && (
        <div className={styles.paginationWrapper}>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            handleNextPage={handleNextPage}
            handlePrevPage={handlePrevPage}
            handlePageClick={handlePageClick}
          />
        </div>
      )}
    </section>
  );
};
