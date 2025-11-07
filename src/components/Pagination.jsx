const Pagination = ({ page, setPage }) => {
  return (
    <div className="pagination">
      <button
        className="page-btn"
        onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
        disabled={page === 1}
      >
        ⬅ Previous
      </button>

      <span className="page-number">Page {page}</span>

      <button className="page-btn" onClick={() => setPage((prev) => prev + 1)}>
        Next ➡
      </button>
    </div>
  );
};

export default Pagination;
