import styles from "./FilterBar.module.css";

type FilterBarProps = {
  search: string;
  selectedTags: string[];
  onlyFuture: boolean;
  tags: string[];
  onSearchChange: (value: string) => void;
  onTagToggle: (tag: string) => void;
  onClearTags: () => void;
  onOnlyFutureChange: (value: boolean) => void;
};

export const FilterBar = ({
  search,
  selectedTags,
  onlyFuture,
  tags,
  onSearchChange,
  onTagToggle,
  onClearTags,
  onOnlyFutureChange,
}: FilterBarProps) => {
  return (
    <div className={styles.filterBar}>
      <input
        className={styles.search}
        type="search"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Otsi sündmust"
        aria-label="Otsi sündmust"
      />

      <label className={styles.checkbox}>
        <input
          type="checkbox"
          checked={onlyFuture}
          onChange={(e) =>
            onOnlyFutureChange(e.target.checked)
          }
        />
        Ainult tulevased
      </label>

      <div className={styles.tags}>
        <button
          type="button"
          className={`${styles.button} ${
            selectedTags.length === 0 ? styles.selected : ""
          }`}
          aria-pressed={selectedTags.length === 0}
          onClick={onClearTags}
        >
          Kõik
        </button>

        {tags.map((tag) => (
          <button
            type="button"
            key={tag}
            className={`${styles.button} ${
              selectedTags.includes(tag) ? styles.selected : ""
            }`}
            aria-pressed={selectedTags.includes(tag)}
            onClick={() => onTagToggle(tag)}
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
};