# Lie Nino Design System

## Project Principles

- Mobile First
- Responsive by default
- Reusable Components
- Architecture First
- No Hard-code
- SEO Ready
- Accessibility Ready
- Next.js Best Practices

---

# Folder Structure

```
src
│
├── app
├── components
│   ├── layout
│   └── ui
├── sections
├── constants
├── data
├── services
├── hooks
├── lib
├── styles
├── types
└── utils
```

---

# Development Flow

```
Requirement
    ↓
Architecture
    ↓
Types
    ↓
Constants
    ↓
Data / Service
    ↓
UI Components
    ↓
Sections
    ↓
Pages
    ↓
Responsive
    ↓
SEO
    ↓
Commit
```

---

# Foundation Components

## Layout

- Container

---

## Navigation

- Logo

---

## Typography

- SectionTitle

---

## Form

- Button
- Input

---

## Data Display

- Card

---

# Component Rules

## Container

Responsibility:

- Limit page width
- Handle responsive padding

Never:

- Contain business logic

---

## Button

Responsibility:

- Reusable button

Variants:

- primary
- secondary
- outline

Sizes:

- sm
- md
- lg

---

## Logo

Responsibility:

- Display brand identity

Used in:

- Navbar
- Footer

---

## SectionTitle

Responsibility:

- Eyebrow
- Heading
- Description

Alignment:

- left
- center

---

## Card

Responsibility:

Base component for:

- Cake Card
- Gallery Card
- Review Card

---

## Input

Responsibility:

Reusable form field

Used in:

- Contact
- Newsletter
- Order Form

---

# Coding Rules

- Use TypeScript.
- Use Next.js App Router.
- Use next/image for content images.
- Use semantic HTML.
- No duplicated Tailwind classes.
- No hard-coded data inside sections.
- Responsive from the first implementation.
- One component = one responsibility.

---

# Git Convention

Branch:

- main
- develop
- feature/\*

Commit:

- feat(...)
- fix(...)
- refactor(...)
- chore(...)

```

```
