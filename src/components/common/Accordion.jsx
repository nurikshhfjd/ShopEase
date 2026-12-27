import { createContext, useContext, useId, useState } from "react";

const AccordionContext = createContext(null);
const AccordionItemContext = createContext(null);
function useAccordion() { const value = useContext(AccordionContext); if (!value) throw new Error("Accordion parts must be used inside <Accordion>"); return value; }
function AccordionItem({ children }) {
  const id = useId();
  return <AccordionItemContext.Provider value={id}><section className="accordion-item">{children}</section></AccordionItemContext.Provider>;
}
function AccordionTitle({ children }) {
  const id = useContext(AccordionItemContext);
  const { isOpen, toggle } = useAccordion();
  if (!id) throw new Error("Accordion.Title must be inside <Accordion.Item>");
  return <h3 className="accordion-title"><button type="button" aria-expanded={isOpen(id)} aria-controls={`${id}-content`} onClick={() => toggle(id)}>{children}<span aria-hidden="true">{isOpen(id) ? "−" : "+"}</span></button></h3>;
}
function AccordionContent({ children }) {
  const id = useContext(AccordionItemContext);
  const { isOpen } = useAccordion();
  if (!id) throw new Error("Accordion.Content must be inside <Accordion.Item>");
  return isOpen(id) ? <div id={`${id}-content`} className="accordion-content">{children}</div> : null;
}
export default function Accordion({ children, multiple = false }) {
  const [openIds, setOpenIds] = useState([]);
  const isOpen = (id) => openIds.includes(id);
  const toggle = (id) => setOpenIds((current) => {
    if (current.includes(id)) return current.filter((item) => item !== id);
    return multiple ? [...current, id] : [id];
  });
  return <AccordionContext.Provider value={{ isOpen, toggle }}><div className="compound-accordion">{children}</div></AccordionContext.Provider>;
}
Accordion.Item = AccordionItem;
Accordion.Title = AccordionTitle;
Accordion.Content = AccordionContent;
