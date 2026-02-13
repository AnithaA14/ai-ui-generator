# Ryze AI – Deterministic UI Generator (Claude-Code Style)

## Overview
This project is a full-stack deterministic UI generator.
A user can describe UI intent in natural language, and the system generates working UI code using only a fixed component library.

## Architecture
- Next.js App Router
- API route `/api/agent`
- Multi-step agent pipeline:
  1. Planner → creates JSON plan
  2. Generator → produces React code
  3. Explainer → explains decisions

## Deterministic Component System
Allowed components:
- Button
- Card
- Input
- Table
- Modal
- Sidebar
- Navbar
- Chart

The AI is not allowed to create new components.

## Safety
- Prompt injection basic detection
- Component whitelist validation
- Inline style blocked
- Tailwind className blocked
- Unsafe JS patterns blocked

## Setup
1. Install dependencies
```bash
npm install
