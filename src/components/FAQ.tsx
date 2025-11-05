import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

export function FAQ() {
  const faqs = [
    {
      question: "How do I enter the giveaway?",
      answer: "Simply purchase any Adult Edition cooking kit or subscription between October 21 and November 30, 2025. Each purchase automatically enters you into the giveaway. You can also enter without purchase by following our alternate entry method outlined in the official rules."
    },
    {
      question: "Can I get more than one entry?",
      answer: "Yes! Each Adult Edition kit purchase counts as one entry. The more kits you buy, the more chances you have to win. Subscription customers receive one entry per month during the promotion period."
    },
    {
      question: "When will the winner be announced?",
      answer: "The winner will be randomly selected on December 15, 2025, and notified via email within 48 hours. Make sure to check your spam folder! The winner will have 7 days to respond and claim their prize."
    },
    {
      question: "What's included in the Adult Edition kits?",
      answer: "Each Adult Edition kit includes 3 authentic recipe cards, premium spices and seasonings, a drink pairing brochure, shopping list, explorer booklet with cultural information, and step-by-step cooking instructions."
    },
    {
      question: "Can I choose which Margaritaville resort to visit?",
      answer: "Yes! The winner can choose between Margaritaville Island Reserve Riviera Maya (Adults Only) or Margaritaville Island Reserve Riviera Cancun (Family Friendly), subject to availability."
    },
    {
      question: "Is the airfare included?",
      answer: "The prize includes up to $1,000 in airfare credit ($500 per person). You'll receive a credit to book your own flights to the resort of your choice."
    },
    {
      question: "Can I cancel my subscription at any time?",
      answer: "Absolutely! Our subscriptions are flexible and can be paused or cancelled at any time with no penalties. You maintain full control of your subscription."
    },
    {
      question: "Who is eligible to enter?",
      answer: "The giveaway is open to legal U.S. residents who are 18 years of age or older as of the entry date. See our official rules for complete eligibility requirements and restrictions."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-[#FAFAFA] to-white">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl text-[#0E0554] mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600">
              Everything you need to know about the giveaway
            </p>
          </div>

          {/* FAQ Accordion */}
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-white rounded-xl px-6 border border-gray-200 hover:border-[#40BFC1] transition-colors"
              >
                <AccordionTrigger className="text-left text-[#0E0554] hover:text-[#40BFC1] py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* Contact CTA */}
          <div className="mt-12 text-center bg-[#40BFC1]/10 rounded-2xl p-8">
            <h3 className="text-2xl text-[#0E0554] mb-3">
              Still have questions?
            </h3>
            <p className="text-gray-600 mb-4">
              Our team is here to help! Reach out anytime.
            </p>
            <a 
              href="mailto:support@eat2explore.com"
              className="text-[#40BFC1] hover:underline"
            >
              support@eat2explore.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
