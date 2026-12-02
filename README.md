# Brick by Brick

A cozy planner starter built with Vite and plain HTML, CSS, and JavaScript.

## Local setup

1. Install Node.js 22.12 or newer and npm.
2. Run `npm install` in this folder.
3. Run `npm run dev` and open the local URL Vite prints.
4. Visit `/` for My Day, `/login` to try both account views, and `/contact` for About & Contact.

Run `npm run build` for the production build and `npm run preview` to serve it locally. A static host needs to serve `index.html` for the three routes.

The account forms are prototypes. They open the planner after browser validation, and passwords are neither saved nor sent. Planner tasks and progress are saved in the current browser. The contact button shows a status message until a creator address is configured. Screenshot-derived artwork is in `public/assets`.

## Codex Prompt Log

### 2026-12-02

~~~text
Start my Brick by Brick website in this folder. Use Vite with plain HTML, CSS, and JavaScript.\
Make /login, /, and /contact. Use my screenshots for the layout. Put Log In and Create Account\
on /login. Make a public/assets folder. Add a .gitignore for dependencies, build files, local\
settings, and secrets. Make a README with setup steps and a Codex Prompt Log. Save this\
prompt in the log. Ask me to test before committing.
~~~

### 2026-12-02

~~~text
Use my Figma file or screenshots to make docs/figma-screen-checklist.md. Give each screen\
and popup its own row. Write its name, what opens it, what appears, and where Back or Close\
goes. Include empty, loading, and confirmation screens from the design. Ask me for any\
screenshots you need. Add this prompt to README.
~~~
