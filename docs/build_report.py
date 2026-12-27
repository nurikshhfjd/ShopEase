from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.section import WD_SECTION
from docx.shared import Inches, Pt, Cm
from docx.oxml import OxmlElement
from docx.oxml.ns import qn


OUT = "docs/ShopEase_Project_Report.docx"
doc = Document()
section = doc.sections[0]
section.page_width = Cm(21)
section.page_height = Cm(29.7)
section.top_margin = Inches(0.65)
section.bottom_margin = Inches(0.65)
section.left_margin = Inches(0.78)
section.right_margin = Inches(0.78)

for name in ["Normal", "Title", "Heading 1", "Heading 2"]:
    style = doc.styles[name]
    style.font.name = "Times New Roman"
    style._element.rPr.rFonts.set(qn("w:eastAsia"), "Times New Roman")
doc.styles["Normal"].font.size = Pt(10.5)
doc.styles["Normal"].paragraph_format.space_after = Pt(5)
doc.styles["Normal"].paragraph_format.line_spacing = 1.08
doc.styles["Title"].font.size = Pt(24)
doc.styles["Title"].font.bold = True
doc.styles["Heading 1"].font.size = Pt(15)
doc.styles["Heading 1"].font.bold = True
doc.styles["Heading 1"].paragraph_format.space_before = Pt(8)
doc.styles["Heading 1"].paragraph_format.space_after = Pt(5)
doc.styles["Heading 2"].font.size = Pt(11.5)
doc.styles["Heading 2"].font.bold = True
doc.styles["Heading 2"].paragraph_format.space_before = Pt(5)
doc.styles["Heading 2"].paragraph_format.space_after = Pt(3)

footer = section.footer.paragraphs[0]
footer.alignment = WD_ALIGN_PARAGRAPH.CENTER
footer.add_run("ShopEase  |  SFT6311 Front-end Development  |  ")
field = OxmlElement("w:fldSimple")
field.set(qn("w:instr"), "PAGE")
footer._p.append(field)

def shade(cell, fill):
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:fill"), fill)
    tc_pr.append(shd)

def table(headers, rows, widths=None):
    t = doc.add_table(rows=1, cols=len(headers))
    t.style = "Table Grid"
    t.autofit = False
    for i, label in enumerate(headers):
        cell = t.rows[0].cells[i]
        cell.text = label
        shade(cell, "17472F")
        for run in cell.paragraphs[0].runs:
            run.bold = True
            run.font.color.rgb = __import__("docx").shared.RGBColor(255, 255, 255)
    header_props = t.rows[0]._tr.get_or_add_trPr()
    repeat = OxmlElement("w:tblHeader")
    repeat.set(qn("w:val"), "true")
    header_props.append(repeat)
    for row_index, row in enumerate(rows):
        cells = t.add_row().cells
        for i, value in enumerate(row):
            cells[i].text = value
            for p in cells[i].paragraphs:
                p.paragraph_format.space_after = Pt(2)
                p.paragraph_format.line_spacing = 1.0
                for run in p.runs:
                    run.font.size = Pt(9.2)
        if row_index % 2 == 1:
            for cell in cells:
                shade(cell, "F0F4F0")
    if widths:
        for row in t.rows:
            for i, width in enumerate(widths):
                row.cells[i].width = Inches(width)
    doc.add_paragraph().paragraph_format.space_after = Pt(1)
    return t

def bullet(text):
    p = doc.add_paragraph(style="List Bullet")
    p.paragraph_format.space_after = Pt(2)
    p.add_run(text)

def page():
    doc.add_page_break()

# Page 1
p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = p.add_run("SFT6311  |  FINAL PROJECT")
r.bold = True
r.font.size = Pt(11)
r.font.color.rgb = __import__("docx").shared.RGBColor(40, 103, 65)
p = doc.add_paragraph(style="Title")
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p.add_run("ShopEase")
p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p.add_run("React storefront  |  Project report").italic = True

doc.add_heading("Project purpose", level=1)
doc.add_paragraph("ShopEase brings product discovery and a basic shopping flow into one responsive single-page application. A shopper can search the catalogue, filter and sort products, keep favourites, manage a cart, and submit a delivery request. The interface is designed for shoppers using a phone or desktop browser.")
doc.add_heading("Main user flow", level=1)
table(["Step", "Shopper action", "Application response"], [
    ("1", "Browse or search the catalogue", "The product list updates and the search, category, and sort settings stay in the URL."),
    ("2", "Save a product or add it to the cart", "Shared state updates immediately and persists in browser storage."),
    ("3", "Submit delivery details", "The form validates each field, saves a local demo order, and opens a confirmation page."),
])
doc.add_heading("Route diagram", level=1)
doc.add_paragraph("BrowserRouter → MainLayout → Home / Catalog → Product detail; Catalog → Favourites or Cart → Protected Checkout → Protected Success. Login and registration are public; Login → Protected Profile → Orders / Settings. Unknown paths → Not Found.")
doc.add_heading("Page and component map", level=1)
doc.add_paragraph("BrowserRouter → MainLayout (header, navigation, main, footer) → AppRoutes → HomePage / CatalogPage → ProductFilters + ProductList → ProductCard + ProductImage. Separate route groups cover product details, favourites, cart, checkout, account, and confirmation. Shared state comes from Theme, Auth, Cart, Favorites, and Notification providers.")

# Page 2
page()
doc.add_heading("Functional requirements", level=1)
doc.add_paragraph("The implementation below maps the final assignment requirements to the current source code.")
table(["Item", "Evidence in ShopEase", "Status"], [
    ("F1 Components", "Reusable layout, product filters, list, card, modal, image, buttons, and state components in src/components/.", "Implemented"),
    ("F2 Interaction", "Search, category filter, sorting, and add/remove favourites in CatalogPage and FavoritesContext.", "Implemented"),
    ("F3 Effects", "useFetch loads and aborts requests; useDebounce clears timers; MainLayout removes event listeners; page titles update on route changes.", "Implemented"),
    ("F4 Global state", "Theme, authentication, cart, favourites, and notifications use Context API and custom hooks.", "Implemented"),
    ("F5 Routing", "React Router routes include catalogue, /products/:id, cart, form, protected profile/checkout, and wildcard 404.", "Implemented"),
    ("F6 Forms", "Registration, login, and checkout use controlled fields, validation, inline errors, reset buttons, and disabled submit until valid.", "Implemented"),
    ("F7 API", "A Vite mock API serves product collection and item endpoints from public/data-products.json. Catalogue and detail screens expose loading, error, and empty states.", "Implemented with local mock API"),
    ("F8 Custom hook", "useFetch is reused by catalogue and product detail endpoints. useDebounce is reused by the catalogue search.", "Implemented"),
])

# Page 3
page()
doc.add_heading("State, data, and architecture", level=1)
doc.add_heading("Component structure", level=2)
doc.add_paragraph("The application separates route pages, shared components, contexts, hooks, data, and services. ProductCard receives product data and callbacks through props. ProductList renders cards with stable product IDs as keys. MainLayout provides the common navigation shell and an Outlet for route content.")
doc.add_heading("State decisions", level=2)
table(["State", "Where it lives", "Reason"], [
    ("Search input and filters", "CatalogPage useState and URL query parameters", "The current view is shareable and can be restored from a link."),
    ("Theme", "ThemeContext", "The selected appearance is available across routes and saved in localStorage."),
    ("Account session", "AuthContext", "Login state and profile details are shared with protected routes and the header."),
    ("Cart and favourites", "CartContext and FavoritesContext", "Counts and product data are shared between catalogue, header, and shopping pages."),
    ("Orders", "CheckoutPage and localStorage", "The demo can show order history without a backend."),
])
doc.add_heading("Effects and data flow", level=2)
doc.add_paragraph("useFetch owns request state and passes an AbortSignal to fetchJson. Cleanup cancels an obsolete request when the URL changes or the component unmounts. useDebounce cancels its previous timeout before starting another. MainLayout removes scroll and keyboard/mouse listeners during cleanup. Product data comes from a local JSON mock.")
doc.add_heading("Data limitations", level=2)
doc.add_paragraph("The project has no production account database or payment processor. During local development and preview, Vite serves a small mock product API backed by the project JSON file. Browser storage supports a demonstration on one browser profile.")

# Page 4
page()
doc.add_heading("Performance and accessibility", level=1)
doc.add_heading("Three performance techniques", level=2)
table(["Technique", "Use", "Why it helps"], [
    ("useMemo", "Memoizes catalogue filtering/sorting and the category list.", "A counter or unrelated UI update does not need to repeat the same list work."),
    ("useCallback", "Keeps product action callbacks stable when passed to child components.", "Stable props let memoized product cards skip avoidable renders."),
    ("React.memo", "ProductCard and ProductList are memoized.", "A card can skip rendering when its product and callbacks have not changed."),
])
doc.add_paragraph("The catalogue also debounces search input to avoid updating the URL on every keystroke. These techniques are used where the catalogue list and child cards receive repeated updates.")
doc.add_heading("Advanced pattern", level=2)
doc.add_paragraph("The product detail page uses a compound Accordion with Accordion.Item, Accordion.Title, and Accordion.Content. The parent owns open-state behavior through context while the product page composes the parts into delivery and order information.")
doc.add_heading("Accessibility work", level=2)
bullet("The main layout uses header, nav, main, and footer landmarks, labelled navigation, and a skip link to the main content.")
bullet("Product images receive descriptive alt text. Form labels are associated with fields, and validation errors are connected with aria-describedby.")
bullet("Visible focus styling applies to interactive controls. The product modal handles Escape, traps Tab focus, and restores focus when closed.")
bullet("A keyboard-only check followed the skip link, mobile navigation, catalogue search, add-to-cart action, cart, protected login redirect, and delivery form. The order form stays disabled until its required fields are valid.")
doc.add_paragraph("Lighthouse 13.9.1 (27 December 2026) on the current local production preview at 412 × 823 px reported 100/100 for accessibility, best practices, SEO, and performance. Fourteen route URLs were checked at 360 px, 768 px, and 1280 px (42 route/width checks); no measured horizontal overflow was found. Modal-open and every interactive state still need a human visual review at all widths.")

# Page 5
page()
doc.add_heading("Tests and submission status", level=1)
doc.add_heading("Automated tests", level=2)
doc.add_paragraph("The command npm test passes 21 tests across 5 files. The suite includes product-filter/sort unit tests, mock API endpoint tests, product-card component tests, modal Escape/focus-trap/focus-return tests, and user-interaction tests for search, product details, cart, registration blur/reset, login feedback, checkout validation/reset, and protected login redirect. npm run build and npm run lint complete successfully. npm audit --offline reports zero known vulnerabilities. Vite prints two non-blocking dependency notices about React Router's use client directive during bundling.")
doc.add_heading("Known limitations and remaining submission work", level=2)
table(["Item", "Current state", "Action before submission"], [
    ("Deployment", "No public demo URL is available.", "Deploy to Netlify, Vercel, or GitHub Pages, or state that the local run is used."),
    ("Repository and Git history", "This workspace is not a Git repository.", "Create/use the pair's shared repository and verify commit, branch, and pull request requirements."),
    ("Team contribution", "Names and task split are not confirmed.", "List both students and the requirements each student implemented."),
    ("Lighthouse", "100/100 accessibility, best practices, SEO, and performance at 412 × 823 px.", "Keep the measured configuration and current report with the submission."),
    ("Keyboard walkthrough", "Core shopping path checked with the keyboard: skip link, mobile menu, search, cart, login redirect, and delivery form.", "For defense, continue through account pages and verify dialogs and focus return."),
    ("Responsive sizes", "Fourteen routes checked at 360 px, 768 px, and 1280 px with no measured horizontal overflow.", "Review modal-open and interactive states, then retest after deployment."),
])
doc.add_heading("Verification summary", level=2)
doc.add_paragraph("The project has a working React storefront and the core technical features required by both supplied specifications. npm install completes, the automated test suite, lint command, and production build pass, npm audit reports zero known vulnerabilities, and Lighthouse reports 100/100 in the measured categories. The items listed above still need completion or confirmation for a full submission, so this report does not claim Git history, pair contribution, a full contrast review, or public deployment that has not been verified.")

doc.save(OUT)
print(OUT)
