import styles from "./styles.module.css";
import ArrowLeftIcon from "../../shared/assets/images/Arrow_Left.svg";
import ArrowRightIcon from "../../shared/assets/images/Arrow_Right.svg";

const getPageNumbers = (currentPage, totalPages) => {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  if (currentPage <= 4) {
    return [1, 2, 3, 4, 5, 6, "...", totalPages];
  }

  if (currentPage >= totalPages - 3) {
    return [
      1,
      "...",
      totalPages - 5,
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }

  return [
    1,
    "...",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "...",
    totalPages,
  ];
};

export const Pagination = ({
  totalPages,
  handleNextPage,
  handlePrevPage,
  handlePageClick,
  currentPage,
}) => {
  const pages = getPageNumbers(currentPage, totalPages);

  return (
    <div className={styles.pagination}>
      <button
        onClick={handlePrevPage}
        disabled={currentPage <= 1}
        className={styles.arrow}
        aria-label="Предыдущая страница"
      >
        <img src={ArrowLeftIcon} alt="Стрелка влево" />
      </button>

      <div className={styles.list}>
        {pages.map((page, index) =>
          page === "..." ? (
            <span key={`dots-${index}`} className={styles.dots}>
              ···
            </span>
          ) : (
            <button
              key={page}
              onClick={() => handlePageClick(page)}
              disabled={currentPage === page}
              className={[
                styles.pageNumber,
                currentPage === page ? styles.active : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {page}
            </button>
          ),
        )}
      </div>

      <button
        onClick={handleNextPage}
        disabled={currentPage >= totalPages}
        className={styles.arrow}
        aria-label="Следующая страница"
      >
        <img src={ArrowRightIcon} alt="Стрелка вправо" />
      </button>
    </div>
  );
};
