# Samrudhi Constructions website

## Experience
- Build the homepage in the requested sequence, following the reference’s compact sticky navigation, architectural photo-led first screen, visible quotation form, image-led service cards, dense package comparisons, and clean long-page rhythm.
- Use original Samrudhi branding in navy, gold, and white, with professionally selected architectural imagery; do not reuse BuildX logos, copy, or images.
- Add the eight requested services, six process steps, company introduction, consultation call-to-action, FAQs, footer, click-to-call, WhatsApp link, sticky mobile navigation, and mobile enquiry shortcut.
- Include four comparison packages (Basic, Premium, Elite, Luxury) with all 11 expandable specification groups. Show rates and technical details as “To be confirmed” until Samrudhi provides them; do not reuse the reference’s rates or material claims.
- Keep customer stories and project listings empty until genuine company content is supplied. Provide category filters and individual project detail pages for projects later entered by an administrator; use no invented reviews, projects, partner marks, or statistics.
- Make quotation forms responsive, validated, and clear about loading, success, and failure.

## Persistence and administration
- Use Lovable Cloud for persistent PostgreSQL data, authentication, and project-image storage; there is no existing database connection to preserve.
- Store quotation requests, package prices/specifications, projects and images, testimonials, FAQs, and administrator roles. Add the four named package shells and 11 specification categories with unconfirmed values.
- Protect customer enquiries and all editing actions with authenticated administrator checks and database row-level permissions. Keep roles separate from profile data; the user skipped profile storage, so use sign-in accounts only.
- Build a secure administrator sign-in and dashboard for managing enquiries, packages, specs, projects/images, testimonials, and FAQs. Hold first-admin provisioning until the user answers the open email question.
- Validate public form data on the server and persist it. Do not add owner email delivery unless a verified sending domain is available and configured.

## Validation
- Check the live desktop and mobile layouts, package expansion and comparison, category filtering, enquiry validation/submission, project detail routes, admin access rules, and empty-content states.
- Run relevant existing tests, add focused tests for concrete validation and package-content boundaries, inspect the current build log, and verify a stored enquiry before claiming persistence is working.
- Give each content route its own specific SEO title, description, Open Graph title/description/type, and Twitter card metadata.

## Technical details
- Keep the app on TanStack Start and Tailwind v4. Use Cloud-managed database migrations, explicit grants and row-level policies; use validated server functions for writes and authenticated, role-checked calls for private admin data.
- Use an admin-role table rather than profile fields; do not expose customer contact information publicly. Keep project images in Cloud storage with administrator-only upload permissions.