import { getFaqs } from "@/lib/data";
import FAQAccordion from "./FAQAccordion";

const FAQ = async () => {
  const faqData = await getFaqs();

  return <FAQAccordion faqData={faqData} />;
};

export default FAQ;
