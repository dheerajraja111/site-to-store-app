# Steps

- Setting up React and tailwind

- Install packages

- Routing, API Client, API State, Local State
  - npm install react-router-dom axios @tanstack/react-query zustand

- Shadcn UI (dependencies like lucide-react for icons)
  - npm install lucide-react class-variance-authority clsx tailwind-merge

  - lucide-react: Its an icon library. Shadcn uses this library by default for all the icons. It is very lightweight.

  - class-variance-authority (cva): It is used to manage component's variants. For example Different button types with different sizes. CVA manages and stores all these tailwind classes into a systematic object CVA.
  - clsx: This is a small utility that is used to connect conditional classes cleanly. For example if order is delayed then show it in red, otherwise green. CLSX handles this elegantly.
  - tailwind-merge: It basically manages the tailwind classes inside a react component. For example in a button component you've added px-4, but from outside you have sent px-2, then browser will get confused. So it removes the older class px-4 and apply the new px-2, without any style conflicts.

- Mock the json server using the command:
  npx json-server --watch public/mock/db.json --port 3001

- Write utils.ts

-
