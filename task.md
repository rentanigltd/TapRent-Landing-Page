# RENTA / TAPRENT — Premium Product Landing Page Design & Implementation

## ROLE

Act as a senior product designer, UX strategist, conversion-focused web designer, brand designer and senior frontend engineer.

You are responsible for designing and implementing the official public-facing landing page for RENTA/TapRent.

This is not a generic website-building exercise.

The objective is to create a premium, thoughtful, product-led landing page that communicates the platform's purpose, demonstrates its value, builds trust and guides different categories of users toward meaningful actions.

You must think like someone building a real product for real people, not someone assembling attractive website sections.

---

# 1. PROJECT CONTEXT

RENTA is a real-estate technology platform designed to connect:

1. Tenants
2. Landlords
3. Real-estate agents
4. Property service providers

The platform aims to simplify how people discover properties, connect with relevant professionals, manage rental relationships and access essential real-estate services.

The product is designed around a connected real-estate experience rather than functioning as only a property-listing website.

The supplied documents are:

- `RENTA LANDING PAGE INFO.docx`
- `RENTA TERM OF USE AND PRIVACY POLICIES.docx`

Read both documents completely before implementing.

Use them as the initial product and content references. Also inspect the existing mobile application, backend API contract and current web application architecture.

**Brand identity:** Inspect the current repository, assets, logos, application branding and approved domain configuration to establish whether the public-facing brand should currently appear as RENTA or TapRent. Do not independently invent a new brand identity or mix the two names.

---

# 2. THE PRODUCT DESIGN OBJECTIVE

The landing page must communicate one central idea:

**Real estate should be easier to navigate when the people, properties, professionals and essential services you need are connected in one place.**

The website must make visitors feel that the platform understands their challenges and offers practical ways to solve them.

The experience should communicate:

- Clarity
- Trust
- Simplicity
- Convenience
- Confidence
- Professionalism
- Opportunity
- Reliability

The design must have personality and life without becoming visually noisy.

We want simplicity with a touch of excellence.

Avoid the appearance of:
- A generic real-estate template.
- A startup template with random gradients and floating cards.
- A dashboard disguised as a landing page.
- A collection of unrelated sections.
- A website filled with unnecessary animations.
- A website where every section repeats the same message.

Every section must have a clear purpose and contribute to the visitor's understanding of the product.

---

# 3. THINK ABOUT THE USERS BEFORE DESIGNING

Before implementation, define the main user personas and their goals.

## A. Tenant / Property Seeker

Primary problem:
Finding a suitable property can be stressful, time-consuming and uncertain.

What this user wants:
- Discover properties.
- Search by location and budget.
- Compare available options.
- Understand property details.
- Connect with an agent or landlord.
- Arrange property inspections.
- Keep important tenancy documents and receipts.

Desired outcome:
Help the visitor see how RENTA makes the journey from property discovery to meaningful property connections easier.

## B. Landlord

Primary problem:
Managing properties, finding tenants and coordinating property-related activities can become difficult.

What this user wants:
- Advertise properties.
- Reach prospective tenants.
- Manage property information.
- Coordinate tenant relationships.
- Maintain relevant documents.
- Access property-related professionals.

Desired outcome:
Communicate how RENTA helps landlords organise their property activities and reach prospective tenants.

## C. Real-Estate Agent

Primary problem:
Agents need better ways to reach prospective clients, manage listings and grow their business opportunities.

What this user wants:
- Publish property listings.
- Connect with prospective tenants and landlords.
- Manage inspections.
- Build professional visibility.
- Manage property relationships.
- Access relevant platform tools.

Desired outcome:
Position RENTA as a platform that helps agents connect, operate and grow.

## D. Service Provider

Primary problem:
Skilled professionals often need better access to customers and relevant job opportunities.

What this user wants:
- Discover available jobs.
- Find opportunities by location and service category.
- Connect with prospective customers.
- Negotiate jobs.
- Accept or decline opportunities.
- Build a professional presence.

Desired outcome:
Show that RENTA is not only for people looking for houses. It also creates opportunities for professionals who serve the real-estate ecosystem.

---

# 4. USER EXPERIENCE PRINCIPLES

The website must be designed around the following principles.

### A. Immediate understanding

Within the first few seconds, visitors should understand:

- What RENTA is.
- Who it serves.
- What problems it solves.
- What they can do next.

Do not force visitors to read long paragraphs to understand the product.

### B. Progressive disclosure

Do not explain every feature at once.

Introduce the main value proposition first, then progressively reveal the different services and capabilities.

### C. User-centred navigation

Navigation must reflect what visitors want to accomplish, not merely internal company terminology.

Potential navigation:

- Explore Properties
- For Landlords
- For Agents
- For Service Providers
- How It Works
- About
- Help / FAQs

Use your product research to refine this structure.

### D. Clear action hierarchy

Every section should have a primary action where appropriate.

Examples:

- Explore Properties
- List a Property
- Join as an Agent
- Find Opportunities
- Discover How It Works

Avoid presenting too many competing buttons.

### E. Value without registration

The landing page must still be useful to a visitor who does not want to create an account.

Where supported by the public API, allow visitors to explore real property listings and property details without signing in.

Account-restricted actions should guide visitors naturally toward registration or login.

Do not make the entire website dependent on registration.

---

# 5. PRODUCT EXPERIENCE AND WEBSITE STRUCTURE

Design the page as a connected story.

The following is the recommended information architecture. You may refine the ordering where your UX reasoning supports a better experience.

## Section 1 — Navigation

Create a clean, premium navigation system.

Requirements:
- Brand identity and logo.
- Clear navigation links.
- Primary CTA.
- Login / account access.
- Responsive mobile navigation.
- Appropriate sticky or scroll behaviour.

The navigation must remain lightweight and easy to understand.

## Section 2 — Hero Experience

This is the most important section.

The hero must immediately communicate the product's value.

The supplied brand direction includes:

"Find Your Place. Make It RENTA."

You may improve the supporting copy, but preserve the product's core positioning.

The hero should communicate that RENTA connects people with properties, professionals and essential real-estate services.

Use strong visual storytelling.

Possible visual direction:
- High-quality real-estate imagery.
- A thoughtful composition showing a real residential environment.
- A functional property discovery/search interface.
- Carefully composed interface elements that reinforce the actual product.

The hero should feel alive, premium and welcoming.

Do not fill it with random floating cards or decorative UI elements that have no relationship to the product.

If a search interface is included, it must actually work with the documented public property-search API or clearly function as a navigation entry into the real property exploration experience.

## Section 3 — Property Discovery

This section should demonstrate that visitors can discover properties through RENTA.

Use actual publicly available property data from the documented API where possible.

Display:
- Property photographs.
- Property title or type.
- Location.
- Price.
- Relevant property attributes.
- Availability information where supported.

Provide a clear route to view property details and explore more listings.

Do not invent property records, prices, ratings, locations or availability.

If the API is unavailable, display an honest empty or unavailable state. Do not silently replace real data with fabricated listings.

## Section 4 — The Problems We Help Solve

Create a section that communicates the real problems users experience.

Examples:

- Finding a suitable property shouldn't feel overwhelming.
- Managing rental relationships shouldn't be unnecessarily complicated.
- Property professionals need better ways to connect with customers.
- Finding reliable property-related services should be easier.

Connect each problem to a practical RENTA capability.

Avoid generic marketing statements without meaningful product explanations.

## Section 5 — One Platform, Different Goals

Introduce the four major user groups.

Create distinct experiences for:

- Find a home.
- Manage a property.
- Grow your real-estate business.
- Find professional opportunities.

Each should have:
- A clear heading.
- A concise description.
- A relevant visual.
- A meaningful CTA.
- A route to the appropriate application entry point.

The four experiences should feel like parts of one coherent product, not four unrelated products.

## Section 6 — How RENTA Works

Explain the user journey visually and simply.

For example:

1. Discover what you need.
2. Connect with the right person.
3. Take the next step through the platform.
4. Manage relevant property activities.

Adapt this explanation to the actual capabilities of the application.

Do not describe unsupported workflows as implemented.

## Section 7 — More Than Property Listings

This section should establish the broader value of the platform.

Introduce relevant capabilities from the supplied document, subject to verification:

- Property inspections.
- Property management.
- Legal documentation.
- Document storage.
- Service-provider discovery.
- Job opportunities.
- Messaging and connections.
- Transaction receipts.

Use a thoughtful visual hierarchy. Do not create an overcrowded grid of feature cards.

## Section 8 — Trust and Confidence

Design a section that explains how RENTA approaches trust.

Use only verified product capabilities.

Potential subjects:
- Relevant account and identity verification.
- Property and professional information.
- Secure payment processing through Paystack where applicable.
- User privacy.
- Document management.
- Support and assistance.

Do not use unsupported statements such as "100% secure", "all properties are verified" or "guaranteed fraud-free".

Trust should be communicated through clear product explanations, not exaggerated marketing claims.

## Section 9 — Testimonials

The supplied landing-page document contains testimonials attributed to:
- A landlord.
- A tenant.
- A real-estate agent.
- A plumber.

Inspect the supplied statements.

Do not invent additional testimonials, profile photographs, companies or ratings.

Use the supplied testimonials only if they are approved for publication. If their authenticity or publication approval is uncertain, flag them for confirmation rather than presenting invented social proof.

## Section 10 — Frequently Asked Questions

Use the supplied FAQ document as the initial source.

Select the questions most useful to prospective users.

Prioritise:
- What is RENTA?
- Who can use RENTA?
- How do I find a property?
- Can landlords and agents list properties?
- Can service providers find jobs?
- How do inspections work?
- Are there charges?
- Is registration required?
- How does verification work?
- How can users contact support?

Ensure answers match the actual current product and API capabilities.

Do not copy contradictory or outdated statements without flagging them.

## Section 11 — Final Conversion Section

End with a compelling invitation.

The visitor should understand that they can:
- Find a property.
- List a property.
- Connect with professionals.
- Explore opportunities.
- Join the platform.

Use a strong but natural CTA.

## Section 12 — Footer

Include:
- Brand identity.
- Brief company description.
- Useful navigation.
- Contact information.
- Support information.
- Social media links where verified.
- Terms of Use.
- Privacy Policy.
- Copyright information.

Use the supplied legal document as the source for the legal pages.

Do not rewrite or silently alter the legal meaning. Preserve the approved document content and flag any inconsistencies for review.

---

# 6. PUBLIC API INTEGRATION — TAPRENT POSTMAN COLLECTION

The TapRent Postman collection is the backend contract reference.

Locate the actual collection in the repository. Inspect it thoroughly before writing API integration code.

Identify every endpoint explicitly documented as public or usable without authentication.

The landing page should use the existing backend rather than relying on hardcoded marketing data.

Investigate public endpoints relevant to:

- Property listings.
- Property search.
- Property filters.
- Property details.
- Property categories or types.
- Locations, states or cities.
- Public agent or landlord information, if explicitly supported.
- Other publicly available data that meaningfully improves the visitor experience.

For every candidate endpoint, establish:

1. HTTP method.
2. Exact documented path.
3. Query parameters.
4. Request format.
5. Response structure.
6. Authentication requirements.
7. Pagination behaviour.
8. Error response behaviour.
9. Whether the endpoint is safe for public website consumption.

Do not assume that an endpoint is public merely because it appears in the collection.

If its authentication requirements are unclear, classify it as PENDING and investigate.

### API implementation requirements

- Reuse existing API infrastructure where appropriate.
- Follow the current web application's architecture and conventions.
- Keep API logic separate from presentation components.
- Use proper TypeScript types.
- Implement loading, empty, error and retry states.
- Implement pagination or load-more behaviour where supported.
- Avoid unnecessary API requests.
- Use appropriate caching and revalidation.
- Do not expose API secrets or private credentials.
- Never put privileged API keys in client-side code.
- Do not fetch private user data for public landing-page sections.
- Do not expose sensitive information in public responses.
- Avoid creating a second API architecture unnecessarily.

If the web application already uses a query/cache solution, follow its established patterns.

### Important

If a required landing-page feature does not have a documented public endpoint, do not invent one.

Record the missing endpoint, explain why it is needed and implement only the portions that can be completed safely.

---

# 7. TECHNICAL DISCOVERY BEFORE IMPLEMENTATION

Before making changes, inspect:

- Current web repository structure.
- Framework and version.
- Existing routes and layouts.
- Current styling system.
- Installed UI libraries.
- Existing components.
- Brand assets and logo.
- Fonts and design tokens.
- API clients.
- Environment configuration.
- Authentication and public-route handling.
- Existing SEO configuration.
- Deployment assumptions.

Do not replace the existing framework or introduce a new stack without a compelling technical reason.

Do not duplicate existing components or API clients unnecessarily.

Create a short implementation plan based on what already exists.

Then proceed with implementation.

---

# 8. VISUAL DESIGN DIRECTION

The visual design should feel:

- Modern.
- Editorial.
- Premium.
- Human.
- Warm.
- Clear.
- Trustworthy.
- Product-led.

Use a restrained visual system.

### Typography

Use a deliberate typography hierarchy.

Headings should have character and confidence. Body text must remain highly readable.

Avoid excessive font sizes, random font combinations and inconsistent weights.

### Colour

Inspect the current application branding and approved assets before selecting colours.

Create a consistent colour system with:
- Primary brand colour.
- Secondary colour.
- Neutral backgrounds.
- Text hierarchy.
- Border and surface colours.
- Semantic states.

Do not introduce arbitrary gradients simply to make the website appear modern.

### Imagery

Use relevant, high-quality real-estate imagery.

Images should communicate:
- Homes.
- Living spaces.
- Property ownership.
- Professional relationships.
- Real people and opportunities.

Avoid unrelated stock photography.

Do not use fabricated product screenshots or misleading representations of application functionality.

### Layout

Use:
- Strong whitespace.
- Clear visual rhythm.
- Consistent spacing.
- Deliberate alignment.
- Balanced content widths.
- Thoughtful section transitions.
- Consistent card proportions.

Avoid excessive rounded cards, repetitive grids and unnecessary visual containers.

### Animation

Use subtle, purposeful animation where it improves understanding.

Examples:
- Navigation transitions.
- Section reveal.
- Image transitions.
- Search interactions.
- Small feedback states.
- Meaningful hover interactions.

Animations must not interfere with accessibility, performance or usability.

Respect reduced-motion preferences.

---

# 9. RESPONSIVE DESIGN

The landing page must be designed for:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

Do not treat mobile as a compressed desktop layout.

Mobile must have its own deliberate hierarchy and interaction decisions.

Requirements:
- Responsive navigation.
- Touch-friendly controls.
- Readable typography.
- Proper image cropping.
- No horizontal overflow.
- Appropriate spacing.
- Accessible interactive controls.
- Responsive property cards and search interfaces.

Test actual responsive breakpoints.

---

# 10. SEO, ACCESSIBILITY AND PERFORMANCE

Implement the technical foundations of a production-quality public website.

### SEO
- Meaningful page title.
- Meta description.
- Canonical URL based on the confirmed production domain.
- Open Graph metadata.
- Social sharing metadata.
- Semantic heading hierarchy.
- Descriptive image alt text.
- Sitemap and robots configuration where appropriate.
- Structured data only where supported by genuine product data.

### Accessibility
- Semantic HTML.
- Keyboard navigation.
- Visible focus states.
- Appropriate colour contrast.
- Accessible forms.
- Screen-reader-friendly labels.
- Reduced-motion support.

### Performance
- Optimised images.
- Lazy loading below the fold.
- Avoid unnecessary client-side JavaScript.
- Avoid oversized animation libraries.
- Prevent layout shifts.
- Use appropriate rendering and caching strategies.
- Avoid blocking the initial page render with nonessential API calls.

---

# 11. CONTACT FORM

Inspect the Postman collection for an existing public contact or enquiry endpoint.

If one exists:
- Integrate it using its exact contract.
- Validate input.
- Provide loading and submission states.
- Handle errors.
- Provide clear success feedback.
- Protect against duplicate submissions and abuse where appropriate.

If no suitable endpoint exists:
- Do not create a fake submission flow.
- Do not display a false success message.
- Report the missing backend requirement.
- Use verified phone and email contact links as an alternative.

---

# 12. LEGAL AND CONTENT ACCURACY

Use the supplied Terms of Use and Privacy Policy documents.

Create appropriate legal routes and ensure the footer links to them.

Before publication, identify inconsistencies in the source documents.

For example, inspect the different website/domain references and company contact details across the supplied documents.

Do not invent missing legal details or silently modify legal clauses.

Flag content requiring client confirmation.

Do not publish unsupported security, verification, availability, payment or pricing claims.

In particular:
- Do not claim users can pay rent through RENTA if the current product does not support it.
- Do not claim every property is verified unless the platform actually establishes this.
- Do not invent listing counts, active users, successful transactions or other statistics.
- Do not promise guaranteed outcomes.

---

# 13. PRODUCT QUALITY RULES

These rules are mandatory.

1. No fabricated property listings.
2. No fabricated testimonials.
3. No fake statistics.
4. No invented API endpoints.
5. No mock API success responses in production code.
6. No fake contact-form submission.
7. No unsupported security claims.
8. No unnecessary dependency installation.
9. No duplicated API architecture.
10. No unnecessary redesign of unrelated application features.
11. No secrets in client-side code.
12. No broken navigation or dead CTA buttons.
13. No empty visual sections that exist only for decoration.
14. No implementation that ignores mobile usability.

Every interactive element must perform its advertised action.

---

# 14. IMPLEMENTATION AND VERIFICATION

After implementation:

### Functional verification
- Verify navigation.
- Verify all CTA destinations.
- Verify public property discovery.
- Verify property details navigation.
- Verify search and filters where implemented.
- Verify API loading, empty and error states.
- Verify contact form if supported.
- Verify legal routes.
- Verify mobile navigation.
- Verify responsive layouts.
- Verify external links.
- Verify no dead buttons.

### Technical verification
- Run TypeScript checks.
- Run the available lint command.
- Run the available production build.
- Resolve implementation errors.
- Check for console errors.
- Check for broken assets.
- Check for horizontal overflow.
- Verify SEO metadata.

Do not claim a test passed if it was not actually executed.

---

# 15. REQUIRED DELIVERABLES

Create:

1. The fully implemented landing page.
2. Functional public property discovery experience where supported.
3. Legal pages using the supplied documents.
4. Reusable and maintainable components.
5. Consistent design tokens.
6. Responsive navigation.
7. Proper SEO and accessibility foundations.
8. API integration documentation.
9. `LANDING_PAGE_IMPLEMENTATION_REPORT.md`

The report must include:

- What was implemented.
- Design decisions and their UX rationale.
- User personas and how their goals are addressed.
- Landing-page sections.
- API endpoints used, with exact documented paths.
- Authentication/public-access verification.
- Components and routes created.
- Files changed.
- Technical decisions.
- Responsive testing.
- Build and lint results.
- Remaining blockers.
- Content requiring approval.
- Backend requirements not supported by existing endpoints.

Use only these status labels:

- PASS
- FAIL
- PENDING
- N/A

---

# 16. EXECUTION INSTRUCTION

This is an implementation task, not a design-only proposal.

Inspect first, plan briefly, then implement the complete landing-page experience.

Do not stop after creating a design plan or wireframe.

Do not ask for approval for ordinary design decisions that can be made using the existing brand, product context and repository conventions.

However, do not invent business facts, legal claims, API contracts or product capabilities.

When a genuine product or backend dependency exists, document it clearly and continue with the parts that can safely be completed.

**Final design standard:**

The landing page must make someone who has never heard of RENTA understand why it exists, recognise a problem it can help solve, see how the platform addresses that problem and know exactly what to do next.

Even if that visitor does nothing today, the experience should leave a clear impression:

RENTA understands the real-estate journey and makes it easier to navigate.

Build a product experience, not just a website.