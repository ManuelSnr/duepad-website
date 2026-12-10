export const COMPARE_TAGLINE =
  "Most expense-splitting apps help you figure out who owes what. Duepad helps you manage what happens next month, and the month after that.";

export const COMPARISONS = [
  {
    slug: "splitwise",
    customCover: true,
    competitor: "Splitwise",
    title: "Duepad vs. Splitwise",
    seoTitle: "Duepad vs Splitwise (2026): Honest Comparison for Recurring Bills & Trips | Duepad",
    subtitle:
      "Splitwise is the gold standard for weekend trips and variable roommate tabs. Duepad is built for recurring subscriptions where seats change and shares need to settle before renewal day.",
    metaDescription:
      "Honest comparison of Duepad vs Splitwise. See when Splitwise wins (trips, dinners, multi-payer IOUs) and when Duepad wins (pre-renewal check-ins & Paystack Naira collection).",
    keywords: [
      "Duepad vs Splitwise",
      "Splitwise alternative Nigeria",
      "Splitwise for recurring subscriptions",
      "expense splitting vs subscription management",
      "split monthly bills with friends",
    ],
    publishedIso: "2026-12-01",
    updatedIso: "2026-12-03",
    displayDate: "3 Dec 2026",
    readTime: "6 min read",
    coverAlt:
      "Side-by-side comparison showing Splitwise for trips and variable IOUs versus Duepad for recurring monthly subscriptions and Paystack collection",
    competitorWinsTitle: "Choose Splitwise when...",
    competitorWins: [
      "Five friends are on a weekend trip and everyone is paying for different Ubers, dinners, and groceries.",
      "Flatmates want a running IOU tab that nets out uneven one-off purchases at the end of the month.",
      "You only want to record who owes whom and settle offline in cash or casual transfers.",
    ],
    duepadWinsTitle: "Choose Duepad when...",
    duepadWins: [
      "One organizer's card pays for a recurring family or team subscription every month or year.",
      "You want an automated 'Still in?' check-in 7 days before renewal so drop-outs happen before you're billed.",
      "You want shares collected in Naira via Paystack (including locked USD-to-NGN FX rates) straight to your bank.",
    ],
    tableRows: [
      {
        feature: "Core job",
        duepad: "Recurring shared subscriptions (month after month)",
        other: "Variable shared expenses, trips, and roommate IOUs",
      },
      {
        feature: "Multi-payer trip debt simplification",
        duepad: "Not built for multi-payer travel tabs",
        other: "Excellent ('Simplify debts' across many payers)",
      },
      {
        feature: "Pre-renewal 'Still in?' check-in",
        duepad: "Automated magic-link check-in 7 days before billing",
        other: "Not included (logs expenses after payment)",
      },
      {
        feature: "Automatic split update on opt-out",
        duepad: "Recalculates per-person share before anyone pays",
        other: "Requires manually editing recurring bill splits",
      },
      {
        feature: "Payment collection in Nigeria",
        duepad: "Built-in Paystack bank transfer & card (100% of share to admin)",
        other: "Manual off-app bank transfers & receipt screenshots",
      },
      {
        feature: "USD-to-NGN cycle FX lock",
        duepad: "Included free (locks live FX + card buffer per cycle)",
        other: "Currency conversion requires Splitwise Pro",
      },
      {
        feature: "Encrypted workspace access notes",
        duepad: "Included (visible only to confirmed members)",
        other: "Not included",
      },
      {
        feature: "Free tier limits",
        duepad: "Manage up to 3 active workspaces free, join unlimited",
        other: "Caps daily expense entries on the free plan",
      },
    ],
    bodyHtml: `
      <h2>Two different tools for two different timelines</h2>
      <p>
        Comparing Duepad and Splitwise only makes sense once you separate <strong>past expenses</strong> from <strong>upcoming renewals</strong>. ${COMPARE_TAGLINE}
      </p>
      <p>
        If four friends travel to Accra or Lagos for a wedding, Splitwise shines. Tunde pays for the airport cab, Amaka covers dinner, Chidi books the boat ride, and Splitwise calculates the fewest transfers needed to make everyone whole on Monday. Duepad does not try to do that, and you should keep using Splitwise (or Tricount) for trips.
      </p>

      <h2>Why recurring subscriptions break inside an IOU ledger</h2>
      <figure class="article-figure">
        <img src="/Assets/compare/splitwise-diagram.jpg" alt="Visual comparison showing Duepad's 7-day pre-renewal check-in and upfront Paystack collection on the left versus Splitwise logging IOUs after your card is already charged on the right" width="1200" height="675" loading="lazy" />
        <figcaption>Duepad confirms participation and collects shares before renewal day, while Splitwise logs IOUs after your card has already been charged.</figcaption>
      </figure>
      <p>
        Subscriptions work the opposite way from a group trip. One person holds the billing card on Spotify Family, YouTube Family, Apple One, or Claude Team, and the exact same bill comes back every 30 days. Running that inside an IOU tracker creates three recurring headaches:
      </p>
      <ol>
        <li>
          <strong>IOUs happen after your card was already charged:</strong> A recurring Splitwise entry tells friends what they owe <em>after</em> your money has left your account. If someone stopped using the plan two weeks ago, you find out only when they hesitate to pay you back.
        </li>
        <li>
          <strong>Paper balances don't pay the provider:</strong> Seeing "+₦4,500 owed to you" inside an app does not fund your card on renewal morning. In Nigeria, you still end up copying your 10-digit account number into WhatsApp and matching bank alerts by hand.
        </li>
        <li>
          <strong>No link between payment status and workspace access:</strong> When someone leaves a shared subscription, you need a clear prompt to update seats or shared access notes, something an expense ledger was never designed to track.
        </li>
      </ol>

      <h2>Can you use both?</h2>
      <p>
        Many groups do. Keep Splitwise for one-off trip tabs and spontaneous group dinners where multiple people swipe their cards. Move your ongoing monthly and annual plans (streaming households, cloud storage, Canva Teams, ChatGPT Team) onto Duepad so check-ins, Naira collection, and payouts run on autopilot before every renewal. If you are also evaluating other tools, see our roundup of <a href="/blog/splitwise-alternatives-recurring-expenses">5 Splitwise alternatives for recurring expenses</a>.
      </p>
    `,
    faqs: [
      {
        q: "Is Splitwise better than Duepad for group travel and restaurants?",
        a: "Yes. Splitwise is much better suited for trips, restaurant bills, and households where multiple people pay uneven one-off expenses and want to net out balances at the end.",
      },
      {
        q: "Why switch recurring subscriptions from Splitwise to Duepad?",
        a: "Duepad checks who is still in 7 days before renewal, recalculates the split automatically if someone opts out, locks USD-to-NGN exchange rates for dollar plans, and collects Naira shares directly into your Nigerian bank account via Paystack before your card is charged.",
      },
      {
        q: "Is Duepad free to use?",
        a: "Yes. Duepad's Free plan lets you manage up to 3 active shared workspaces as an admin and join unlimited groups as a member with no monthly subscription fee.",
      },
    ],
  },
  {
    slug: "whatsapp",
    customCover: true,
    competitor: "WhatsApp Groups",
    title: "Duepad vs. WhatsApp Group Chats",
    seoTitle: "Duepad vs WhatsApp Groups for Shared Subscriptions (Honest Comparison) | Duepad",
    subtitle:
      "WhatsApp is unbeatable for everyday banter and quick two-person favours. Once four or six people share a monthly bill, chat threads turn the organizer into a debt collector.",
    metaDescription:
      "Compare managing shared subscriptions in a WhatsApp group vs Duepad. See when a simple chat is enough and when automated check-ins and Paystack links save friendships.",
    keywords: [
      "collect money on WhatsApp Nigeria",
      "WhatsApp group subscription sharing",
      "Duepad vs WhatsApp",
      "stop chasing friends on WhatsApp",
      "manage family plan group Nigeria",
    ],
    publishedIso: "2026-11-28",
    updatedIso: "2026-12-03",
    displayDate: "3 Dec 2026",
    readTime: "5 min read",
    coverAlt:
      "Comparison between casual WhatsApp group chats and Duepad automated pre-renewal check-ins and Paystack collection",
    competitorWinsTitle: "Stick with WhatsApp when...",
    competitorWins: [
      "It is just you and one sibling or partner splitting a single plan with high trust.",
      "You are collecting a one-time contribution (like a birthday gift) that will never repeat next month.",
      "Everyone is already talking in the chat daily and transfers happen within five minutes without reminders.",
    ],
    duepadWinsTitle: "Use Duepad alongside WhatsApp when...",
    duepadWins: [
      "Three to six people share an ongoing monthly or annual plan and messages get buried under daily banter.",
      "You are tired of pasting your bank account number and reconciling PDF transfer screenshots every cycle.",
      "You want neutral automated reminders (plus 1-click WhatsApp nudges only when needed) so you never play bad cop.",
    ],
    tableRows: [
      {
        feature: "Setup friction",
        duepad: "2-minute workspace setup + email invite",
        other: "Zero setup (everyone already has WhatsApp)",
      },
      {
        feature: "Group banter & social coordination",
        duepad: "Not a chat app",
        other: "Unbeatable for daily conversation",
      },
      {
        feature: "Monthly renewal reminders",
        duepad: "Automatic 7 days before every billing cycle",
        other: "Manual (admin has to remember and type it)",
      },
      {
        feature: "Tracking who paid vs. who forgot",
        duepad: "Live paid/pending status per member",
        other: "Scrolling past memes to count PDF receipts",
      },
      {
        feature: "Handling opt-outs cleanly",
        duepad: "Private 1-tap 'Opt out' updates split automatically",
        other: "Awkward public message or silent ghosting",
      },
      {
        feature: "USD-to-NGN rate calculation",
        duepad: "Locked automatically per cycle with FX buffer",
        other: "Manual calculator math every month",
      },
      {
        feature: "Sharing access details safely",
        duepad: "AES-256-GCM encrypted notes for confirmed members only",
        other: "Plaintext messages visible forever in chat history",
      },
    ],
    bodyHtml: `
      <h2>Duepad doesn't replace your WhatsApp group. It rescues it.</h2>
      <p>
        Nobody wants another chat app. Your family group or friend circle on WhatsApp is where life happens, and if two siblings split a ₦2,500 plan seamlessly by standing order, you honestly do not need software in the middle.
      </p>
      <p>
        The trouble starts when a four-to-six-person subscription runs inside an active chat month after month. As we wrote in <a href="/blog/group-chat-active-until-you-asked-for-money">The Group Chat Was Active Until You Asked for Money</a>, mixing social banter with monthly debt collection makes the chat worse and the billing late.
      </p>

      <h2>Where chat threads quietly fail recurring groups</h2>
      <figure class="article-figure">
        <img src="/Assets/compare/whatsapp-diagram.jpg" alt="Visual comparison showing Duepad's live member check-in checklist on the left versus repeated manual payment follow-up bubbles in a WhatsApp group chat on the right" width="1200" height="675" loading="lazy" />
        <figcaption>Duepad tracks confirmed shares and payments automatically in one view instead of burying monthly follow-ups inside a noisy group chat.</figcaption>
      </figure>
      <ul>
        <li>
          <strong>Account numbers scroll out of sight:</strong> Twenty messages about football bury your bank details before half the group opens the app.
        </li>
        <li>
          <strong>Old members keep plaintext access details forever:</strong> Anyone who scrolled back to November 2025 in WhatsApp can still read whatever invite link or PIN was pasted in chat, even if they stopped paying six months ago.
        </li>
        <li>
          <strong>The organizer carries 100% of the awkwardness:</strong> Every follow-up has your face and tone attached to it.
        </li>
      </ul>

      <h2>How Duepad and WhatsApp work together</h2>
      <p>
        ${COMPARE_TAGLINE} Instead of fighting WhatsApp, Duepad pairs with it cleanly: automated check-in emails and Paystack links handle the routine cycles quietly in the background, and if one busy friend still misses their email, Duepad gives you a 1-click pre-filled WhatsApp nudge link with their exact checkout URL ready to send.
      </p>
    `,
    faqs: [
      {
        q: "Do I really need Duepad if my WhatsApp group only has 2 people?",
        a: "Usually not. If two close family members split one Naira bill effortlessly, WhatsApp and a bank standing order work fine. Duepad shines once you have 3+ members, multiple shared plans, or USD-billed subscriptions.",
      },
      {
        q: "Does Duepad send WhatsApp messages or emails?",
        a: "Duepad sends automated pre-renewal check-in and payment follow-up emails, and gives admins 1-click pre-filled WhatsApp share and nudge links whenever you want to drop a quick link in chat.",
      },
      {
        q: "Why shouldn't I keep shared access details pinned in a WhatsApp group?",
        a: "Pinned chat messages stay visible to people who quietly stopped paying months ago. Duepad's encrypted access notes are restricted to active, confirmed members and remind you to rotate access when someone opts out.",
      },
    ],
  },
  {
    slug: "google-sheets",
    customCover: true,
    competitor: "Google Sheets",
    title: "Duepad vs. Google Sheets",
    seoTitle: "Duepad vs Google Sheets for Tracking Shared Subscriptions | Duepad",
    subtitle:
      "Spreadsheets give you infinite flexibility for personal budgets. What a spreadsheet cannot do is email your friends 7 days before renewal or collect Naira into your bank account.",
    metaDescription:
      "Compare tracking shared subscriptions in Google Sheets vs Duepad. See when a custom spreadsheet wins and when automated reminders and Paystack collection save hours.",
    keywords: [
      "shared subscription spreadsheet",
      "Google Sheets vs Duepad",
      "track group payments spreadsheet",
      "subscription tracker template alternative",
      "automate shared bill tracking",
    ],
    publishedIso: "2026-11-22",
    updatedIso: "2026-12-03",
    displayDate: "3 Dec 2026",
    readTime: "5 min read",
    coverAlt:
      "Comparison between manual Google Sheets tracking and Duepad automated renewal check-ins and Paystack payouts",
    competitorWinsTitle: "Choose Google Sheets when...",
    competitorWins: [
      "You are building a personal or household annual budget combining rent, salaries, savings, and solo bills.",
      "You love custom pivot tables, bespoke formulas, or tracking 12-month historical spending charts.",
      "Only one person ever looks at the sheet and no money needs to be collected from other people.",
    ],
    duepadWinsTitle: "Choose Duepad when...",
    duepadWins: [
      "Other real humans need to confirm participation and pay you every month without opening a spreadsheet.",
      "You want automatic email check-ins, live USD-to-NGN FX snapshots, and verified Paystack settlement.",
      "You want downloadable CSV exports for your own records without updating cells manually every Friday.",
    ],
    tableRows: [
      {
        feature: "Custom formulas & full personal budgeting",
        duepad: "Focused strictly on shared subscriptions",
        other: "Unlimited custom formulas, tabs, and charts",
      },
      {
        feature: "Cost",
        duepad: "Free up to 3 managed workspaces (Pro for unlimited)",
        other: "100% free with a Google account",
      },
      {
        feature: "Member experience on mobile",
        duepad: "1-tap magic-link check-in & Paystack checkout",
        other: "Pinching and zooming cells on a phone screen",
      },
      {
        feature: "Automated pre-renewal reminders",
        duepad: "Built-in (7 days before renewal + 1-day follow-up)",
        other: "None unless you maintain custom Apps Script code",
      },
      {
        feature: "Payment verification",
        duepad: "Automatic server-verified Paystack receipts",
        other: "Manual ('Check bank app, then colour cell green')",
      },
      {
        feature: "USD-to-NGN card FX handling",
        duepad: "Locks cycle FX + card buffer automatically",
        other: "GOOGLEFINANCE mid-market rate misses card spreads",
      },
      {
        feature: "Spreadsheet compatibility",
        duepad: "CSV cycle exports on Duepad Pro",
        other: "Native spreadsheet",
      },
    ],
    bodyHtml: `
      <h2>A spreadsheet knows the math. It just can't do the follow-up.</h2>
      <figure class="article-figure">
        <img src="/Assets/compare/google-sheets-diagram.jpg" alt="Visual comparison showing Duepad's automated renewal reminders, payment collection, and renewal management on the left versus a manual Google Sheets spreadsheet grid on the right" width="1200" height="675" loading="lazy" />
        <figcaption>Duepad runs the active renewal loop (reminders, Paystack collection, and cycle updates), while spreadsheets stay passive until you update them manually.</figcaption>
      </figure>
      <p>
        Almost every organized subscription admin starts with a Google Sheet or Notion table: members down Column A, months across Row 1, green cells for paid, yellow cells for pending. If you love spreadsheets for full-picture personal finance, nothing beats them.
      </p>
      <p>
        The catch is that a Google Sheet is passive. Nobody in your Spotify Family or Canva Teams group wakes up on the 24th of the month excited to open a spreadsheet link on their phone to check cell <code>F7</code>. You still end up copying numbers out of the sheet, pasting reminders into WhatsApp, checking your bank alerts, and colouring cells green yourself.
      </p>

      <h2>Why GOOGLEFINANCE() trips up Nigerian USD splits</h2>
      <p>
        Clever spreadsheet builders often use <code>=GOOGLEFINANCE("CURRENCY:USDNGN")</code> to split dollar-billed subscriptions. Two problems bite immediately:
      </p>
      <ul>
        <li><strong>Live cells keep moving mid-week:</strong> Member A opens the sheet on Tuesday and pays ₦11,800; Member B opens it on Friday and sees ₦12,250 because the formula recalculated overnight.</li>
        <li><strong>Mid-market rates ignore card funding spreads:</strong> Google's official currency feed does not include the 10% to 15% spread and cross-border fee charged by virtual USD cards in Nigeria, leaving the admin short every month.</li>
      </ul>

      <h2>Get automation now, keep your CSVs for later</h2>
      <p>
        ${COMPARE_TAGLINE} Let Duepad run the active human loop: sending pre-renewal check-ins, locking one buffered cycle FX rate, verifying Paystack transfers, and generating PDF receipts. Anytime you want raw rows for your annual finance workbook, <a href="/#pricing">Duepad Pro</a> lets you export clean CSV cycle history in one click.
      </p>
    `,
    faqs: [
      {
        q: "When is Google Sheets still better than Duepad?",
        a: "Google Sheets is better when you want a complete personal finance dashboard covering rent, groceries, income, investments, and solo subscriptions with custom formulas, where you aren't collecting recurring shares from other people.",
      },
      {
        q: "Can I export my Duepad payment history into Google Sheets or Excel?",
        a: "Yes. Duepad Pro includes one-click CSV data exports for your subscription cycles so you can drop verified payment history straight into Google Sheets or Excel anytime.",
      },
      {
        q: "Why does Duepad lock exchange rates instead of updating live like a spreadsheet formula?",
        a: "Locking one buffered USD-to-NGN rate when the renewal cycle opens ensures every confirmed member pays the exact same Naira share during that collection window.",
      },
    ],
  },
  {
    slug: "spliiit",
    customCover: true,
    competitor: "Spliiit",
    title: "Duepad vs. Spliiit",
    seoTitle: "Duepad vs Spliiit (2026): Private Manager vs. Co-Subscription Marketplace | Duepad",
    subtitle:
      "Spliiit is a popular European marketplace for filling empty family-plan slots with strangers. Duepad is a private shared subscription manager built for real households, friends, and teams, especially in Nigeria.",
    metaDescription:
      "Compare Duepad vs Spliiit for shared subscriptions. See when Spliiit's public marketplace wins vs. when Duepad's private check-ins and Paystack Naira splits fit better.",
    keywords: [
      "Duepad vs Spliiit",
      "Spliiit alternative",
      "Spliiit alternative Nigeria",
      "shared subscription manager",
      "private subscription sharing vs marketplace",
    ],
    publishedIso: "2026-12-10",
    updatedIso: "2026-12-10",
    displayDate: "10 Dec 2026",
    readTime: "6 min read",
    coverAlt:
      "Side-by-side comparison showing Duepad for private family and team subscription management versus Spliiit for public European co-subscription sharing",
    competitorWinsTitle: "Choose Spliiit when...",
    competitorWins: [
      "You live in Europe or the UK and want a public marketplace to find strangers to fill empty seats on a multi-user plan.",
      "You want to browse and join someone else's existing European subscription in EUR or GBP via card auto-billing.",
      "You don't already have a friend group, household, or team to split a plan with.",
    ],
    duepadWinsTitle: "Choose Duepad when...",
    duepadWins: [
      "You already share subscriptions with your real family, friends, or small team and want a private shared subscription manager.",
      "You want to stay compliant with provider household and team rules rather than sharing logins with strangers.",
      "You pay or collect in Nigeria (NGN bank transfers/cards via Paystack, plus locked USD-to-NGN FX rates for dollar-billed tools).",
    ],
    tableRows: [
      {
        feature: "Core model",
        duepad: "Private shared subscription manager for people you know",
        other: "Public co-subscription marketplace (+ private links)",
      },
      {
        feature: "Finding strangers to fill empty seats",
        duepad: "Not offered (invite-only for your real group)",
        other: "Core feature (public catalog of open slots)",
      },
      {
        feature: "Provider Terms & household compliance",
        duepad: "Designed for legitimate household, family & team groups",
        other: "Public sharing with strangers often conflicts with household rules",
      },
      {
        feature: "Pre-renewal 'Still in?' check-in",
        duepad: "Automated magic-link check-in 7 days before billing",
        other: "Auto-charges co-subscribers until they manually leave",
      },
      {
        feature: "Automatic split recalculation on opt-out",
        duepad: "Recalculates remaining members' share before renewal",
        other: "Fixed per-seat listing price; empty seat stays unpaid until refilled",
      },
      {
        feature: "Payment rails & Nigeria support",
        duepad: "Native Paystack NGN bank transfer & card (100% of share to admin)",
        other: "Built around European EUR/GBP cards & SEPA payouts",
      },
      {
        feature: "USD-to-NGN cycle FX lock",
        duepad: "Included free (locks live FX + card buffer per cycle)",
        other: "Not built for Naira or USD-to-NGN card spreads",
      },
      {
        feature: "Platform fees",
        duepad: "Free up to 3 workspaces for admins; Duepad checkout fee capped at ₦150 + Paystack fee (reducible via credits)",
        other: "Co-subscribers pay 5% + €0.99/mo; public owners pay 25% (max €1) first-month fee",
      },
    ],
    bodyHtml: `
      <h2>Private group manager vs. public seat marketplace</h2>
      <p>
        People searching for a <a href="/">shared subscription manager</a> usually land on two very different categories of software: <strong>public co-subscription marketplaces</strong> like Spliiit and Together Price, or <strong>private group managers</strong> like Duepad.
      </p>
      <p>
        Spliiit is built first and foremost as a matchmaking marketplace in Europe. If you have a French or UK family plan with three empty slots and nobody in your circle wants them, Spliiit lets strangers discover your listing, pay by card in euros, and claim a seat. That is genuinely useful if you are trying to monetize unused seats with people you don't know, and Duepad does not offer a public marketplace at all.
      </p>

      <h2>Why private groups run into friction on public marketplaces</h2>
      <figure class="article-figure">
        <img src="/Assets/compare/spliiit-diagram.jpg" alt="Visual comparison showing Duepad's invite-only private group model with NGN Paystack payouts on the left versus Spliiit's public European seat marketplace with EUR SEPA payouts and 5% + €0.99 joiner fees on the right" width="1200" height="675" loading="lazy" />
        <figcaption>Duepad is built for private invite-only groups settling in Naira via Paystack, while Spliiit is built around public European seats in EUR/GBP.</figcaption>
      </figure>
      <p>
        If you are already splitting Spotify Family, YouTube Family, Apple One, Canva Teams, or ChatGPT Team with your siblings, roommates, or studio teammates, a public marketplace solves the wrong problem and introduces three real headaches:
      </p>
      <ol>
        <li>
          <strong>Household and Terms-of-Service risk:</strong> Streaming providers like Netflix, Spotify, and YouTube have tightened household verification aggressively (see our <a href="/blog/netflix-sharing-guide">Netflix sharing rules guide</a>). Sharing with strangers on a public marketplace increases the risk of verification lockouts and account flags, whereas private coordination keeps sharing inside your legitimate circle.
        </li>
        <li>
          <strong>Currency and payout mismatch in Nigeria:</strong> Spliiit is built around European cards and SEPA bank withdrawals. For Nigerian organizers paying USD cards or local Naira plans, it doesn't solve Paystack bank transfers, Naira settlements, or <a href="/blog/split-usd-subscriptions-in-naira">locking buffered USD-to-NGN exchange rates</a>.
        </li>
        <li>
          <strong>No flexible pre-renewal check-ins:</strong> In a real friend or team group, people occasionally pause a tool for a month. On a fixed-seat marketplace, an empty seat just goes uncollected. On Duepad, everyone gets a 1-tap "Still in?" check-in before renewal so the split recalculates cleanly across confirmed members before your card is charged.
        </li>
      </ol>

      <h2>The honest verdict</h2>
      <p>
        Use <strong>Spliiit</strong> if you are in Europe and specifically want to join or list open seats with strangers on a public marketplace. Use <a href="/">Duepad</a> if you already have a trusted household, friend circle, or team and want automated check-ins, fair split recalculation, encrypted access notes, and direct Paystack Naira collection without chasing anyone. For a broader look at all options, read our <a href="/blog/best-apps-for-shared-subscriptions">7 best apps for managing shared subscriptions</a>.
      </p>
    `,
    faqs: [
      {
        q: "Does Duepad let me share subscriptions with strangers like Spliiit?",
        a: "No. Duepad is strictly a private, invite-only shared subscription manager for your real household, family, friends, or team. We do not operate a public seat marketplace or resell subscriptions.",
      },
      {
        q: "Does Spliiit work with Nigerian bank accounts and Naira?",
        a: "Spliiit is designed primarily for European currencies (EUR/GBP) and SEPA payouts. Duepad is built natively around Paystack Naira bank transfers and cards, routing 100% of each confirmed share to the organizer's Nigerian bank account.",
      },
      {
        q: "How do Spliiit's fees compare to Duepad?",
        a: "On Spliiit, co-subscribers pay a 5% + €0.99 monthly commission and public plan owners pay a first-month connection fee (25%, capped at €1). On Duepad, admins manage up to 3 workspaces free and receive 100% of every share, while members pay standard Paystack fees plus Duepad's fee capped at ₦150 (reducible with Early-bird credits on Pro).",
      },
    ],
  },
  {
    slug: "subtracker",
    customCover: true,
    competitor: "SubTracker",
    title: "Duepad vs. SubTracker",
    seoTitle: "Duepad vs SubTracker (2026): Tracking Subscriptions vs. Collecting Shares | Duepad",
    subtitle:
      "SubTracker is a clean, privacy-first tracker for seeing all your solo and household bills in one dashboard. Duepad goes a step further by running group check-ins, recalculating splits, and collecting payments before renewal.",
    metaDescription:
      "Honest comparison of Duepad vs SubTracker. See when SubTracker's privacy-first subscription tracker wins vs. when Duepad's group check-ins and payment collection win.",
    keywords: [
      "Duepad vs SubTracker",
      "SubTracker alternative",
      "shared subscription manager",
      "SubTracker family plan vs Duepad",
      "shared subscription tracker with payments",
    ],
    publishedIso: "2026-12-10",
    updatedIso: "2026-12-10",
    displayDate: "10 Dec 2026",
    readTime: "6 min read",
    coverAlt:
      "Side-by-side comparison showing Duepad for automated group check-ins and payment collection versus SubTracker for privacy-first subscription tracking",
    competitorWinsTitle: "Choose SubTracker when...",
    competitorWins: [
      "Your main goal is auditing all your personal subscriptions (180+ pre-loaded services) without linking a bank account.",
      "You want calendar sync, yearly spend analytics, and price-hike alerts across 25+ currencies for your own budget.",
      "Your household already pays from one joint bank account and only needs visibility to spot duplicate plans.",
    ],
    duepadWinsTitle: "Choose Duepad when...",
    duepadWins: [
      "Multiple people owe you a monthly share and you actually need to collect their money before renewal day.",
      "You want automated 'Still in?' check-ins that recalculate everyone's split automatically if a member opts out.",
      "You want built-in Paystack Naira collection, locked USD-to-NGN cycle FX rates, and encrypted workspace access notes.",
    ],
    tableRows: [
      {
        feature: "Core job",
        duepad: "Group coordination, pre-renewal check-ins & payment collection",
        other: "Privacy-first personal & household subscription visibility",
      },
      {
        feature: "Solo subscription auditing & spend charts",
        duepad: "Focused specifically on shared group plans",
        other: "Excellent (unlimited free tracking, 180+ templates, calendar sync)",
      },
      {
        feature: "Shared group workspaces",
        duepad: "Free up to 3 managed workspaces (unlimited on Pro)",
        other: "Requires Family Plan ($9.90/mo or $79/yr, up to 10 members)",
      },
      {
        feature: "Pre-renewal 'Still in?' member check-ins",
        duepad: "Automated magic-link poll 7 days before billing",
        other: "Renewal alerts for the owner, no group opt-in/opt-out poll",
      },
      {
        feature: "Auto-recalculating splits on opt-out",
        duepad: "Updates per-person share instantly before payment",
        other: "Manual updates only",
      },
      {
        feature: "Built-in payment collection",
        duepad: "Paystack bank transfer & card (100% of share to admin bank)",
        other: "No payment collection (tracking only)",
      },
      {
        feature: "USD-to-NGN cycle FX lock",
        duepad: "Included free (locks cycle FX + card funding buffer)",
        other: "Multi-currency display (25+ currencies), no local collection",
      },
      {
        feature: "Encrypted access notes",
        duepad: "AES-256-GCM encrypted notes for confirmed members only",
        other: "Document attachments on Plus/Family, not confirmation-gated",
      },
    ],
    bodyHtml: `
      <h2>Visibility vs. collection: the real difference</h2>
      <p>
        Both SubTracker and Duepad show up when people search for a <a href="/">shared subscription manager</a>, because both help you stay on top of recurring bills without connecting invasive bank-scraping tools. The difference is what happens <em>after</em> the renewal reminder fires.
      </p>
      <p>
        SubTracker is built like a clean personal finance cockpit. Its free plan lets you log unlimited solo subscriptions, sync them to your calendar, and see your annual spend at a glance. If you upgrade to its Family Plan ($9.90/month), up to 10 household members can share one dashboard to expose duplicate iCloud or streaming bills. If you and your partner already pay everything from a shared joint account and simply want a clean tracker, SubTracker is a genuinely great tool.
      </p>

      <h2>Where a tracker stops short for group organizers</h2>
      <figure class="article-figure">
        <img src="/Assets/compare/subtracker-diagram.jpg" alt="Visual comparison showing Duepad's group check-ins and Paystack payment collection on the left versus SubTracker's read-only renewal alert and $9.90/month Family tracking plan on the right" width="1200" height="675" loading="lazy" />
        <figcaption>SubTracker alerts you when a renewal is coming, while Duepad handles the member check-ins and collects confirmed shares via Paystack.</figcaption>
      </figure>
      <p>
        The moment you are the unpaid admin fronting a Spotify Family, Netflix Extra Member, Canva Teams, or Claude Team plan for friends or teammates who each have their own bank accounts, a tracker only solves half the problem:
      </p>
      <ul>
        <li>
          <strong>Reminders without replies still leave you guessing:</strong> Knowing that Netflix renews in 5 days doesn't tell you whether Tunde and Lara are still in for next month. You still have to ask in WhatsApp.
        </li>
        <li>
          <strong>A dashboard doesn't move money:</strong> SubTracker is strictly read-only on payments. You still have to paste your account number, chase late transfers, and check bank alerts by hand, which is the exact loop we unpacked in <a href="/blog/the-unpaid-admin-problem">The Unpaid Admin Problem</a>.
        </li>
        <li>
          <strong>Dollar-billed tracker fees add up for small groups:</strong> SubTracker's shared Family tier starts at $9.90/month (~₦15,000+/month), which can cost more than the Naira subscriptions your group is trying to split. Duepad lets admins manage up to 3 active shared subscriptions completely free, with Duepad Pro at ₦2,500/month for unlimited workspaces.
        </li>
      </ul>

      <h2>Can they complement each other?</h2>
      <p>
        Yes. Use <strong>SubTracker</strong> if you want a personal, no-bank-login ledger of every solo bill in your life (gym, domain renewals, phone plan, insurance). Use <a href="/">Duepad</a> for the subscriptions you share with other people, so check-ins, dynamic split recalculation, USD-to-NGN FX locking, and Paystack settlement happen automatically before your card gets charged.
      </p>
    `,
    faqs: [
      {
        q: "Does SubTracker collect money from group members like Duepad?",
        a: "No. SubTracker is a privacy-first tracking dashboard that shows renewal dates, spending totals, and household overlaps, but it does not process or collect payments between members. Duepad collects confirmed shares via Paystack and routes 100% of each share to the admin's bank account.",
      },
      {
        q: "Is Duepad cheaper than SubTracker for shared family or team plans?",
        a: "For shared groups, yes. SubTracker requires its Family Plan ($9.90/month or $79/year) for multi-member shared workspaces, whereas Duepad lets admins manage up to 3 active shared subscriptions for free (and unlimited workspaces on Duepad Pro at ₦2,500/month).",
      },
      {
        q: "Which tool is better if I only want to track my own personal subscriptions?",
        a: "SubTracker is better for solo subscription tracking. It offers unlimited free personal tracking, 180+ pre-loaded service templates, and calendar sync, while Duepad is purpose-built for subscriptions shared across a group.",
      },
    ],
  },
  {
    slug: "subify",
    customCover: true,
    competitor: "Subify",
    title: "Duepad vs. Subify",
    seoTitle: "Duepad vs Subify (2026): Private Manager vs. Subscription Marketplace | Duepad",
    subtitle:
      "Both platforms help Nigerians lower the cost of digital subscriptions. But finding strangers to share with and managing the friends, family, or team you already share with are two completely different jobs.",
    metaDescription:
      "Honest comparison of Duepad vs Subify in Nigeria. Compare subscription marketplace discovery (20% host fee) vs private shared subscription management with Paystack.",
    keywords: [
      "Duepad vs Subify",
      "Subify alternative Nigeria",
      "shared subscription management",
      "shared subscription manager",
      "Subify vs Duepad pricing",
    ],
    publishedIso: "2026-12-10",
    updatedIso: "2026-12-10",
    displayDate: "10 Dec 2026",
    readTime: "6 min read",
    coverAlt:
      "Side-by-side comparison showing Duepad for private shared subscription management versus Subify for marketplace slot discovery and hosting in Nigeria",
    competitorWinsTitle: "Choose Subify when...",
    competitorWins: [
      "You don't have a group yet and want a marketplace to discover open subscription slots or find strangers to share with.",
      "You have unused seats on an eligible plan and want a hosting platform to list those slots and connect with paying members.",
      "You also want general non-subscription expense splitting inside a marketplace-oriented app.",
    ],
    duepadWinsTitle: "Choose Duepad when...",
    duepadWins: [
      "You already share subscriptions with friends, family, or teammates and want a private shared subscription manager, not a public marketplace.",
      "You want to keep 100% of every contribution (no 20% host commission) with Paystack settlement straight to your Nigerian bank account.",
      "You want pre-renewal 'Still in?' check-ins, automatic split recalculation on opt-outs, locked USD-to-NGN FX rates, and encrypted access notes.",
    ],
    tableRows: [
      {
        feature: "Primary focus",
        duepad: "Private shared subscription management for existing groups",
        other: "Subscription-sharing marketplace & slot hosting",
      },
      {
        feature: "Discover groups / list public slots",
        duepad: "No (invite-only for people you already know)",
        other: "Yes (browse open pools or list unused seats)",
      },
      {
        feature: "Organizer earnings & commission",
        duepad: "Admin keeps 100% of every share (no host commission)",
        other: "Advertises a 20% platform fee on host earnings",
      },
      {
        feature: "Checkout & platform fees",
        duepad: "Paystack fee + Duepad fee capped at ₦150 (reducible via credits)",
        other: "Marketplace listing pricing + 20% host commission",
      },
      {
        feature: "Pre-renewal 'Still in?' check-ins",
        duepad: "Automated magic-link check-in before every billing cycle",
        other: "Automated billing; unpaid members removed so slots reopen",
      },
      {
        feature: "Dynamic splits & cycle lock",
        duepad: "Recalculates shares on opt-out, then locks shares once collection opens",
        other: "Fixed per-slot marketplace listing price",
      },
      {
        feature: "USD-to-NGN cycle FX pricing",
        duepad: "Built-in (locks live FX rate + card buffer per renewal cycle)",
        other: "Marketplace-focused (Naira slot listings)",
      },
      {
        feature: "Payment rails & manual tracking",
        duepad: "Paystack bank transfer/card + manual off-platform tracking",
        other: "KoraPay and Flutterwave",
      },
      {
        feature: "Encrypted workspace access notes",
        duepad: "AES-256-GCM encrypted notes for confirmed members only",
        other: "Marketplace hosting flow",
      },
    ],
    bodyHtml: `
      <h2>The short answer: same goal, different problems</h2>
      <p>
        <strong>Subify</strong> is a Nigerian subscription-sharing marketplace built to help people discover open groups and help hosts fill unused seats. <strong>Duepad</strong> is a private <a href="/">shared subscription manager</a> built for organizers who already have a group (family, friends, or a small team) and want to confirm who is still in, calculate fair splits, and collect shares via Paystack before renewal day.
      </p>
      <p>
        If your biggest problem is <em>finding</em> people to split a plan with, Subify is built for discovery. If you already have a group and are tired of chasing transfers in WhatsApp every month, Duepad is built specifically for that recurring responsibility.
      </p>

      <h2>Pricing &amp; organizer receipts: the ₦10,500 example</h2>
      <figure class="article-figure">
        <img src="/Assets/compare/subify-diagram.jpg" alt="Visual comparison of organizer payouts on ₦10,500 collected: Duepad settles ₦10,500 with ₦0 host fee versus Subify settling ₦8,400 after its 20% marketplace commission" width="1200" height="675" loading="lazy" />
        <figcaption>Organizer receipts on ₦10,500 in group shares: ₦10,500 on Duepad (0% host commission) vs. ₦8,400 on Subify after its 20% marketplace fee.</figcaption>
      </figure>
      <p>
        Because the two platforms solve different jobs, their fee models work very differently. On Duepad, admins manage up to 3 active shared subscriptions free (or unlimited on <a href="/#pricing">Duepad Pro</a> at ₦2,500/month) and receive <strong>100% of every member's share</strong>. Contributors pay a transparent checkout fee combining Paystack's standard local fee with Duepad's fee <strong>capped at ₦150</strong> (reducible with fee credits).
      </p>
      <p>
        Subify advertises a <strong>20% platform fee on host earnings</strong>, which makes sense when you are paying a marketplace to find strangers and keep empty seats occupied, but becomes expensive fast if you are only splitting with friends you already know.
      </p>
      <p>
        Take a real example: <strong>three members contributing ₦3,500 each (₦10,500 total)</strong> toward an eligible shared subscription:
      </p>
      <ul>
        <li><strong>On Duepad:</strong> The organizer receives the full <strong>₦10,500</strong> straight to their Nigerian bank account via Paystack (members pay checkout fees separately, with Duepad's cut capped at ₦150).</li>
        <li><strong>On Subify:</strong> After the advertised 20% marketplace commission, host receipts come to <strong>₦8,400</strong> (a <strong>₦2,100 difference</strong> on every single billing cycle).</li>
      </ul>
      <p>
        That gap isn't a flaw in Subify; it's the cost of marketplace discovery. The takeaway is simply about fit: don't pay a 20% discovery commission to collect money from people who are already in your contacts.
      </p>

      <h2>How renewals work when someone drops out</h2>
      <p>
        Managing a shared subscription gets messy when plans renew: people pause for a month, prices change, and transfers trickle in late. On Subify, automated billing removes non-paying members so their slot can be relisted to the marketplace.
      </p>
      <p>
        On Duepad, renewal management is designed around keeping an existing circle aligned before your card gets charged:
      </p>
      <ol>
        <li><strong>Pre-renewal check-in:</strong> Everyone receives a 1-tap "Still in?" email before billing day.</li>
        <li><strong>Automatic recalculation:</strong> Suppose four friends split an eligible ₦12,000 plan (₦3,000 each). If one person opts out before collection opens, Duepad recalculates the remaining three shares to <strong>₦4,000 each</strong> automatically.</li>
        <li><strong>Locked cycle shares:</strong> Once collection opens, confirmed shares and <a href="/blog/split-usd-subscriptions-in-naira">USD-to-NGN cycle FX rates</a> stay locked so late changes don't scramble everyone else's payment.</li>
        <li><strong>Collect or record manually:</strong> Members pay in seconds via Paystack (or you can log off-platform transfers manually), and then you renew with the provider as usual.</li>
      </ol>

      <h2>Payments, privacy &amp; provider sharing rules</h2>
      <p>
        Both platforms rely on established Nigerian payment infrastructure: Duepad processes contributions through <strong>Paystack</strong>, while Subify advertises <strong>KoraPay and Flutterwave</strong>. Because Duepad is invite-only, your group stays private and shared access notes are stored with AES-256-GCM encryption visible only to confirmed members.
      </p>
      <p>
        <strong>Important compliance note:</strong> Neither Duepad nor Subify overrides a subscription provider's household restrictions, team licensing terms, or account-sharing policies (for example, see our <a href="/blog/netflix-sharing-guide">Netflix Nigeria sharing rules guide</a>). Always share plans only with people who are eligible under the provider's terms.
      </p>

      <h2>The honest verdict</h2>
      <p>
        Duepad and Subify aren't direct one-to-one replacements. Use <strong>Subify</strong> when you want a public marketplace to join an open pool or fill empty seats with new people. Use <a href="/">Duepad</a> when you already have a household, friend circle, or team and want automated check-ins, fair splits, USD-to-NGN FX protection, and 100% of every share settled cleanly before renewal. Want to compare more tools? Read our <a href="/blog/best-apps-for-shared-subscriptions">7 best apps for managing shared subscriptions</a>.
      </p>
      <p style="font-size: 13px; color: var(--muted2); margin-top: 2rem;">
        <em>Pricing and features reflect publicly available information as of December 2026 and may change.</em>
      </p>
    `,
    faqs: [
      {
        q: "Is Duepad a Subify alternative in Nigeria?",
        a: "Yes, for organizers who already have a group of friends, family, or teammates and want to manage check-ins, fair splits, and Paystack collection. Unlike Subify, Duepad does not operate a public marketplace to match strangers into open slots.",
      },
      {
        q: "Can I use Duepad to find strangers to share subscription slots with?",
        a: "No. Duepad is strictly a private, invite-only shared subscription manager for people you already know. If you want to browse public pools or list empty seats to strangers, a marketplace like Subify is built for that.",
      },
      {
        q: "How do Duepad and Subify fees compare?",
        a: "Subify advertises a 20% platform fee on host earnings (for example, ₦2,100 on ₦10,500 collected). On Duepad, organizers keep 100% of every share and can manage up to 3 active workspaces free, while members pay standard Paystack fees plus Duepad's fee capped at ₦150 (reducible with fee credits).",
      },
      {
        q: "Does Duepad pay Netflix, Spotify, or ChatGPT directly?",
        a: "No. Duepad collects and tracks confirmed member contributions and routes 100% of each share to the organizer's Nigerian bank account via Paystack. The organizer pays the subscription provider directly as usual.",
      },
      {
        q: "Can I use Duepad without collecting online payments?",
        a: "Yes. Alongside built-in Paystack checkout, Duepad supports manual tracking so you can record contributions collected outside the platform while still keeping check-ins and split records organized.",
      },
      {
        q: "Which platform is better for USD-billed subscriptions in Nigeria?",
        a: "Duepad is built specifically for USD-to-NGN shared subscriptions like ChatGPT Team, Claude Team, and Canva Teams, locking a buffered cycle exchange rate before anyone pays so the organizer doesn't lose money to card FX spreads.",
      },
    ],
  },
  {
    slug: "subby",
    customCover: true,
    competitor: "Subby",
    title: "Duepad vs. Subby",
    seoTitle: "Duepad vs Subby (2026): Shared Subscription Manager vs. Recurring Payments | Duepad",
    subtitle:
      "Subby is a broader recurring payments platform for personal bills, utilities, and business customer billing in Nigeria. Duepad is built strictly for the people, check-ins, and fair splits behind shared subscriptions.",
    metaDescription:
      "Honest comparison of Duepad vs Subby in Nigeria. Compare private shared subscription management (check-ins, fair splits, Paystack) vs Subby's bills wallet & business billing.",
    keywords: [
      "Duepad vs Subby",
      "Subby alternative Nigeria",
      "shared subscription management Nigeria",
      "shared subscription manager",
      "Subby vs Duepad pricing",
    ],
    publishedIso: "2026-12-10",
    updatedIso: "2026-12-10",
    displayDate: "10 Dec 2026",
    readTime: "6 min read",
    coverAlt:
      "Side-by-side comparison showing Duepad for private shared subscription management versus Subby for broader recurring bills, utilities, and business billing in Nigeria",
    competitorWinsTitle: "Choose Subby when...",
    competitorWins: [
      "You want an all-in-one consumer mobile app (iOS/Android) with a digital wallet for utilities, airtime, data, and general household bills.",
      "You want to discover available shared plans inside a consumer app rather than bringing your own group.",
      "You run a business collecting recurring revenue from customers and need automated mandates, payment retries, and a developer billing API.",
    ],
    duepadWinsTitle: "Choose Duepad when...",
    duepadWins: [
      "You already share subscriptions with friends, family, or an eligible team and want a dedicated private shared subscription manager.",
      "You want automated pre-renewal 'Still in?' check-ins that recalculate shares cleanly when someone opts out before billing day.",
      "You want locked USD-to-NGN cycle FX rates, Paystack settlement (100% of shares to the organizer, Duepad fee capped at ₦150), and encrypted access notes.",
    ],
    tableRows: [
      {
        feature: "Primary focus",
        duepad: "Private shared subscription management for existing groups",
        other: "Broader recurring payments, utility bills & business billing",
      },
      {
        feature: "Pre-renewal 'Still in?' check-ins",
        duepad: "Automated magic-link check-in before every billing cycle",
        other: "Bill & payment reminders (consumer & business)",
      },
      {
        feature: "Dynamic fair splits & cycle lock",
        duepad: "Recalculates shares on opt-out, then locks shares once collection opens",
        other: "Shared bill splitting for rent, internet & utilities",
      },
      {
        feature: "USD-to-NGN cycle FX pricing",
        duepad: "Built-in (locks live FX rate + card buffer per renewal cycle)",
        other: "Naira-focused bill & subscription payments",
      },
      {
        feature: "Encrypted workspace access notes",
        duepad: "AES-256-GCM encrypted notes for confirmed members only",
        other: "Focused on payments & billing rather than access notes",
      },
      {
        feature: "Payment collection & manual tracking",
        duepad: "Paystack bank transfer/card (Duepad fee capped at ₦150) + manual tracking",
        other: "Consumer wallet, bill payments & business recurring mandates",
      },
      {
        feature: "Utility bills, airtime & digital wallet",
        duepad: "No (focused strictly on shared subscriptions)",
        other: "Yes (utilities, airtime, data & consumer wallet)",
      },
      {
        feature: "Subscription discovery",
        duepad: "No (invite-only for people you already know)",
        other: "Yes (discover shared plans)",
      },
      {
        feature: "Business billing API & payment retries",
        duepad: "No (built for groups & teams, not merchant billing)",
        other: "Yes (Subby Business mandates, retries & developer API)",
      },
      {
        feature: "Platform & pricing",
        duepad: "Web app: Free (up to 3 managed plans) or Pro ₦2,500/mo",
        other: "iOS/Android consumer app + Business plans from ₦5,000/mo",
      },
    ],
    bodyHtml: `
      <h2>The short answer: two platforms, different priorities</h2>
      <p>
        <strong>Subby</strong> is a broad recurring payments platform in Nigeria serving both consumers (bill tracking, household expense splits, airtime/data/utilities, and a digital wallet) and businesses (recurring customer mandates, payment retries, and a developer API). <strong>Duepad</strong> is a focused <a href="/">shared subscription manager</a> built strictly around one job: coordinating the people, pre-renewal check-ins, fair splits, and Paystack collections behind shared subscriptions you already run with friends, family, or a small team.
      </p>
      <p>
        If you want a mobile wallet for utilities or recurring billing infrastructure for customers, Subby is worth exploring. If you are the person stuck asking <em>"who's still in?"</em> and chasing monthly shares before Spotify, Netflix, Canva, or ChatGPT hits your card, Duepad is purpose-built for that workflow.
      </p>

      <h2>Sharing a collective expense vs. collecting recurring revenue</h2>
      <figure class="article-figure">
        <img src="/Assets/compare/subby-diagram.jpg" alt="Visual comparison showing Duepad's automatic group split recalculation (4 members at ₦3,000 adjusting to 3 members at ₦4,000 when someone opts out) versus Subby's broader utilities, digital wallet, and business billing API stack" width="1200" height="675" loading="lazy" />
        <figcaption>Duepad is built around collective group splits that adjust when members opt out, while Subby covers utilities, wallets, and merchant billing APIs.</figcaption>
      </figure>
      <p>
        Recurring payments look similar on the surface, but sharing a subscription with friends works very differently from billing customers:
      </p>
      <ul>
        <li><strong>When a business customer cancels (Subby Business):</strong> The business loses one customer's revenue, while every other customer's price stays the same.</li>
        <li><strong>When a friend drops out of a shared subscription (Duepad):</strong> Everyone else's per-person share changes, and the organizer's card is still about to be charged the full plan price unless the group aligns beforehand.</li>
      </ul>
      <p>
        That collective dependency is why Duepad centers its workflow on pre-renewal participation check-ins, automatic split recalculation, and locked cycle totals before anyone pays.
      </p>

      <h2>How renewals work when someone opts out</h2>
      <p>
        Knowing the next billing date is only half the battle. Here is how Duepad handles a renewal cycle end-to-end:
      </p>
      <ol>
        <li><strong>Create &amp; invite:</strong> Add the plan cost (NGN or USD), renewal date, and invite your real group into a private workspace.</li>
        <li><strong>Confirm who is still in:</strong> Before renewal, everyone taps <em>Still in</em> or <em>Opt out</em> from a magic link.</li>
        <li><strong>Recalculate &amp; lock fair shares:</strong> Suppose four friends split an eligible <strong>₦12,000</strong> plan (<strong>₦3,000 each</strong>). If one person opts out before collection opens, Duepad automatically updates the remaining three shares to <strong>₦4,000 each</strong>, then locks the cycle so late joiners or mid-week FX swings don't scramble active payments.</li>
        <li><strong>Collect via Paystack or log manually:</strong> Confirmed members pay via Paystack (100% of every share settles to the organizer's bank account, with Duepad's checkout fee capped at ₦150), or you can record external transfers manually, then renew with the provider as usual.</li>
      </ol>

      <h2>Pricing: Duepad vs. Subby</h2>
      <p>
        On Duepad, organizers manage up to <strong>3 active shared subscriptions free</strong> (and join unlimited groups) with zero monthly fee, or upgrade to <a href="/#pricing">Duepad Pro</a> at <strong>₦2,500/month</strong> for unlimited workspaces, Early-bird fee credits, custom nudges, PDF summaries, and CSV exports. For dollar-billed tools, Duepad also includes <a href="/blog/split-usd-subscriptions-in-naira">USD-to-NGN cycle FX locking</a> at no extra subscription cost.
      </p>
      <p>
        Subby publishes recurring billing tiers for businesses based on collection volume, communication nudges, and API usage:
      </p>
      <div class="article-table-wrap">
        <table class="article-table">
          <thead>
            <tr>
              <th>Subby Business Plan</th>
              <th>Monthly Price</th>
              <th>Included Nudges</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Starter</strong></td>
              <td>₦5,000 / month</td>
              <td>50 nudges</td>
            </tr>
            <tr>
              <td><strong>Growth</strong></td>
              <td>₦50,000 / month</td>
              <td>300 nudges</td>
            </tr>
            <tr>
              <td><strong>Scale</strong></td>
              <td>₦200,000 / month</td>
              <td>500 nudges</td>
            </tr>
            <tr>
              <td><strong>Enterprise</strong></td>
              <td>Custom</td>
              <td>Subject to terms</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        <strong>Fair pricing context:</strong> Duepad Pro (₦2,500/mo) and Subby Starter (₦5,000/mo) serve different audiences. Subby's published tiers above are merchant billing plans rather than consumer app pricing, so choose based on whether you are running a private subscription group or billing recurring customers.
      </p>

      <h2>Compliance &amp; provider sharing rules</h2>
      <p>
        Neither Duepad nor Subby overrides any subscription provider's household restrictions, team seat licensing, or account-sharing terms. Always share plans strictly with eligible household or team members under the provider's rules.
      </p>

      <h2>The honest verdict</h2>
      <p>
        Choose <strong>Subby</strong> if you want a broader Nigerian recurring-payments app for utilities, airtime, consumer wallets, or automated customer billing with developer APIs. Choose <a href="/">Duepad</a> if you want a focused, private shared subscription manager that automates pre-renewal check-ins, recalculates opt-outs, locks USD-to-NGN splits, and settles 100% of every share via Paystack without group-chat chasing. Comparing other Nigerian tools too? See <a href="/compare/subify">Duepad vs. Subify</a> or our roundup of the <a href="/blog/best-apps-for-shared-subscriptions">7 best apps for managing shared subscriptions</a>.
      </p>
      <p style="font-size: 13px; color: var(--muted2); margin-top: 2rem;">
        <em>Pricing and features reflect publicly available information as of December 2026 and may change.</em>
      </p>
    `,
    faqs: [
      {
        q: "Is Duepad a Subby alternative in Nigeria?",
        a: "Yes, for organizers managing shared subscriptions with friends, family, or teams. Duepad does not replace Subby's consumer utility/airtime wallet or its business recurring-billing API and mandates.",
      },
      {
        q: "Can Subby split bills between friends?",
        a: "Yes. Subby supports consumer shared bill management for household expenses like rent, internet, and service charges alongside personal bill tracking and utilities.",
      },
      {
        q: "What makes Duepad different from Subby for shared subscriptions?",
        a: "Duepad is built strictly around group renewal dynamics: automated pre-renewal 'Still in?' check-ins, automatic split recalculation when someone opts out, locked USD-to-NGN cycle FX rates, AES-256-GCM encrypted access notes, and Paystack collection with Duepad's fee capped at ₦150.",
      },
      {
        q: "Is Duepad cheaper than Subby?",
        a: "Duepad offers a Free plan (up to 3 active managed subscriptions) and Duepad Pro at ₦2,500/month. Subby's published business billing plans start at ₦5,000/month, though those serve merchant customer billing rather than consumer app pricing.",
      },
      {
        q: "Can I use Duepad without collecting payments online?",
        a: "Yes. Alongside built-in Paystack checkout, Duepad supports manual tracking so organizers can log external bank transfers while keeping check-ins and cycle records in sync.",
      },
      {
        q: "Can businesses use Duepad or should they use Subby Business?",
        a: "Small teams splitting internal SaaS tools (like Canva Teams, ChatGPT Team, or Claude Team) fit Duepad well. Businesses that need to bill recurring external customers with automated mandates, payment retries, and a developer API should look at Subby Business.",
      },
    ],
  },
];
