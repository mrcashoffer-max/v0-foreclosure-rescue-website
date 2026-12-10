export type OptionCategory = "keep" | "creative" | "sell" | "tax" | "estate"

export type ForeclosureOption = {
  slug: string
  title: string
  category: OptionCategory
  tagline: string
  /** What it is */
  summary: string
  /** Why it may fit */
  bestFor: string[]
  /** Advantages */
  advantages: string[]
  /** Trade-offs */
  considerations: string[]
  /** Suggested next step */
  nextStep: string
  /** Common misconceptions (optional, used for nuanced options like Subject-To) */
  misconceptions?: string[]
}

export const categoryMeta: Record<
  OptionCategory,
  { label: string; description: string }
> = {
  keep: {
    label: "Keep Your Home",
    description:
      "Talk with your mortgage company about catching up or making payments more manageable.",
  },
  creative: {
    label: "Creative & Legal Tools",
    description:
      "Compare costs and risks with an independent professional before making a commitment.",
  },
  sell: {
    label: "Sell & Move Forward",
    description:
      "Compare timing, costs and what might be left after paying debts.",
  },
  tax: {
    label: "Property Tax Solutions",
    description:
      "Ask about county payment plans, possible deferrals and the cost of financing overdue taxes.",
  },
  estate: {
    label: "Inherited & Probate",
    description:
      "If you inherited a home, ask about ownership and deadlines together. A sale may still be scheduled.",
  },
}

export const options: ForeclosureOption[] = [
  {
    slug: "reinstatement",
    title: "Reinstatement",
    category: "keep",
    tagline: "Pay the past-due balance in one lump sum",
    summary:
      "Reinstatement means paying the full amount required to bring your loan current. Ask your servicer for a written quote, deadline and instructions. Confirm any change to the sale in writing.",
    bestFor: [
      "You had a temporary hardship that has now passed",
      "You have access to a lump sum (savings, tax refund, family help)",
      "You want to keep your exact current loan terms",
    ],
    advantages: [
      "May prevent a sale if the servicer accepts the full amount in time",
      "Keeps your original interest rate and loan terms",
      "No long application or approval process",
    ],
    considerations: [
      "Requires the full past-due amount at once",
      "You must request an exact reinstatement quote from your servicer",
      "Fees and attorney costs are added to the balance",
    ],
    nextStep:
      "Call your servicer and request a written reinstatement quote good through a specific date, then confirm how to deliver certified funds.",
  },
  {
    slug: "loan-modification",
    title: "Loan Modification",
    category: "keep",
    tagline: "Permanently change your loan terms",
    summary:
      "Your lender permanently changes the terms of your mortgage — lowering the interest rate, extending the term, or rolling the past-due amount into the balance — to make payments affordable again.",
    bestFor: [
      "Your income dropped but has stabilized at a lower level",
      "You can afford a reduced monthly payment going forward",
      "You want to stay in the home long term",
    ],
    advantages: [
      "Can lower your monthly payment for the long term",
      "Rolls past-due amounts into the loan instead of a lump sum",
      "Lets you keep the home without selling",
    ],
    considerations: [
      "Requires a full financial package and documentation",
      "Approval and processing can take time",
      "May extend how long you pay on the loan",
    ],
    nextStep:
      "Ask your servicer for a loss-mitigation application and begin gathering income and hardship documents right away.",
  },
  {
    slug: "forbearance",
    title: "Forbearance",
    category: "keep",
    tagline: "Temporarily pause or reduce payments",
    summary:
      "Your lender agrees to temporarily reduce or suspend your payments for a set period while you recover from a short-term hardship. Missed amounts are repaid later through a plan.",
    bestFor: [
      "You're facing a short, temporary hardship (job loss, medical event)",
      "You expect your income to recover soon",
      "You need breathing room right now",
    ],
    advantages: [
      "Gives you immediate short-term relief",
      "Pauses collection pressure while you regroup",
      "Can bridge you to a modification or repayment plan",
    ],
    considerations: [
      "Payments are paused, not forgiven — they come due later",
      "You'll need a repayment plan afterward",
      "Best combined with a longer-term plan",
    ],
    nextStep:
      "Contact your servicer's hardship department, explain your situation, and ask what forbearance terms you qualify for and what happens when it ends.",
  },
  {
    slug: "repayment-plan",
    title: "Repayment Plan",
    category: "keep",
    tagline: "Spread the past-due amount over time",
    summary:
      "Instead of one lump sum, you spread the missed payments over several months by adding a portion to each regular payment until the loan is current again.",
    bestFor: [
      "You've resumed your normal income",
      "You can pay a bit more than your normal payment for a while",
      "Your past-due balance is a few months, not years",
    ],
    advantages: [
      "No lump sum required",
      "Keeps your current loan terms intact",
      "A clear, finite path back to current",
    ],
    considerations: [
      "Monthly payments are higher during the plan",
      "Requires consistent on-time payments",
      "Servicer must agree to the schedule",
    ],
    nextStep:
      "Ask your servicer to put a written repayment plan in place, and confirm the exact monthly amount and duration before you agree.",
  },
  {
    slug: "partial-claim",
    title: "FHA Partial Claim",
    category: "creative",
    tagline: "A zero-interest second loan to catch up",
    summary:
      "For FHA-insured loans, HUD advances the funds to bring your mortgage current as a separate, interest-free subordinate loan that you repay when you sell, refinance, or pay off the mortgage.",
    bestFor: [
      "You have an FHA-insured mortgage",
      "You can now make your regular payment but can't cover the arrears",
      "You want to keep the home without changing your first loan",
    ],
    advantages: [
      "Interest-free — no added interest on the amount advanced",
      "Ask when repayment is due, including at sale, refinance or payoff",
      "Leaves your first mortgage terms unchanged",
    ],
    considerations: [
      "Only available on FHA loans",
      "Creates a second lien repaid later",
      "Must meet HUD eligibility requirements",
    ],
    nextStep:
      "Confirm your loan is FHA-insured, then ask your servicer whether you qualify for a partial claim to cover the past-due balance.",
  },
  {
    slug: "subject-to",
    title: "Mortgage Takeover (Subject-To)",
    category: "creative",
    tagline: "A buyer takes over your existing mortgage payments",
    summary:
      "A buyer takes title and agrees to make payments, but the mortgage stays in your name. Ask an independent attorney about missed payments and whether the lender could demand full repayment.",
    bestFor: [
      "You have little or no equity to sell traditionally",
      "You need the payments handled quickly to stop the default",
      "You're ready to move on but can't cover the arrears",
    ],
    advantages: [
      "Can resolve the delinquency without a lump sum from you",
      "Often faster than a traditional sale or modification",
      "May help you avoid a completed foreclosure on your record",
    ],
    considerations: [
      "The loan stays in your name until it's paid off or refinanced",
      "You must deeply trust the buyer to make every payment on time",
      "Requires clear, written agreements and professional guidance",
    ],
    misconceptions: [
      "\"It transfers the loan out of my name\" — it does not; the loan remains yours until refinanced or paid off.",
      "A signed agreement alone doesn’t change your obligations to your lender.",
      "Ask your own attorney what you can do if the buyer misses payments.",
    ],
    nextStep:
      "Only consider this with a reputable buyer and independent legal review. Ask exactly how payments will be verified and what happens if a payment is missed.",
  },
  {
    slug: "chapter-13",
    title: "Chapter 13 Bankruptcy",
    category: "creative",
    tagline: "Explore a court-supervised repayment plan",
    summary:
      "Chapter 13 may pause foreclosure and allow past-due payments to be spread over a court-approved plan. Timing and exceptions matter. Ask a bankruptcy attorney about your specific situation.",
    bestFor: [
      "You have steady income to fund a repayment plan",
      "The auction is imminent and you need to stop it now",
      "You have other debts to reorganize as well",
    ],
    advantages: [
      "A stay may temporarily pause a pending sale",
      "Spreads the arrears over a 3–5 year plan",
      "Can address other debts at the same time",
    ],
    considerations: [
      "A serious legal step with credit impact",
      "Requires an attorney and court oversight",
      "You must keep up with the plan and new payments",
    ],
    nextStep:
      "Speak with a licensed bankruptcy attorney about whether Chapter 13 fits your income and goals before a sale date arrives.",
  },
  {
    slug: "hard-money-refinance",
    title: "Hard-Money / Bridge Refinance",
    category: "creative",
    tagline: "Short-term equity-based financing",
    summary:
      "If you have significant equity but can't qualify for a traditional refinance, a short-term equity-based loan can pay off the arrears and buy time to sell or secure permanent financing.",
    bestFor: [
      "You have strong equity in the home",
      "You need fast funding to stop the sale",
      "You have a clear exit plan (sale or refinance)",
    ],
    advantages: [
      "Funds quickly when time is short",
      "Based on equity, not just credit score",
      "Buys time to sell or refinance on better terms",
    ],
    considerations: [
      "Higher interest and fees than conventional loans",
      "Short repayment window",
      "Needs a solid exit strategy to avoid another default",
    ],
    nextStep:
      "Estimate your equity, then talk to a reputable lender about short-term options — and map out exactly how you'll repay or refinance.",
  },
  {
    slug: "cash-sale",
    title: "Sell to a Cash Buyer",
    category: "sell",
    tagline: "Compare a cash offer with the time available",
    summary:
      "A cash buyer may be able to close quickly. Check whether the price covers the payoff, other liens and costs, and confirm whether closing can happen before the sale date.",
    bestFor: [
      "You have equity but not enough time or money to catch up",
      "You want certainty and speed before the sale date",
      "You're ready to move on from the home",
    ],
    advantages: [
      "A cash purchase may have fewer financing delays",
      "Some buyers accept the home as it is",
      "You may receive proceeds if the price exceeds debts and costs",
    ],
    considerations: [
      "Sale price may be below full retail market value",
      "A signed offer alone doesn’t postpone the auction",
      "Confirm the buyer can truly close on time",
    ],
    nextStep:
      "Compare written offers after costs. Ask for proof of funds and a realistic closing date.",
  },
  {
    slug: "traditional-sale",
    title: "Traditional Market Sale",
    category: "sell",
    tagline: "Compare offers on the open market",
    summary:
      "Listing may bring more buyers. Ask an agent what price and timeline are realistic, including inspections, financing and closing.",
    bestFor: [
      "You have several weeks or more before the auction",
      "The home shows well or needs only minor work",
      "Maximizing equity is your top priority",
    ],
    advantages: [
      "Typically captures the highest sale price",
      "Competing offers may improve your proceeds",
      "A completed sale may help you avoid foreclosure if debts are settled in time",
    ],
    considerations: [
      "Takes longer than a cash sale",
      "May involve showings and minor repairs",
      "Timing must beat the foreclosure sale date",
    ],
    nextStep:
      "Confirm your sale date, then talk with an experienced agent about a realistic timeline and pricing that closes before the auction.",
  },
  {
    slug: "short-sale",
    title: "Short Sale",
    category: "sell",
    tagline: "Sell for less than you owe, with lender approval",
    summary:
      "If your home is worth less than you owe, the lender may agree to a lower sale amount. Ask in writing whether you will owe any remaining balance and how the sale will be reported.",
    bestFor: [
      "You owe more than the home is currently worth",
      "You can't afford the payments long term",
      "You want a less damaging alternative to foreclosure",
    ],
    advantages: [
      "Lets you exit even when you're underwater",
      "May provide an alternative to foreclosure if approved in time",
      "Lender often covers most selling costs",
    ],
    considerations: [
      "Requires lender approval and documentation",
      "Takes longer to negotiate",
      "Possible tax implications on forgiven debt",
    ],
    nextStep:
      "Ask your servicer about their short-sale process and work with an agent experienced in negotiating lender approvals.",
  },
  {
    slug: "sale-leaseback",
    title: "Sale-Leaseback",
    category: "sell",
    tagline: "Sell but stay as a renter",
    summary:
      "Sell the home to an investor to clear the mortgage and access your equity, then lease it back so your family can stay in place while you regroup — sometimes with an option to buy it back later.",
    bestFor: [
      "You want to stop the foreclosure but not move right now",
      "Keeping your children in the same school matters",
      "You need equity now but want to stay in the home",
    ],
    advantages: [
      "Access your equity while staying in the home",
      "Avoids the disruption of moving right away",
      "May include an option to repurchase later",
    ],
    considerations: [
      "You become a tenant with a lease obligation",
      "Buy-back terms must be clearly documented",
      "Work only with reputable, transparent buyers",
    ],
    nextStep:
      "If staying put matters most, ask for the lease terms and any buy-back option in writing, and have them reviewed before you sign.",
  },
  {
    slug: "hud-counseling",
    title: "Free HUD-Approved Counseling",
    category: "keep",
    tagline: "No-cost guidance from a certified counselor",
    summary:
      "A HUD-approved housing counselor reviews your situation at no cost, explains your options in plain language, and can help you communicate with your servicer. It's free, unbiased, and available nationwide.",
    bestFor: [
      "You want free, unbiased guidance before deciding anything",
      "You're not sure where you stand or what to ask",
      "You'd like help talking to your lender or servicer",
    ],
    advantages: [
      "Completely free and independent — no sales pressure",
      "Counselors are certified and accountable to HUD",
      "Available by phone nationwide at 1-888-995-HOPE",
    ],
    considerations: [
      "Counselors advise and guide, but don't lend money",
      "Wait times can vary during busy periods",
      "Best paired with acting on the plan you build together",
    ],
    nextStep:
      "Call the HOPE Hotline at 1-888-995-4673 (1-888-995-HOPE) to be connected with a free HUD-approved counselor in your area.",
  },
  {
    slug: "deed-in-lieu",
    title: "Deed in Lieu of Foreclosure",
    category: "sell",
    tagline: "Hand the deed back to the lender",
    summary:
      "You voluntarily transfer ownership of the home back to the lender to satisfy the debt, avoiding a foreclosure sale. It's an option when selling isn't possible and you're ready to move on.",
    bestFor: [
      "You owe about as much as (or more than) the home is worth",
      "A traditional or short sale isn't practical",
      "You're ready to move on with less credit damage than foreclosure",
    ],
    advantages: [
      "May avoid an auction if the lender agrees in time",
      "Ask for a written release of any remaining debt",
      "May include relocation assistance from some lenders",
    ],
    considerations: [
      "The lender must agree and usually requires the home be listed first",
      "Won't work if there are other liens on the property",
      "Possible tax implications on any forgiven balance",
    ],
    nextStep:
      "Ask your servicer whether they accept a deed in lieu, what conditions apply, and whether any relocation assistance is available.",
  },
  {
    slug: "property-tax-loan",
    title: "Property Tax Loan",
    category: "tax",
    tagline: "A lender pays your taxes; you repay over time",
    summary:
      "A property tax lender may pay overdue taxes in exchange for a loan. Ask your county about payment plans first. Compare total costs and confirm the status of any scheduled sale.",
    bestFor: [
      "Your county taxes are delinquent and penalties are growing",
      "You don't qualify for or can't wait on a county plan",
      "You need the tax debt cleared quickly to stop a tax sale",
    ],
    advantages: [
      "May resolve a delinquent county balance",
      "Fixed, predictable repayment schedule",
      "Approval is based largely on the property, not just credit",
    ],
    considerations: [
      "Adds interest and fees — compare against a county plan first",
      "The tax lien transfers to the lender until repaid",
      "Only work with licensed, reputable tax lenders",
    ],
    nextStep:
      "First ask your county tax office about an installment plan or deferral; if those don't fit, compare quotes from licensed property tax lenders.",
  },
  {
    slug: "tax-payment-plan",
    title: "County Payment Plan or Deferral",
    category: "tax",
    tagline: "Installment agreement or a homestead deferral",
    summary:
      "Many Texas counties allow installment agreements on delinquent property taxes. And Texas homeowners who are 65 or older or disabled can often defer property taxes on their homestead entirely for as long as they live there.",
    bestFor: [
      "You want the lowest-cost way to handle delinquent taxes",
      "You're 65+ or disabled and this is your homestead (deferral)",
      "You can make steady monthly payments to the county",
    ],
    advantages: [
      "Usually far cheaper than a loan — you deal directly with the county",
      "Deferral can pause tax collection entirely for those who qualify",
      "Keeps you in control without a new lender involved",
    ],
    considerations: [
      "Installment terms and eligibility vary by county",
      "Deferral postpones taxes — they accrue and are due later",
      "You must apply and stay in communication with the tax office",
    ],
    nextStep:
      "Call your county tax assessor-collector's office to ask about installment agreements, and — if you're 65+ or disabled — a homestead tax deferral.",
  },
  {
    slug: "probate-heir",
    title: "Probate & Title Resolution",
    category: "estate",
    tagline: "Clear ownership first, then choose your path",
    summary:
      "If you inherited a home, check ownership and any sale deadlines promptly with an attorney. Options depend on title, other heirs and the status of the loan.",
    bestFor: [
      "You inherited a home that's behind on payments or taxes",
      "The title is still in a deceased owner's name",
      "You're unsure what authority you have to act",
    ],
    advantages: [
      "Establishes your legal right to make decisions about the home",
      "Helps clarify who can negotiate or sell",
      "Can help identify documents the servicer needs",
    ],
    considerations: [
      "Probate timelines and requirements vary by situation",
      "May involve other heirs who also have a say",
      "Best handled with a probate or real estate attorney",
    ],
    nextStep:
      "Speak with a probate attorney about establishing clear title, and let the servicer or county know you're an heir working through the estate.",
  },
]

export function getOption(slug: string) {
  return options.find((o) => o.slug === slug)
}

export function optionsByCategory(category: OptionCategory) {
  return options.filter((o) => o.category === category)
}
