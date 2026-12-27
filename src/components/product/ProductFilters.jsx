import Input from "../common/Input";
import Select from "../common/Select";

export default function ProductFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  sort,
  onSortChange,
  categories,
}) {
  return (
    <div className="product-filters">
      <label>
        Поиск
        <Input
          type="search"
          value={search}
          onChange={onSearchChange}
          placeholder="Найти товар..."
        />
      </label>

      <label>
        Категория
        <Select value={category} onChange={(event) => onCategoryChange(event.target.value)}>
          <option value="">Все категории</option>
          {categories.map((item) => <option key={item} value={item}>{item}</option>)}
        </Select>
      </label>

      <label>
        Сортировка
        <Select value={sort} onChange={(event) => onSortChange(event.target.value)}>
          <option value="popular">Сначала популярные</option>
          <option value="price-asc">Сначала дешевле</option>
          <option value="price-desc">Сначала дороже</option>
          <option value="name">По названию</option>
        </Select>
      </label>
    </div>
  );
}
