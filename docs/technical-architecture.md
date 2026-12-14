# Technical architecture — contributor overview

The live application uses Next.js and TypeScript for application logic and routes, React for the interface, CSS modules for styling, Supabase for authentication and persistent data, and Vercel for hosting. Institutional sign-in uses Google accounts associated with the institute. Permissions control access to restricted features.

This is a deliberately high-level overview for planning, not a production setup guide.

```mermaid
flowchart LR
    U[Student browser] --> W[CAMPUS web application]
    W --> S[Authentication and authorised data services]
    S --> D[Persistent data]
    W --> R[Student-facing views]
    P[Innovation prototype with mock data] -.- V[Maintainership review]
    V -. approved integration .-> W
```

## Design implications

| Concern | Research direction |
| --- | --- |
| Data quality | Identify the source, academic session, branch, semester and version of syllabus or timetable data. |
| Performance | Examine page loading, perceived response time, navigation, image size and mobile experience; measure before proposing fixes. |
| Accessibility | Use semantic controls, keyboard flows, appropriate contrast, responsive layout and meaningful error messages. |
| Privacy | Keep accounts, personal academic records and applicant information within appropriate boundaries. |
| Reliability | Plan empty states, interrupted requests, duplicate actions, and recovery from validation errors. |
| Integration | Specify required inputs, outputs and dependencies, without requesting production credentials. |

## Working with prototypes

The [Academic Lab](../prototypes/academic-lab/README.md) is a completely standalone browser example using mock content. It does not import live code or use any real student account. Research experiments should follow the same isolation pattern.

A proposal that needs backend support should explain the intended data contract and permissions conceptually. Maintainers can evaluate integration separately.
