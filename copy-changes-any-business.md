# Text changed from "real estate" to "any business"

Branch: `CRM-Landing-duplicate`. To undo a change, put the **Before** text back in place of the **After** text, at the file and line shown.

| # | Where on the page | File : line | Before | After |
|---|---|---|---|---|
| 1 | Hero, the white pill above the headline | `app/(landing)/option-two-page.tsx:300` | The new generation of real estate software | The new generation of business software |
| 2 | Hero, the line under the headline | `app/(landing)/option-two-page.tsx:320` | Endpoint Leads is a complete software for real estate businesses. You manage your leads, agents and projects in one place… | Endpoint Leads is a complete software for every kind of business. You manage your leads, team and projects in one place… |
| 3 | Logo strip under the hero | `app/(landing)/artifact-draft.tsx:162` | Trusted by real estate businesses | Trusted by growing businesses |
| 4 | Plans section, the line under the heading | `app/(landing)/option-two-page.tsx:507` | Advanced AI for real estate businesses of every size. | Advanced AI for businesses of every size. |
| 5 | Plans, Endpoint Basic card | `app/(landing)/pricing-plans.tsx:42` | Small offices managing their leads and team | Small businesses managing their leads and team |
| 6 | FAQ, "What is Endpoint Leads?" answer | `app/(landing)/faq.tsx:16` | …helps real estate businesses manage their leads, agents and projects in one place. | …helps any business manage its leads, team and projects in one place. |
| 7 | Closing section heading | `app/(landing)/option-two-page.tsx:546` | See how agentic AI can help you manage your real estate business | See how agentic AI can help you manage and grow your business |
| 8 | Footer, the line under the logo | `app/(landing)/chrome.tsx:95` | The CRM for real estate offices. Every client and every conversation in one place. | The CRM for growing businesses. Every client and every conversation in one place. |
| 9 | Footer, bottom right | `app/(landing)/chrome.tsx:157` | Made for real estate offices in Pakistan | Made for businesses in Pakistan |

## Not changed (yet)

- The page title and Google/social description in `app/layout.tsx` (lines 29–74) and `app/(landing)/page.tsx:9` still say "AI-Powered Real Estate Business Management Software". These affect search results, so they were left for you to decide.
- Feature card lines in `app/(landing)/features-list.tsx` mention "office" and "site visit" (lines 91, 121, 141).

## The photos

The new photos and their sections live in `app/components/crm/people-photos.tsx`. To go back to the real estate photos, change the file names there from `/people/biz-*.webp` to the old ones in `public/people/` (`big`, `buyer`, `agent`, `keys`, `team`, `owner`).

## Page title, search and sharing text (done after the page text)

| Where | File | Before | After |
|---|---|---|---|
| Browser tab, Google, WhatsApp/Facebook/X previews (title) | `app/layout.tsx` (3 places), `app/(landing)/page.tsx` | AI-Powered Real Estate Business Management Software \| Endpoint Leads | AI-Powered Lead Management Software for Every Business \| Endpoint Leads |
| Google and sharing description | `app/layout.tsx` (3), `app/(landing)/page.tsx`, `app/(landing)/structured-data.tsx` (2), `app/manifest.ts` | Endpoint Leads is an advanced AI-Powered Real Estate business management solution. Manage all your Clients, Leads and Agent's activity from one place and Scale your business fast. | Endpoint Leads is an advanced AI-powered lead and business management system for every kind of business. Manage all your clients, leads and team's activity from one place and scale your business fast. |
| Google's feature list | `app/(landing)/structured-data.tsx` | Real estate lead management | AI lead management |
| Google's audience | `app/(landing)/structured-data.tsx` | Real estate offices, agencies and property sales teams | Small and growing businesses, sales teams and agencies |
| Installed app name | `app/manifest.ts` | Endpoint Leads \| Real Estate CRM | Endpoint Leads \| AI Lead Management |

Still real estate: the link-preview pictures themselves (`public/og/og-wide.jpg`, `og-square.jpg`) have "real estate" written in the image, so their descriptions were kept to match.


## Part 2: the rest of the page, made generic (sections, features, FAQ, reviews, logo strip and the sample data in the app screens)

To undo one line, put **Before** back in place of **After** in the file shown. Files are under `app/`.

| # | Where | File(s) | Before | After |
|---|---|---|---|---|
| 1 | App screens: toast | `(landing)/option-two-page.tsx` | City Rentals · shop, F-10 | City Clinic · skin treatment |
| 2 | App screens: toast | `(landing)/mobile-dashboard.tsx` | Sara Khan · Shop for rent | Sara Khan · skin treatment |
| 3 | App screens: project | `(landing)/live-leads-screen.tsx`, `(landing)/live-projects-screen.tsx`, `(landing)/live-screen-parts.tsx`, `(landing)/mobile-dashboard.tsx`, `components/dashboard-screens.tsx` | Bahria Town (Plots) | Fitness Club (Memberships) |
| 4 | App screens: project | `(landing)/live-leads-screen.tsx`, `(landing)/live-projects-screen.tsx`, `(landing)/live-screen-parts.tsx`, `(landing)/mobile-dashboard.tsx`, `(landing)/option-two-page.tsx`, `components/dashboard-screens.tsx` | Tower B (Sales) | Auto Showroom (Sales) |
| 5 | App screens and a review: project / business | `(landing)/live-leads-screen.tsx`, `(landing)/live-projects-screen.tsx`, `(landing)/live-screen-parts.tsx`, `(landing)/mobile-dashboard.tsx`, `(landing)/office-logos.tsx`, `(landing)/testimonials.tsx`, `(landing)/why-stack-copy.tsx`, `components/dashboard-screens.tsx` | City Rentals | City Clinic |
| 6 | App screens: project | `(landing)/live-leads-screen.tsx`, `(landing)/live-projects-screen.tsx`, `(landing)/live-screen-parts.tsx`, `(landing)/mobile-dashboard.tsx`, `components/crm/crm-dashboard.tsx`, `components/dashboard-screens.tsx` | Phase 7 Shops | Glow Salon |
| 7 | Dashboard ads | `components/crm/crm-dashboard.tsx` | Phase 7 shops | Glow Salon offer |
| 8 | Dashboard ads | `components/crm/crm-dashboard.tsx` | Tower B launch | Showroom launch |
| 9 | Dashboard projects | `components/crm/crm-dashboard.tsx` | Tower B Apartments | Auto Showroom |
| 10 | Dashboard projects | `components/crm/crm-dashboard.tsx` | Bahria Town Plots | Fitness Club |
| 11 | Members toast | `(landing)/option-two-page.tsx` | Zoya Ahmed · Tower B | Zoya Ahmed · Auto Showroom |
| 12 | Dashboard mascot bubble | `components/crm/crm-dashboard.tsx` | Sara Khan wants to visit Tower B on Sunday. | Sara Khan wants a test drive on Sunday. |
| 13 | Lead title | `(landing)/live-leads-screen.tsx`, `(landing)/mobile-dashboard.tsx`, `components/crm/problem-widgets.tsx`, `components/dashboard-screens.tsx` | 10 marla plot, G block | 3-month gym plan |
| 14 | Lead title | `(landing)/live-leads-screen.tsx`, `(landing)/mobile-dashboard.tsx`, `components/crm/problem-widgets.tsx`, `components/dashboard-screens.tsx` | Shop for rent, F-10 | Skin treatment, 6 sessions |
| 15 | Lead title | `(landing)/live-leads-screen.tsx`, `(landing)/mobile-dashboard.tsx`, `components/dashboard-screens.tsx`, `components/problem-section.tsx` | 2 bed apartment on loan | Sedan on easy instalments |
| 16 | Lead title | `(landing)/live-leads-screen.tsx`, `(landing)/mobile-dashboard.tsx`, `components/dashboard-screens.tsx` | Studio apartment for rent | Dental check-up |
| 17 | Lead title | `(landing)/live-leads-screen.tsx`, `(landing)/mobile-dashboard.tsx`, `components/dashboard-screens.tsx` | Corner shop, Phase 7 | Bridal makeup package |
| 18 | Lead title | `(landing)/mobile-dashboard.tsx` | 1 kanal house, Sector E | Family gym plan |
| 19 | Inbox message | `components/crm/crm-dashboard.tsx`, `components/crm/problem-widgets.tsx`, `components/problem-section.tsx` | Is the 10 marla plot still available? | Is the 3-month gym plan still on offer? |
| 20 | Inbox message | `components/crm/crm-dashboard.tsx` | Can I visit the show apartment on Sunday? | Can I book a test drive on Sunday? |
| 21 | Inbox message | `components/crm/crm-dashboard.tsx` | What is the down payment for 2 bed? | What is the down payment for the sedan? |
| 22 | Toast | `(landing)/live-leads-screen.tsx` | Usman Tariq · 10 marla plot | Usman Tariq · 3-month gym plan |
| 23 | Toast | `(landing)/live-leads-screen.tsx`, `(landing)/mobile-dashboard.tsx`, `(landing)/option-two-page.tsx` | Site visit booked | Appointment booked |
| 24 | Toast | `(landing)/live-leads-screen.tsx` | Ayesha Malik · Phase 7 shop | Ayesha Malik · bridal package |
| 25 | Toast | `(landing)/live-leads-screen.tsx` | Ali Raza · 2 bed apartment | Ali Raza · sedan |
| 26 | Problem widget lead card | `components/crm/problem-widgets.tsx` | Studio apartment, rent | Dental check-up |
| 27 | Problem widget lead card | `components/crm/problem-widgets.tsx` | Rs. 85,000 / month | Rs. 8,000 |
| 28 | Dashboard post | `components/crm/crm-dashboard.tsx` | 3-bed apartments in Tower B, now booking | New year gym offer, 30% off |
| 29 | Dashboard post | `components/crm/crm-dashboard.tsx` | 10 marla plots in G block, easy instalments | Free skin consultation this week |
| 30 | Dashboard post | `components/crm/crm-dashboard.tsx` | Site visit open day this Saturday | Test drive open day this Saturday |
| 31 | Projects screen: type filter | `(landing)/live-projects-screen.tsx` | "Rental" | "Services" |
| 32 | Projects screen: type filter | `(landing)/live-projects-screen.tsx` | "Development" | "Events" |
| 33 | Projects screen: project | `(landing)/live-projects-screen.tsx` | "Construction" | "Corporate Training" |
| 34 | Projects screen: project | `(landing)/live-projects-screen.tsx`, `(landing)/live-screen-parts.tsx` | Construction:  | "Corporate Training":  |
| 35 | Logo strip | `(landing)/office-logos.tsx` | Raza Estates | Raza Motors |
| 36 | Logo strip | `(landing)/office-logos.tsx` | >ESTATES< | >MOTORS< |
| 37 | Logo strip | `(landing)/office-logos.tsx` | Malik Properties"> | Malik Fitness"> |
| 38 | Logo strip | `(landing)/office-logos.tsx` | >PROPERTIES< | >FITNESS< |
| 39 | Logo strip | `(landing)/office-logos.tsx` | > Rentals< | > Clinic< |
| 40 | Logo strip | `(landing)/office-logos.tsx` | "Bahria Homes" | "Noor Salon" |
| 41 | Logo strip | `(landing)/office-logos.tsx` | <span className="italic">Bahria</span> Homes | <span className="italic">Noor</span> Salon |
| 42 | Logo strip | `(landing)/office-logos.tsx` | "Shah Realty" | "Shah Dental" |
| 43 | Logo strip | `(landing)/office-logos.tsx` | >REALTY< | >DENTAL< |
| 44 | Hero headline (and showcase heading) | `(landing)/option-two-page.tsx`, `(landing)/showcase-draft.tsx` | Manage all your leads and agents in one | Manage all your leads and team in one |
| 45 | Projects section line | `(landing)/option-two-page.tsx` | with its project, contact, agent and status | with its project, contact, team member and status |
| 46 | Team section eyebrow | `(landing)/option-two-page.tsx` | eyebrow="Agent management" | eyebrow="Team management" |
| 47 | Team section heading | `(landing)/option-two-page.tsx` | Control all your agent’s activity in one place | Control all your team’s activity in one place |
| 48 | Team section line | `(landing)/option-two-page.tsx` | Add your agents</strong> | Add your team</strong> |
| 49 | Problem card | `(landing)/option-two-page.tsx` | Buyers leave because nobody replied to them on time. | Customers leave because nobody replied to them on time. |
| 50 | Problem card | `(landing)/option-two-page.tsx` | You cannot easily see which agent is handling which lead. | You cannot easily see who in your team is handling which lead. |
| 51 | Problem card | `(landing)/option-two-page.tsx` | You cannot see which agents are closing deals and which ones need help. | You cannot see who in your team is closing deals and who needs help. |
| 52 | Closing line | `(landing)/option-two-page.tsx` | watch the AI reply to a buyer, add the lead and help you assign it to an agent. | watch the AI reply to a customer, add the lead and help you assign it to the right person. |
| 53 | Comparison table | `(landing)/artifact-draft.tsx` | AI replies to buyers on your social media | AI replies to customers on your social media |
| 54 | AI assistant photo text (alt) | `(landing)/artifact-draft.tsx` | A buyer smiling at her phone while she messages about a home | A customer smiling at her phone while she messages a business |
| 55 | AI assistant chip | `(landing)/artifact-draft.tsx` | 3-bed · 250,000 · 3 months | Premium plan · 25,000 · this month |
| 56 | AI assistant line | `(landing)/artifact-draft.tsx` | ready for your agent. | ready for your team. |
| 57 | AI assistant photo text (alt) | `(landing)/artifact-draft.tsx` | An office manager checking his phone at his desk | A manager checking his phone at his desk |
| 58 | AI assistant line | `(landing)/artifact-draft.tsx` | about your leads, agents or projects | about your leads, team or projects |
| 59 | How it works | `(landing)/artifact-draft.tsx` | "A buyer contacts you" | "A customer contacts you" |
| 60 | How it works | `(landing)/artifact-draft.tsx` | what the buyer wants | what the customer wants |
| 61 | How it works | `(landing)/artifact-draft.tsx` | "You assign the right agent" | "You assign the right person" |
| 62 | How it works | `(landing)/artifact-draft.tsx` | "Your agent closes the deal" | "Your team closes the deal" |
| 63 | Features | `(landing)/features-list.tsx` | marks the serious buyers, so agents call the right people first. | marks the serious customers, so your team calls the right people first. |
| 64 | Features | `(landing)/features-list.tsx` | with its project, agent, calls and WhatsApp chats, so nothing gets lost between agents. | with its project, owner, calls and WhatsApp chats, so nothing gets lost in your team. |
| 65 | Features (photo text) | `(landing)/features-list.tsx` | An office owner reviewing | A business owner reviewing |
| 66 | Features | `(landing)/features-list.tsx` | Calls, visits and payments | Calls, appointments and payments |
| 67 | Features | `(landing)/features-list.tsx` | "Site visits" | "Appointments" |
| 68 | Features (photo text) | `(landing)/features-list.tsx` | An agent holding up a reminder | A salesperson holding up a reminder |
| 69 | Features | `(landing)/features-list.tsx` | Add every society, tower and phase you sell. Each keeps its own leads, units and agents, with no limit. | Add every product, service, branch or campaign. Each keeps its own leads and team, with no limit. |
| 70 | Features | `(landing)/features-list.tsx` | ["Societies", "Towers and phases", "No limits"] | ["Products and services", "Branches and campaigns", "No limits"] |
| 71 | Features | `(landing)/features-list.tsx` | Complete agents management | Complete team management |
| 72 | Features | `(landing)/features-list.tsx` | Add agents, choose their projects | Add your team, choose their projects |
| 73 | Features | `(landing)/features-list.tsx` | "Invite agents" | "Invite your team" |
| 74 | Features (photo text) | `(landing)/features-list.tsx` | with his team of agents | with his sales team |
| 75 | Features | `(landing)/features-list.tsx` | so agents see only their own clients while managers and owners see the whole office. | so salespeople see only their own clients while managers and owners see the whole business. |
| 76 | Features | `(landing)/features-list.tsx` | ["Owner", "Manager", "Agent"] | ["Owner", "Manager", "Salesperson"] |
| 77 | Features | `(landing)/features-list.tsx` | Leads, visits and closed deals per project and per agent | Leads, appointments and closed deals per project and per person |
| 78 | Features | `(landing)/features-list.tsx` | "Per agent" | "Per person" |
| 79 | Features (photo text) | `(landing)/features-list.tsx` | An office manager presenting | A manager presenting |
| 80 | Features | `(landing)/features-list.tsx` | Agents update clients from the site visit itself. | Your team updates clients from anywhere, even on the go. |
| 81 | Features | `(landing)/features-list.tsx` | "On site" | "On the go" |
| 82 | Features | `(landing)/features-list.tsx` | train your agents, so the office is running in days. | train your team, so you are up and running in days. |
| 83 | Features | `(landing)/features-list.tsx` | "Agent training" | "Team training" |
| 84 | Features (photo text) | `(landing)/features-list.tsx` | showing an office team how | showing a team how |
| 85 | FAQ | `(landing)/faq.tsx` | such as replying to a buyer or adding a lead | such as replying to a customer or adding a lead |
| 86 | FAQ | `(landing)/faq.tsx` | Will the AI replace my agents? | Will the AI replace my team? |
| 87 | FAQ | `(landing)/faq.tsx` | so your agents have more time for buyers and deals. | so your team has more time for customers and sales. |
| 88 | Reviews heading | `(landing)/testimonials.tsx` | What offices say | What businesses say |
| 89 | Review | `(landing)/testimonials.tsx` | Interested buyers used to go quiet | Interested customers used to go quiet |
| 90 | Review | `(landing)/testimonials.tsx` | The system tells each agent who to call today. | The system tells each person on the team who to call today. |
| 91 | Review | `(landing)/testimonials.tsx` | Site visits used to clash between agents. Now the whole team works from the same calendar. | Appointments used to clash across the team. Now everyone works from the same calendar. |
| 92 | Review | `(landing)/testimonials.tsx` | Our agents update leads from the site itself. | Our sales team updates leads on the go. |
| 93 | Review | `(landing)/testimonials.tsx` | which projects bring buyers and which only bring questions. | which campaigns bring customers and which only bring questions. |
| 94 | Review | `(landing)/testimonials.tsx` | Agents see only their own clients, and I see the whole office. | Each salesperson sees only their own clients, and I see the whole business. |
| 95 | Review business name | `(landing)/testimonials.tsx` | Malik Properties, Rawalpindi | Malik Fitness, Rawalpindi |
| 96 | Review business name | `(landing)/testimonials.tsx` | Iqbal Estates, Faisalabad | Iqbal Motors, Faisalabad |
| 97 | Review business name | `(landing)/testimonials.tsx` | Sheikh Builders, Multan | Sheikh Solar, Multan |
| 98 | Review business name | `(landing)/testimonials.tsx` | Shah Realty, Lahore | Shah Dental, Lahore |
| 99 | Review business name | `(landing)/testimonials.tsx` | Akhtar Developers, Islamabad | Akhtar Academy, Islamabad |
| 100 | Review business name | `(landing)/testimonials.tsx` | Bahria Homes, Islamabad | Noor Salon, Islamabad |
| 101 | Review business name | `(landing)/testimonials.tsx` | Hussain Properties, Karachi | Hussain Travels, Karachi |
| 102 | Review business name | `(landing)/testimonials.tsx` | Butt & Sons Realty, Gujranwala | Butt & Sons Furniture, Gujranwala |

Kept as they are: CRM labels inside the app screens ("AI Agent", "Human Agents", the "Agent" column, the "Sales Agent" role), and the stage name "Visit Scheduled". These are the CRM's own names.

Photos that still show property: the feature cards' photos for "Unlimited project creation" (a housing model) and "Mobile app for your team" (a housing site). Their alt text was left matching the photo.

| 103 | Book a demo form question | `(landing)/reach-us-form.tsx` | What is your biggest challenge with managing your Real-Estate Business? | What is your biggest challenge with managing your business? |
| 104 | Hero, the line under the headline | `(landing)/option-two-page.tsx` | …built-in AI assistants reply to buyers… | …built-in AI assistants reply to customers… |

## Part 3: Sign in and Get started links (not committed yet)

The "more human" look changes (H1 to H7) were tried and fully reverted; the page looks as it did in commit `2e78f17`.

| # | What changed | Where |
|---|---|---|
| H8 | Sign in (header, phone menu, footer) now goes to https://beta.endpointleads.com/login?returnurl=%2Fapprovals instead of https://app.endpointleads.com/login | `site-config.ts` |
| H9 | Get started now goes to https://beta.endpointleads.com/signup instead of https://app.endpointleads.com/signup | `site-config.ts` |
| H10 | New "Industries" section, above How it works: industry tabs (coloured icons) and, for the chosen industry, its workflows as cards with numbered steps and how the sale ends; 44 workflows in 10 industries from the Universal Leads Management SaaS document (section 3). To remove it, delete the `<Industries />` line | `components/crm/industries.tsx`, `(landing)/option-two-page.tsx` |
| H11 | Industries section: plain step pills (no numbers), selected tab in brand purple, and 3D icons made in Higgsfield on every tab, the panel header and the "Ends with" line (a trophy on a soft green strip) | `components/crm/industries.tsx`, `public/industries/*.webp` |
| H12 | Industries cards: smaller 3D icons in the tab pills with more left padding, a divider under each workflow title, step pills limited to two lines with a "+N" pill that opens the rest, and a small green verified tick right after the result (e.g. "Verified sale") | `components/crm/industries.tsx`, `public/industries/verified-green.webp` |
| H13 | AI Mascot chat on the app screens (Leads, Projects, Organization, the phone), copied from the CRM's AI Companion: the pointer or fingertip clicks the mascot at the bottom right, the chat opens, a question is typed and sent, the panther thinks, then replies. Left out of the showcase dashboard under the plans. Panel notifications moved to the bottom-left so they do not cover it | `components/crm/mascot-chat.tsx`, the screens, `public/crm/buddy-mascot.webp` |
| H14 | Business grid photos remade in Higgsfield with a worldwide mix (a Black businesswoman, a British trainer with a Pakistani member, a Pakistani receptionist, a salesman in a suit with a Pakistani customer, a Chinese salon owner), cards shortened to one-line pills, the gym pill moved bottom-right, and the gym and salon photos anchored so no head is cut | `components/crm/people-photos.tsx`, `public/people/world-*.webp`, `public/people/mix-clinic.webp`, `public/people/mix-cars.webp` |
| H15 | Story photo ("You serve your customers. The AI handles the leads."): new Higgsfield photo of a British studio manager signing up a Pakistani woman at a gym front desk, people on the right so the three cards stay clear | `components/crm/people-photos.tsx`, `public/people/story-gym.webp` |
| H16 | Plans: each card's features grouped like the CRM plan cards (Team, Social media with brand icons, AI credits, Other features), with the original black ticks and tighter spacing | `(landing)/pricing-plans.tsx` |
| H17 | Leads screen: the Analytics tab now shows the CRM's analytics with sample data (agent leaderboard, lead aging, project comparison, weekly trend) and stays open longer; the mascot chats are now four messages (a follow-up question and answer) in a taller window | `(landing)/leads-analytics.tsx`, `(landing)/live-leads-screen.tsx`, `components/crm/mascot-chat.tsx`, the screens |
| H18 | Leads screen rebuilt to match the live CRM Leads page (no Overview/Analytics tabs any more): summary strips, toolbar with table/board views, the new table columns and paging; the cursor searches, filters, adds a follow-up and flips to the board view. Sample data only. The H17 Analytics view was removed with it | `(landing)/live-leads-screen.tsx` |
| H19 | Leads screen: Filters now opens the CRM's filter bar (two rows of dropdowns and Clear Filters; the status dropdown has a search box and coloured stages); the mascot and notifications sit above the paging row; the mascot chat window is a little taller and wider | `(landing)/live-leads-screen.tsx`, `components/crm/mascot-chat.tsx` |
| H20 | Leads screen: notifications stack above the mascot and hide while its chat is open. Buttons: the showcase "Book a free demo" is a white pill with a soft shadow; it and the closing "Book my free demo" show an arrow on hover | `(landing)/live-leads-screen.tsx`, `(landing)/demo-button.tsx`, `(landing)/showcase-draft.tsx`, `(landing)/option-two-page.tsx` |
| H21 | Every "Book a free demo", "Get a free demo", "Book your free demo", "Talk to sales" and plan "Get started" button shows an arrow on hover | `(landing)/demo-button.tsx`, `(landing)/pricing-plans.tsx` |
| H22 | How it works: the step numbers 1 to 4 now sit centred over their cards, with the lines running between them | `(landing)/artifact-draft.tsx` |
| H23 | "Built for every business that gets leads" rebuilt as a row of photo cards that open one at a time (heading left, line right, quote and next step on the open card, counter and arrows, moves on every 5 s and pauses on hover). The old bento grid is kept unchanged and hidden: set SHOW_OLD_BENTO to true in option-two-page.tsx to bring it back | `components/crm/people-gallery.tsx` (new), `(landing)/option-two-page.tsx`, `globals.css` |
| H24 | Business gallery: business names are frosted pills (as on the old grid), and the message source is a white pill with its real icon (WhatsApp, Instagram, Facebook, phone, website) | `components/crm/people-gallery.tsx` |
| H25 | Business gallery content swapped to the reference set: Real estate, Gyms, Salons, Dealerships, Agencies, each with its own message, source and next step (estate-agent keys photo and agency team photo added from the existing photo folder) | `components/crm/people-gallery.tsx` |
| H26 | Agencies card photo replaced with a mixed team (British, Black, Indian and East Asian colleagues): public/people/world-agency.webp | `components/crm/people-gallery.tsx` |
| H27 | Business gallery counter: the open card number is larger, and the thin line is now one short bar per card (passed, filling, empty), each one clickable. Card names and plus icons hide at once when a card opens, so they never sit on the quote | `components/crm/people-gallery.tsx` |
| H28 | Business gallery: the + on the closed cards removed | `components/crm/people-gallery.tsx` |
| H29 | Business gallery: the business name pills are darker frosted glass, so the white text reads on light photos too | `components/crm/people-gallery.tsx` |

## Legal pages

| # | Change | Files |
|---|---|---|
| L1 | Privacy Policy, Terms of Service and Data Deletion Instructions replaced with the 28 December 2026 versions (TikTok added throughout). Every word of the supplied documents kept; headings, bold labels and lists in the existing page format | `app/legal-content.ts` |
