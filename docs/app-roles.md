# App Roles

The Freelance Quote Calculator has **one role**.

## R-1: Freelancer

A Freelancer is an independent professional who works directly with Clients and prices their own projects using an hourly rate they already charge. They can enter their rate and currency, build lists of Tasks and Expenses, set a Contingency, read a live breakdown, copy a complete Quote and start a new one. They must never be shown or able to copy a Quote Total while any entry is missing or invalid.

*Example persona:* Alex, an independent freelancer who estimates and prices his own projects. Alex is used in the jobs and user stories. The role is always the Freelancer.

## Why there is only one role

The **Client** receives the Quote that the Freelancer copies and sends, but never uses the app. The brief defines a role as "who uses the app", so the Client is not a role. The app has no accounts, no shared views and no Client-facing screens. Every person who opens it is a Freelancer working on their own Quote.

Terminology (Freelancer, Client, Quote, Quote Total, Task, Expense, Contingency and others) is defined in [`CONTEXT.md`](../CONTEXT.md).
