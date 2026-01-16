import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
    {
        question: "How do I schedule a property viewing?",
        answer: "You can schedule a viewing by navigating to the property's detail page and clicking the 'Contact Agent' button, or by calling us directly. We'll coordinate with the agent to find a suitable time for you.",
    },
    {
        question: "What are the typical agency fees?",
        answer: "Our agency fees are competitive and align with industry standards in Nigeria. Typically, it's a percentage of the property sale price or rental value. We ensure full transparency on all fees before any commitment is made.",
    },
    {
        question: "Do you offer property management services?",
        answer: "Yes, we offer comprehensive property management services for landlords and investors. This includes tenant screening, rent collection, maintenance, and regular property inspections. Contact us to learn more.",
    },
    {
        question: "Can I list my property on your website?",
        answer: "Absolutely! We are always looking for new properties to add to our portfolio. Please sign up as an agent on our platform to start listing your properties through our easy-to-use dashboard.",
    },
];

export function FaqSection() {
    return (
        <section className="py-16 sm:py-24 bg-background">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold">
                        Frequently Asked Questions
                    </h2>
                    <p className="mt-4 max-w-2xl mx-auto text-muted-foreground text-lg">
                        Have questions? We have answers.
                    </p>
                </div>
                <Accordion type="single" collapsible className="w-full">
                    {faqs.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${index}`}>
                            <AccordionTrigger className="text-lg text-left font-semibold hover:no-underline">
                                {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-base text-muted-foreground">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    );
}
