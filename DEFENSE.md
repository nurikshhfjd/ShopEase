# ShopEase oral defense guide / Памятка к защите

## Five-minute demo / Демонстрация за пять минут

1. Open `/products`: search, category, sort, then point to URL query parameters.
2. Add a product and favourite it; open `/cart`, change quantity, then refresh to show browser persistence.
3. Open a product route and operate its compound accordion.
4. Visit `/checkout` as a guest to show protected routing; sign in with a valid demo email and a password of at least six characters. Complete checkout to show validation and local confirmation.
5. In source, show `CatalogPage.jsx`, `useFetch.js`, `CartContext.jsx`, `ProductCard.jsx`, and the matching tests.

State clearly that account/order data is a local demonstration and no payment/server backend is connected.

## Core concepts / Основные темы

Each item gives a short explanation in English and Russian, its use in this project, a matching code example, and a likely examiner question.

### 1. JSX
**EN:** JSX is JavaScript syntax for describing UI elements. It is compiled to JavaScript calls. **RU:** JSX — синтаксис JavaScript для описания интерфейса; сборщик преобразует его в обычный JavaScript. **Where:** `src/pages/HomePage.jsx`. **Example:** `return <section><h1>ShopEase</h1></section>;` **Q:** Is JSX HTML? **A:** No, it is JavaScript syntax that resembles HTML.

### 2. Components
**EN:** A component is a reusable function that returns part of the interface. **RU:** Компонент — функция, которая возвращает часть интерфейса и может использоваться повторно. **Where:** `src/components/product/ProductCard.jsx`. **Example:** `<ProductCard product={product} onAddToCart={addProduct} />`. **Q:** Why split a page into components? **A:** To isolate responsibilities and reuse UI.

### 3. Props
**EN:** Props pass data and callbacks from a parent to a child. **RU:** Props передают данные и функции от родителя дочернему компоненту. **Where:** `ProductCard.jsx`. **Example:** `function ProductCard({ product, onAddToCart }) { ... }`. **Q:** Can a child mutate props? **A:** No; it calls a callback or receives new props.

### 4. useState
**EN:** `useState` stores component state and schedules a render when it changes. **RU:** `useState` хранит состояние компонента и запускает повторный рендер при изменении. **Where:** `CatalogPage.jsx`, forms and contexts. **Example:** `const [searchInput, setSearchInput] = useState(query);`. **Q:** Why not mutate an array in state? **A:** A new array makes the change explicit and lets React detect it.

### 5. useEffect
**EN:** `useEffect` synchronizes a component with an external system after rendering. **RU:** `useEffect` синхронизирует компонент с внешним источником после рендера. **Where:** `src/hooks/useFetch.js`. **Example:** `useEffect(() => { const controller = new AbortController(); fetch(url, { signal: controller.signal }); return () => controller.abort(); }, [url]);`. **Q:** Why return cleanup? **A:** To stop stale work on URL change or unmount.

### 6. useContext
**EN:** `useContext` reads a value from the nearest provider. **RU:** `useContext` читает значение ближайшего Provider. **Where:** `src/contexts/CartContext.jsx`. **Example:** `const { addToCart } = useCart();`. **Q:** What problem does it solve? **A:** It avoids passing shared state through every intermediate component.

### 7. useMemo
**EN:** `useMemo` reuses a calculated value while its dependencies remain the same. **RU:** `useMemo` сохраняет результат вычисления, пока зависимости не меняются. **Where:** `CatalogPage.jsx`. **Example:** `useMemo(() => filterAndSortProducts(products, query, category, sort), [products, query, category, sort])`. **Q:** Should it wrap every expression? **A:** No, only calculations where avoiding repeat work is useful.

### 8. useCallback
**EN:** `useCallback` keeps a function reference stable while dependencies are unchanged. **RU:** `useCallback` сохраняет ссылку на функцию при неизменных зависимостях. **Where:** `CatalogPage.jsx`. **Example:** `const addProduct = useCallback((product) => addToCart(product), [addToCart]);`. **Q:** Why here? **A:** Stable callbacks help memoized child components avoid renders from changed function props.

### 9. React.memo
**EN:** `React.memo` can skip a component render when its props compare equal. **RU:** `React.memo` может пропустить рендер, если props компонента не изменились. **Where:** `ProductCard.jsx`, `ProductList.jsx`. **Example:** `export default memo(ProductCard);`. **Q:** Does it guarantee no rerender? **A:** No; changed props, context, or local state still cause rendering.

### 10. React Router
**EN:** React Router maps browser URLs to page components and navigation actions. **RU:** React Router связывает адреса браузера со страницами и переходами. **Where:** `src/routes/AppRoutes.jsx`. **Example:** `<Route path="products/:id" element={<ProductPage />} />`. **Q:** How is a product ID read? **A:** `useParams()` in the product page.

### 11. Controlled Components
**EN:** A controlled form field gets its value from React state and reports edits through `onChange`. **RU:** В управляемом поле значение задаёт состояние React, а изменения передаются через `onChange`. **Where:** `src/components/RegisterForm.jsx`. **Example:** `<input value={values.email} onChange={handleChange} />`. **Q:** Why controlled? **A:** The UI and validation use one predictable source of truth.

### 12. Context API
**EN:** Context is a provider/consumer mechanism for shared values. **RU:** Context — механизм Provider/Consumer для общих значений. **Where:** `src/contexts/`. **Example:** `<CartProvider><App /></CartProvider>`. **Q:** When is it useful? **A:** When multiple routes need the same cart or theme.

### 13. Custom Hooks
**EN:** A custom hook packages reusable stateful logic. **RU:** Пользовательский хук объединяет повторно используемую логику с состоянием. **Where:** `src/hooks/useFetch.js`, `useDebounce.js`. **Example:** `const { data, loading, error, refetch } = useFetch(API_ENDPOINTS.products);`. **Q:** Why use one hook in two places? **A:** Both catalogue and product details need the same request lifecycle.

### 14. REST API
**EN:** A REST-style API exposes resources through HTTP methods and URLs. **RU:** REST API предоставляет ресурсы по HTTP-адресам и методам. **Where:** `vite.config.js`, `src/services/api.js`. **Example:** `GET /api/products/:id` returns one product or 404. **Q:** Is this production-hosted? **A:** No; the endpoint is provided by Vite locally and needs a server for deployment.

### 15. localStorage
**EN:** `localStorage` stores string values in one browser profile across reloads. **RU:** `localStorage` хранит строки в профиле браузера между перезагрузками. **Where:** contexts and `CheckoutPage.jsx`. **Example:** `localStorage.setItem("shop-orders", JSON.stringify(orders));`. **Q:** Is this a secure user database? **A:** No; it is only demo persistence in the browser.

### 16. ProtectedRoute
**EN:** A protected route checks access before rendering private content. **RU:** Защищённый маршрут проверяет доступ до показа закрытой страницы. **Where:** `src/components/ProtectedRoute.jsx`. **Example:** `<ProtectedRoute><ProfileLayout /></ProtectedRoute>`. **Q:** What happens to a guest? **A:** They are sent to login and returned to the requested route after signing in.

### 17. Compound Components
**EN:** Related components share state while the page composes their pieces. **RU:** Связанные компоненты используют общее состояние, а страница собирает их части. **Where:** `Accordion.jsx`, `ProductPage.jsx`. **Example:** `<Accordion><Accordion.Item><Accordion.Title />...`. **Q:** Why use the pattern? **A:** It keeps related behavior together and gives the page flexible composition.

### 18. Accessibility
**EN:** Accessibility makes controls and content usable with varied abilities and input methods. **RU:** Доступность помогает пользоваться интерфейсом разными способами и с разными возможностями. **Where:** `MainLayout.jsx`, `Modal.jsx`, form pages. **Example:** `aria-describedby={error ? "field-error" : undefined}`. **Q:** What does the modal do for keyboard users? **A:** Escape closes it, Tab stays inside, and focus returns to the opener.

### 19. Unit Tests
**EN:** A unit test checks one small function or module in isolation. **RU:** Unit-тест проверяет небольшую функцию отдельно. **Where:** `src/tests/productUtils.test.js`. **Example:** test a filter/sort helper with a small product array. **Q:** What should it avoid? **A:** Unrelated browser or network dependencies.

### 20. Component Tests
**EN:** A component test renders a component and checks its visible behavior. **RU:** Component-тест отображает компонент и проверяет его поведение. **Where:** `src/tests/ProductCard.test.jsx`. **Example:** render a card, click its button, assert the callback. **Q:** Why test user-visible behavior? **A:** It checks what a user can observe rather than implementation details.

### 21. Integration Tests
**EN:** An integration test checks multiple parts working together in a user flow. **RU:** Integration-тест проверяет совместную работу частей в пользовательском сценарии. **Where:** `src/tests/StoreIntegration.test.jsx`. **Example:** add a product, open the cart, remove it. **Q:** What does it catch? **A:** Broken connections between routing, context, and page components.

## 15 live coding exercises / 15 упражнений

Use these as small defense tasks. Snippets show the implementation idea; match nearby naming and styling when editing.

1. **Add a category option / Добавить категорию.** Add the string to the categories source or API data; verify the filter renders it and `filterAndSortProducts` compares the same category value.
2. **Add a sort option / Добавить сортировку.** Add a select option in `ProductFilters.jsx`, then add a matching branch in `src/utils/products.js`; test ascending/descending output.
3. **Change debounce delay / Изменить задержку поиска.** In `CatalogPage.jsx`, change `useDebounce(searchInput, 500)` to e.g. `300`; explain responsiveness vs URL update frequency.
4. **Show product count / Показать число товаров.** Use the existing derived value: `<p>Found: {visibleProducts.length}</p>`; render after loading/error checks.
5. **Add a favourite button label / Подписать избранное.** In `ProductCard`, derive `isFavorite ? "Убрать из избранного" : "В избранное"` and apply it to `aria-label`.
6. **Update cart quantity / Изменить количество.** Call the cart context action with an immutable update: `items.map(item => item.id === id ? {...item, quantity: item.quantity + 1} : item)`.
7. **Prevent quantity below one / Не опускать количество ниже одного.** In the decrement handler, remove item at one or keep `Math.max(1, item.quantity - 1)` according to existing cart behavior.
8. **Add an empty-state action / Добавить действие пустому экрану.** Pass an action to `EmptyState` that links back to `/products`; keep the empty message and navigation accessible.
9. **Change the checkout phone rule / Поменять проверку телефона.** Update the regex in `CheckoutPage.jsx`, then add a valid and invalid test input that documents the accepted format.
10. **Add another registration category / Добавить категорию регистрации.** Add it to `categoryOptions`; checkbox state already adds/removes values immutably.
11. **Add a form reset test / Проверить сброс формы.** Render registration, enter a name, click `Сбросить`, then assert the field is empty and submission remains disabled.
12. **Change page title / Поменять заголовок вкладки.** Add a route title entry in `MainLayout.jsx` and verify `document.title` after navigation.
13. **Add a route / Добавить маршрут.** Create a page under `src/pages`, import it in `AppRoutes.jsx`, add a `<Route>`, and add a README route row.
14. **Add an API error test / Проверить ошибку API.** Mock `fetch` to return `ok: false`, render a caller of `useFetch`, assert error UI and click retry; do not replace the real mock API.
15. **Label a modal control / Подписать кнопку модального окна.** Give icon-only button `aria-label="Close dialog"`; verify by `getByRole("button", {name: ...})`.

## Likely defense questions / Вероятные вопросы

- **Where does the app start? / Где запускается приложение?** `src/main.jsx`; routes are in `src/routes/AppRoutes.jsx`.
- **How is data loaded? / Как загружаются данные?** `useFetch` calls the local Vite API through `src/services/api.js` and handles loading, failure, retry and cancellation.
- **Where is state saved? / Где сохраняется состояние?** Shared providers keep current state and selected values sync to browser `localStorage`.
- **What is the biggest limitation? / Главное ограничение?** No server-side account/order service or payment, and the mock API needs Vite or a replacement backend.
- **What remains before submission? / Что осталось перед сдачей?** Confirm partner names/contributions and repository history; complete responsive/contrast checks across every route; deploy only with a functioning API if a public URL is required.
