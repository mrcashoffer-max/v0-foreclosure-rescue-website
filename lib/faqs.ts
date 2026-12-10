export type Faq = {
  question: string
  answer: string
}

export const trustQuestions: Faq[] = [
  {
    question: "How did you get my information?",
    answer: "We use public property records and foreclosure notices to identify homes. Contact information may come from a separate lookup. Ask us about the message you received. You can leave out your loan number and financial details.",
  },
  {
    question: "Are you trying to buy my house?",
    answer: "I’m an investor, and I may offer to buy your home. You can turn down an offer or tell me upfront that you want to stay. You can also use the finder without giving me your contact information.",
  },
  {
    question: "How do you make money?",
    answer: "If I buy a home, I may earn a profit by reselling or renting it. That gives me a financial interest in the price. Get other estimates and compare what you’d keep after costs.",
  },
  {
    question: "Will you charge me anything?",
    answer: "The conversation, guides and calculator are free. If you consider a sale, ask for an itemized breakdown of what you’d pay and what you’d receive before signing.",
  },
  {
    question: "What happens if I decide against selling?",
    answer: "You can end the conversation at any time. Asking a question or using the finder doesn’t commit you to a sale. You can speak with your mortgage company or an independent housing counselor directly.",
  },
  {
    question: "Will you keep contacting me if I say no?",
    answer: "If you want contact to stop, tell us by phone or email, or reply STOP to a text. You don’t need to explain why.",
  },
  {
    question: "Can my own attorney review everything?",
    answer: "Yes. Ask for a copy of any proposed agreement and take it to an independent attorney of your choice. Ask about deadlines, costs and anything you’d still owe.",
  },
]

export const faqs: Faq[] = [
  ...trustQuestions,
  {
    question: "How much time do I have before I lose my home?",
    answer:
      "Timing depends on the loan, the notice and the type of sale. Confirm the date with your mortgage company or taxing authority today. If a sale is scheduled, ask an independent attorney about your deadlines.",
  },
  {
    question: "Can I really stop a foreclosure once it's started?",
    answer:
      "There may still be time. Ask your servicer which options are available, when you must act and how to confirm any postponement. A request for help alone won’t pause an auction.",
  },
  {
    question: "Will I lose all my equity if my home is foreclosed?",
    answer:
      "The outcome depends on the sale price, what you owe and the costs. Ask an independent attorney about any surplus or remaining debt. If you’re comparing offers, subtract your full payoff and other costs first.",
  },
  {
    question: "Is talking to a specialist free? Is there any obligation?",
    answer:
      "Yes, the consultation is completely free and confidential, with no obligation. The goal is simply to help you understand every option available for your specific situation so you can make an informed decision.",
  },
  {
    question: "Do I have to sell my home to get help?",
    answer:
      "Not at all. Many homeowners keep their homes through a loan modification, reinstatement, forbearance, or repayment plan. Selling is just one of several paths, and it's only the right one if keeping the home isn't realistic for your budget.",
  },
  {
    question: "What if I owe more than my home is worth?",
    answer:
      "Ask your mortgage company whether a short sale is possible and what you might still owe. Get any agreement about a remaining balance in writing.",
  },
  {
    question: "How do I avoid foreclosure scams?",
    answer:
      "Never pay large upfront fees, sign over your deed, or make mortgage payments to anyone other than your servicer. Legitimate help — including HUD-approved counselors and reputable local specialists — is transparent and never requires you to give up ownership.",
  },
  {
    question: "What information do you need from me to help?",
    answer:
      "To start, just your name and the best way to reach you. During your consultation, it helps to know roughly how far behind you are, whether you've received any notices, and your goals — whether that's keeping the home or moving on.",
  },
]
