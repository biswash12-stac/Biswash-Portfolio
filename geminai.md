# Frontend-Only Rule (.tsx Only + MongoDB Backend Guardrails)

## Core Rule
- **Only create or edit `.tsx` files** for frontend/UI work (pages, layouts, sections, cards, modals, buttons, and client UI components).
- **Do NOT edit `.ts` files** that belong to the backend, API routes, MongoDB connection/models, authentication, or server logic.

## Strictly Protected (Never Modify)
- Any file under `app/api/**/*.ts` or `src/app/api/**/*.ts`
- Any MongoDB connection, Mongoose/Native driver setup, models, schemas, or seed scripts (`**/db*.ts`, `**/mongo*.ts`, `**/models/**/*.ts`, `**/schemas/**/*.ts`, `**/scripts/**/*.ts`)
- Any Server Action (`"use server"`), `middleware.ts`, or `.env*` files

## If Backend or Schema Changes Are Needed
- Do NOT write or modify `.ts` backend/database files.
- Instead, state clearly which MongoDB fields, API endpoint, or request/response payload is needed so I can handle the `.ts` backend side separately.

## Verification
- After editing `.tsx` files, check for TypeScript/UI issues without altering backend `.ts` files.