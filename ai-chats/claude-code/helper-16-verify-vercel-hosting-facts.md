# Helper 16: Verify Vercel hosting facts

| | |
|---|---|
| Tool | Claude Code helper agent (`web-fetch`), model `claude-haiku-5-5` |
| Time | 29 December 2026, 22:46:29 IST to 29 December 2026, 22:47:31 IST |
| Contains | 19 tool calls |
| Agent ID | `agent-aebbc4fddf4c7dfb1` |

[All conversations](../README.md)

Claude started this helper during the main session to read web pages. The task below was written by Claude, not by the user.

---

## Task from Claude · 29 December 2026, 22:46:29 IST

Using only official Vercel docs (vercel.com/docs), answer each question with a short exact quote and the URL. If a page doesn't say, state that; do not guess.

1. With no framework ("Other" preset) and no build script, is the `public` directory what gets served, so files outside it aren't served? (try https://vercel.com/docs/builds/configure-a-build )
2. For plain Node.js functions in `/api` without a framework: which handler export forms are supported in .js files (e.g. `export function GET(request)` or `export default { fetch }`), and does package.json "type":"module" work? (https://vercel.com/docs/functions/runtimes/node-js and https://vercel.com/docs/functions/functions-api-reference )
3. Are files imported by a function from elsewhere in the project (e.g. ../public/js/x.js) included automatically? (Node.js runtime / file tracing docs, vercel.json includeFiles)
4. `vercel.json`: exact property to set region to Mumbai (`regions: ["bom1"]`) and does it apply to preview deployments also? (https://vercel.com/docs/project-configuration/vercel-json , https://vercel.com/docs/functions/configuring-functions/region )
5. System env variable VERCEL_REGION: is it available at function runtime and what does it contain? VERCEL_ENV? (https://vercel.com/docs/environment-variables/system-environment-variables )
6. Environment variables: can one be limited to Preview only, or even to one preview branch? What are "sensitive" environment variables, which environments support them, and can they be read back later? (https://vercel.com/docs/environment-variables , https://vercel.com/docs/environment-variables/sensitive-environment-variables )
7. Vercel Authentication / Standard Protection: on Hobby, are preview deployment URLs login-protected by default for new projects while the production domain is public? (https://vercel.com/docs/deployment-protection and .../methods-to-protect-deployments/vercel-authentication )
8. Git integration with GitHub: does pushing a non-production branch create a preview deployment, and main a production deployment? What is Git Fork Protection (outside pull requests on public repos and environment variables)? (https://vercel.com/docs/git , https://vercel.com/docs/git/vercel-for-github , https://vercel.com/docs/project-configuration/git-settings or security settings)
9. Instant Rollback on the Hobby plan: what's allowed? (https://vercel.com/docs/instant-rollback ) How to delete a deployment, and does deleting a Git branch delete its preview deployment? (https://vercel.com/docs/deployments/managing-deployments )
10. Default and maximum function duration on Hobby, and how long Hobby runtime logs are kept.

### Helper · 29 December 2026, 22:46:31 IST

I'll start with the pages you listed, in parallel batches.

<details>
<summary>Tool call 1 · WebFetch: https://vercel.com/docs/builds/configure-a-build · 22:46:32</summary>

**url:** `https://vercel.com/docs/builds/configure-a-build`

**prompt:**

```text
Quote exactly what this page says about the "Other" framework preset, the public directory, whether files outside the output directory are served, and what happens when there is no build script. Include exact short quotes and any relevant defaults.
```

</details>

<details>
<summary>Output of tool call 1 · 22:46:32</summary>

````text
Fetched https://vercel.com/docs/builds/configure-a-build (HTTP 200 OK, text/markdown, 31936 characters).
<fetched-web-content>
---
title: Configuring a Build
description: Vercel automatically configures the build settings for many front-end frameworks, but you can also customize the build according to your requirements.
url: "https://vercel.com/docs/builds/configure-a-build"
docs_index: /llms.txt
lastUpdated: 2026-12-15
navTitle: "Configuring a Build"
related:
  - /docs/deployments
  - /docs/functions/runtimes/node-js/node-js-versions
  - /docs/builds/managing-builds
  - /docs/project-configuration/vercel-json
  - /docs/projects
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

When you make a [deployment](/docs/deployments), Vercel **builds** your project. During this time, Vercel performs a "shallow clone" on your Git repository using the command `git clone --depth=10 (...)` and fetches ten levels of git commit history. This means that only the latest ten commits are pulled and not the entire repository history.

Vercel automatically configures the build settings for many front-end frameworks, but you can also customize the build according to your requirements.

To configure your Vercel build with customized settings, choose a project from the [dashboard](/dashboard) and go to its **Settings** section in the sidebar.

The **Build and Deployment** section of the Settings tab offers the following options to customize your build settings:

- [Framework Settings](#framework-settings)
- [Root Directory](#root-directory)
- [Node.js Version](/docs/functions/runtimes/node-js/node-js-versions#setting-the-node.js-version-in-project-settings)
- [Prioritizing Production Builds](/docs/builds/managing-builds#prioritize-production-builds)
- [On-Demand Concurrent Builds](/docs/builds/managing-builds#on-demand-concurrent-builds)

## Framework Settings

If you'd like to override the settings or specify a different framework, you can do so from
the **Framework Settings** section.

![](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/deployments/build-step/framework-settings-light.png)

Framework settings.

### Framework Preset

You have a wide range of frameworks to choose from, including Next.js, Svelte, and Nuxt. In several use cases, Vercel automatically detects your project's framework and sets the best settings for you.

Inside the Framework Preset settings, use the drop-down menu to select the framework of your choice. This selection will be used for **all deployments** within your Project. The available frameworks are listed below:

- **Angular**: Angular is a TypeScript-based cross-platform framework from Google.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/angular) · [View Demo](https://angular-template.vercel.app)

- **Astro**: Astro is a new kind of static site builder for the modern web. Powerful developer experience meets lightweight output.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/astro) · [View Demo](https://astro-template.vercel.app)

- **Brunch**: Brunch is a fast and simple webapp build tool with seamless incremental compilation for rapid development.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/brunch) · [View Demo](https://brunch-template.vercel.app)

- **Container**: Deploy any project as a container image built from a Dockerfile.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/container)

- **React**: Create React App allows you to get going with React in no time.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/create-react-app) · [View Demo](https://create-react-template.vercel.app)

- **Django**: Django is a high-level Python web framework that encourages rapid development and clean, pragmatic design.&#x20;

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/django)

- **Docusaurus (v1)**: Docusaurus makes it easy to maintain Open Source documentation websites.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/docusaurus) · [View Demo](https://docusaurus-template.vercel.app)

- **Docusaurus (v2+)**: Docusaurus makes it easy to maintain Open Source documentation websites.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/docusaurus-2) · [View Demo](https://docusaurus-2-template.vercel.app)

- **Dojo**: Dojo is a modern progressive, TypeScript first framework.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/dojo) · [View Demo](https://dojo-template.vercel.app)

- **Eleventy**: 11ty is a simpler static site generator written in JavaScript, created to be an alternative to Jekyll.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/eleventy) · [View Demo](https://eleventy-template.vercel.app)

- **Elysia**: Ergonomic framework for humans

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/elysia)

- **Ember.js**: Ember.js helps webapp developers be more productive out of the box.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/ember) · [View Demo](https://ember-template.vercel.app)

- **eve**: A filesystem-first framework for durable backend agents on Vercel.

  [Deploy](https://vercel.com/new/clone?demo-title=eve+Chat+Template\&demo-description=A+persisted+Next.js+chat+template+for+eve%2C+built+with+shadcn%2Fui%2C+Tailwind+CSS%2C+Streamdown%2C+Better+Auth%2C+Drizzle%2C+and+Neon.\&demo-url=https%3A%2F%2Feve-chat-template.labs.vercel.dev%2F\&demo-image=%2F%2Fimages.ctfassets.net%2Fe5382hct74si%2FYXYTquqpBmvVFbASdIvrC%2F04d5a87ebe706ed31adc65193f3b4cdd%2Feve-chat__1_.png\&project-name=eve+Chat+Template\&repository-name=eve-chat-template\&repository-url=https%3A%2F%2Fgithub.com%2Fvercel-labs%2Feve-chat-template\&from=templates\&skippable-integrations=1) · [View Demo](https://eve-chat-template.labs.vercel.dev/)

- **Express**: Fast, unopinionated, minimalist web framework for Node.js

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/express) · [View Demo](https://express-vercel-example-demo.vercel.app/)

- **Factory (Eve)**: A software factory built with Eve.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/factory-eve)

- **FastAPI**: FastAPI framework, high performance, easy to learn, fast to code, ready for production

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/fastapi) · [View Demo](https://vercel-fastapi-gamma-smoky.vercel.app/)

- **FastHTML**: The fastest way to create an HTML app

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/fasthtml) · [View Demo](https://fasthtml-template.vercel.app)

- **Fastify**: Fast and low overhead web framework, for Node.js

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/fastify)

- **Flask**: The Python micro web framework

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/flask)

- **Gatsby.js**: Gatsby helps developers build blazing fast websites and apps with React.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/gatsby) · [View Demo](https://gatsby.vercel.app)

- **Go**: An open-source programming language supported by Google.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/go)

- **Gridsome**: Gridsome is a Vue.js-powered framework for building websites & apps that are fast by default.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/gridsome) · [View Demo](https://gridsome-template.vercel.app)

- **H3**: Universal, Tiny, and Fast Servers

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/h3)

- **Hexo**: Hexo is a fast, simple & powerful blog framework powered by Node.js.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/hexo) · [View Demo](https://hexo-template.vercel.app)

- **Hono**: Web framework built on Web Standards

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/hono) · [View Demo](https://hono.vercel.dev)

- **Hugo**: Hugo is the world’s fastest framework for building websites, written in Go.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/hugo) · [View Demo](https://hugo-template.vercel.app)

- **Hydrogen (v1)**: React framework for headless commerce

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/hydrogen) · [View Demo](https://hydrogen-template.vercel.app)

- **Ionic Angular**: Ionic Angular allows you to build mobile PWAs with Angular and the Ionic Framework.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/ionic-angular) · [View Demo](https://ionic-angular-template.vercel.app)

- **Ionic React**: Ionic React allows you to build mobile PWAs with React and the Ionic Framework.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/ionic-react) · [View Demo](https://ionic-react-template.vercel.app)

- **Jekyll**: Jekyll makes it super easy to transform your plain text into static websites and blogs.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/jekyll) · [View Demo](https://jekyll-template.vercel.app)

- **Koa**: Expressive middleware for Node.js using ES2017 async functions

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/koa)

- **Mastra**: Build AI agents with a modern TypeScript stack

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/mastra)

- **Middleman**: Middleman is a static site generator that uses all the shortcuts and tools in modern web development.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/middleman) · [View Demo](https://middleman-template.vercel.app)

- **NestJS**: Framework for building efficient, scalable Node.js server-side applications

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/nestjs)

- **Next.js**: Next.js makes you productive with React instantly — whether you want to build static or dynamic sites.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/nextjs) · [View Demo](https://nextjs-template.vercel.app)

- **Nitro**: Nitro is a next generation server toolkit.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/nitro) · [View Demo](https://nitro-template.vercel.app)

- **Node**: Node.js is a JavaScript runtime built on Chrome's V8 JavaScript engine.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/node)

- **Nuxt**: Nuxt is the open source framework that makes full-stack development with Vue.js intuitive.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/nuxtjs) · [View Demo](https://nuxtjs-template.vercel.app)

- **Parcel**: Parcel is a zero configuration build tool for the web that scales to projects of any size and complexity.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/parcel) · [View Demo](https://parcel-template.vercel.app)

- **Polymer**: Polymer is an open-source webapps library from Google, for building using Web Components.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/polymer) · [View Demo](https://polymer-template.vercel.app)

- **Preact**: Preact is a fast 3kB alternative to React with the same modern API.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/preact) · [View Demo](https://preact-template.vercel.app)

- **Python**: Python is a programming language that lets you work quickly and integrate systems more effectively.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/python)

- **React Router**: Declarative routing for React

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/react-router) · [View Demo](https://react-router-v7-template.vercel.app)

- **RedwoodJS**: RedwoodJS is a full-stack framework for the Jamstack.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/redwoodjs) · [View Demo](https://redwood-template.vercel.app)

- **Remix**: Build Better Websites

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/remix) · [View Demo](https://remix-run-template.vercel.app)

- **Saber**: Saber is a framework for building static sites in Vue.js that supports data from any source.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/saber)

- **Sanity**: The back-end built for AI content operations. Power web, mobile, and agentic applications at scale.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/sanity) · [View Demo](https://template-studio-clean.sanity.dev)

- **Sanity (v2 - legacy)**: The structured content platform.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/sanity-v2) · [View Demo](https://sanity-studio-template.vercel.app)

- **Scully**: Scully is a static site generator for Angular.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/scully) · [View Demo](https://scully-template.vercel.app)

- **Services**: Multiple services deployed as serverless functions within your project.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/services)

- **SolidStart (v0)**: Simple and performant reactivity for building user interfaces.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/solidstart) · [View Demo](https://solid-start-template.vercel.app)

- **SolidStart (v1)**: Simple and performant reactivity for building user interfaces.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/solidstart-1) · [View Demo](https://solid-start-template.vercel.app)

- **Stencil**: Stencil is a powerful toolchain for building Progressive Web Apps and Design Systems.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/stencil) · [View Demo](https://stencil.vercel.app)

- **Storybook**: Frontend workshop for UI development

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/storybook)

- **SvelteKit**: SvelteKit is a framework for building web applications of all sizes.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/sveltekit-1) · [View Demo](https://sveltekit-1-template.vercel.app)

- **TanStack Start**: Full-stack Framework powered by TanStack Router for React and Solid.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/tanstack-start)

- **TanStack Start**: Full-stack Framework powered by TanStack Router imported from Lovable

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/tanstack-start-lovable)

- **UmiJS**: UmiJS is an extensible enterprise-level React application framework.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/umijs) · [View Demo](https://umijs-template.vercel.app)

- **Vite**: Vite is a new breed of frontend build tool that significantly improves the frontend development experience.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/vite) · [View Demo](https://vite-vue-template.vercel.app)

- **VitePress**: VitePress is VuePress' little brother, built on top of Vite.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/vitepress) · [View Demo](https://vitepress-starter-template.vercel.app)

- **Vue.js**: Vue.js is a versatile JavaScript framework that is as approachable as it is performant.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/vue) · [View Demo](https://vue-template.vercel.app)

- **VuePress**: Vue-powered Static Site Generator

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/vuepress) · [View Demo](https://vuepress-starter-template.vercel.app)

- **xmcp**: The MCP framework for building AI-powered tools

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/xmcp) · [View Demo](https://xmcp-template.vercel.app/)

- **Zola**: Everything you need to make a static site engine in one binary.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/zola) · [View Demo](https://zola-template.vercel.app)

However, if no framework is detected, "Other" will be selected. In this case, the Override toggle for the Build Command will be enabled by default so that you can enter the build command manually. The remaining deployment process is that for default frameworks.

If you would like to override Framework Preset for a **specific deployment**, add [`framework`](/docs/project-configuration/vercel-json#framework) to your `vercel.json` configuration.

#### Deploying Storybook alongside your application

[Storybook](https://storybook.js.org/) has its own Framework Preset. Storybook usually lives in the same repository as an application that uses another framework, so Vercel selects the application's framework when it detects both. To deploy Storybook as its own site:

1. Create a second [project](/docs/projects) from the same Git repository, and set its [root directory](#root-directory) to the directory that contains your `.storybook` folder
2. In the new project's **Framework Settings**, select **Storybook** as the Framework Preset
3. Deploy the project

With the Storybook preset, Vercel runs `storybook build` as the Build Command and serves the static site from the `storybook-static` Output Directory. If your Storybook build uses a different command or output directory, override the [Build Command](#build-command) and [Output Directory](#output-directory) in the same settings.

Each push then creates a deployment for both projects, so every pull request gets a preview URL for the application and another for your component library.

### Build Command

Vercel uses your framework's default Build Command unless you override it. With [Next.js](https://nextjs.org/), Vercel runs the `build` script in `package.json` if it exists and falls back to `next build` otherwise.

To change the command for the whole project, turn on **Override** for **Build Command** and enter your command. The `buildCommand` property in [`vercel.json`](/docs/project-configuration/vercel-json#buildcommand) or [`vercel.ts`](/docs/project-configuration/vercel-ts#buildcommand) takes precedence over the dashboard setting for deployments from that commit.

> **Note:**
>
> If you update the **Override** setting, it will be applied on your next
> deployment.

#### Conditional build commands

To run a different build command for each environment or Git branch, set **Build Command** to `sh vercel.sh`. To cancel a deployment instead, use the [Ignored Build Step](/docs/project-configuration/project-settings#ignored-build-step). Exiting the Build Command with `0` signals success.

This example runs a production or staging build based on the environment, then checks for the `docs` branch on other deployments. Define the corresponding npm scripts in `package.json` and commit `vercel.sh` in your project's [Root Directory](#root-directory):

```bash title="vercel.sh"
if [ "$VERCEL_ENV" = "production" ]; then
  npm run build:production
elif [ "$VERCEL_TARGET_ENV" = "staging" ]; then
  npm run build:staging
elif [ "$VERCEL_GIT_COMMIT_REF" = "docs" ]; then
  npm run build:docs
else
  npm run build
fi
```

`VERCEL_ENV` is `production`, `preview`, or `development`. It reports `preview` for [custom environments](/docs/deployments/environments#custom-environments). Use `VERCEL_TARGET_ENV` to read the environment name. For pushes to deploy to `staging`, open **Settings** > **Environments**, select `staging`, and set **Branch Tracking** to match your branch. `VERCEL_GIT_COMMIT_REF` holds the Git branch name regardless of the environment.

To keep the command in Git, add `"buildCommand": "sh vercel.sh"` to `vercel.json` or `buildCommand: 'sh vercel.sh'` to the `config` export in `vercel.ts`. Use only one configuration file.

To test a `staging` build locally, [pull the project settings and environment variables](/docs/cli/pull) and [build for the same environment](/docs/cli/build#environment). If you use `vercel build --target=staging` in an older script, switch to `--environment=staging`:

```bash
vercel pull --environment=staging
vercel build --environment=staging
```

If the script runs the wrong command, [enable access to system environment variables](/docs/environment-variables/system-environment-variables#enable-system-environment-variables) and print the branch and environment names in your build logs. If you get a permission error, use `sh vercel.sh` so the script doesn't need execute permission. Vercel ignores dashboard build settings when `vercel.json` contains a legacy [`builds` array](/docs/project-configuration/vercel-json#builds).

#### Set a custom build timeout

Vercel ends a build when it reaches the [maximum build duration](/docs/builds#limits-and-resources). To fail a build sooner, wrap your Build Command with the Linux [`timeout`](https://man7.org/linux/man-pages/man1/timeout.1.html) command. `timeout` runs a command and ends it after the duration you set.

For example, this Build Command stops a Next.js build that runs for longer than 15 minutes:

```bash title="Build Command"
timeout 15m next build
```

The duration is a number with an optional unit: `s` for seconds, `m` for minutes, or `h` for hours. Without a unit, `timeout` reads the number as seconds.

When the build runs past the duration, `timeout` ends it with exit status `124`. The deployment fails, and the build logs show this error:

**Source language:** `txt`

```text
Error: Command "timeout 15m next build" exited with 124
```

To find the command to wrap, check the Build Command in your project settings or the [`buildCommand`](/docs/project-configuration/vercel-json#buildcommand) value in `vercel.json`. If neither is set, wrap your framework's default build command.

### Output Directory

After building a project, most frameworks output the resulting build in a directory. Only the contents of this **Output Directory** will be served statically by Vercel.

If Vercel detects a framework, the output directory will automatically be configured.

> **Note:**
>
> If you update the **Override** setting, it will be applied on your next
> deployment.

For projects that [do not require building](#skip-build-step), you might want to serve the files in the root directory. In this case, do the following:

- Choose "Other" as the Framework Preset. This sets the output directory as `public` if it exists or `.` (root directory of the project) otherwise
- If your project doesn’t have a `public` directory, it will serve the files from the root directory
- Alternatively, you can turn on the **Override** toggle and leave the field empty (in which case, the build step will be skipped)

If you would like to override the Output Directory for a **specific deployment**, add [`outputDirectory`](/docs/project-configuration/vercel-json#outputdirectory) to your `vercel.json` configuration.

### Install Command

Vercel auto-detects the install command during the build step. It installs dependencies from `package.json`, including `devDependencies` ([which can be excluded](/docs/deployments/troubleshoot-a-build#excluding-development-dependencies)). If `devDependencies` are missing during a build, see [Missing development dependencies](/docs/deployments/troubleshoot-a-build#missing-development-dependencies). The install path is set by the [root directory](#root-directory).

The install command can be managed in two ways: through a project override, or per-deployment. See [manually specifying a package manager](/docs/package-managers#manually-specifying-a-package-manager) for more details.

To learn what package managers are supported on Vercel, see the [package manager support](/docs/package-managers) documentation.

#### Corepack

> **Warning:**
>
> Corepack is considered
> [experimental](https://nodejs.org/docs/latest-v16.x/api/documentation.html#stability-index)
> and therefore, breaking changes or removal may occur in any future release of
> Node.js.

[Corepack](https://nodejs.org/docs/latest-v16.x/api/corepack.html) is an experimental tool that allows a Node.js project to pin a specific version of a package manager.

You can enable Corepack by adding an [environment variable](/docs/environment-variables) with name `ENABLE_EXPERIMENTAL_COREPACK` and value `1` to your Project.

Then, set the [`packageManager`](https://nodejs.org/docs/latest-v16.x/api/packages.html#packagemanager) property in the `package.json` file in the root of your repository. For example:

```json title="package.json"
{
  "packageManager": "pnpm@7.5.1"
}
```

A `package.json` file with [pnpm](https://pnpm.io/)
version 7.5.1

If an install step that uses Corepack fails with `Cannot find matching keyid`, see [Corepack cannot find matching keyid](/docs/errors/error-list#corepack-cannot-find-matching-keyid).

#### Custom Install Command for your API

The Install Command defined in the Project Settings will be used for front-end frameworks that support Vercel functions for APIs.

If you're using [Vercel functions](/docs/functions) defined in the natively supported `api` directory, a different Install Command will be used depending on the language of the Vercel Function.

For Node.js functions, you can replace this Install Command in `vercel.json`. Add the `installCommand` property to the [`functions`](/docs/project-configuration/vercel-json#functions) entry whose glob pattern matches your functions. An empty string skips the install. You cannot customize the Install Command for other runtimes.

For example, this configuration installs dependencies with `pnpm install` for the JavaScript functions in the `api` directory:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "functions": {
    "api/**/*.js": {
      "installCommand": "pnpm install"
    }
  }
}
```

This property is separate from the top-level [`installCommand`](/docs/project-configuration/vercel-json#installcommand) property, which overrides the Install Command in Project Settings.

### Development Command

This setting is relevant only if you’re using `vercel dev` locally to develop your project. Use `vercel dev` only if you need to use Vercel platform features like [Vercel functions](/docs/functions). Otherwise, it's recommended to use the development command your framework provides (such as `next dev` for Next.js).

The Development Command settings allow you to customize the behavior of `vercel dev`. If Vercel detects a framework, the development command will automatically be configured.

If you’d like to use a custom command for `vercel dev`, you can turn on the **Override** toggle. Please note the following:

- If you specify a custom command, your command must pass your framework's `$PORT` variable (which contains the port number). For example, in [Next.js](https://nextjs.org/) you should use: `next dev --port $PORT`
- If the development command is not specified, `vercel dev` will fail. If you've selected "Other" as the framework preset, the default development command will be empty
- You must create a deployment and have your local project linked to the project on Vercel (using `vercel`). Otherwise, `vercel dev` will not work correctly

If you would like to override the Development Command, add [`devCommand`](/docs/project-configuration/vercel-json#devcommand) to your `vercel.json` configuration.

### Skip Build Step

Some static projects do not require building. For example, a website with only HTML/CSS/JS source files can be served as-is.

In such cases, you should:

- Specify "Other" as the framework preset
- Enable the **Override** option for the Build Command
- Leave the Build Command empty

This prevents running the build, and your content is served directly.

## Root Directory

In some projects, the top-level directory of the repository may not be the root directory of the app you’d like to build. For example, your repository might have a front-end directory containing a stand-alone [Next.js](https://nextjs.org/) app.

For such cases, you can specify the project Root Directory. If you do so, please note the following:

- By default, your build can access files outside of that directory, and your commands can use `..` to move up a level. If you turn off **Include files outside the root directory in the Build Step** in the **Root Directory** settings, your build cannot access files outside of that directory
- This setting also applies to [Vercel CLI](/docs/cli). Instead of running `vercel <directory-name>` to deploy, specify `<directory-name>` here so you can just run `vercel`

To configure the Root Directory:

1. Navigate to the **Build and Deployment** page of your **Project Settings**
2. Scroll down to **Root Directory**
3. Enter the path to the root directory of your app
4. Click **Save** to apply the changes

> **Note:**
>
> If you update the root directory setting, it will be applied on your next
> deployment.

#### Skipping unaffected projects

In a monorepo, you can [skip deployments](/docs/monorepos#skipping-unaffected-projects) for projects that were not affected by a commit. To configure:

1. Navigate to the **Build and Deployment** page of your **Project Settings**
2. Scroll down to **Root Directory**
3. Enable the **Skip deployment** switch

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
````

</details>

<details>
<summary>Tool call 2 · WebFetch: https://vercel.com/docs/functions/runtimes/node-js · 22:46:32</summary>

**url:** `https://vercel.com/docs/functions/runtimes/node-js`

**prompt:**

```text
Quote exactly which handler export forms are supported for Node.js functions (e.g. export function GET, export default with fetch, module.exports handler), and whether package.json "type": "module" is supported and how. Include exact short quotes.
```

</details>

<details>
<summary>Output of tool call 2 · 22:46:33</summary>

````text
Fetched https://vercel.com/docs/functions/runtimes/node-js (HTTP 200 OK, text/markdown, 12957 characters).
<fetched-web-content>
---
title: Using the Node.js Runtime with Vercel Functions
description: Look up Node.js handler signatures, request and response helpers, and dependency installation for JavaScript and TypeScript Vercel Functions.
url: "https://vercel.com/docs/functions/runtimes/node-js"
docs_index: /llms.txt
lastUpdated: 2026-12-16
navTitle: "Node.js"
related:
  - /docs/functions/configuring-functions/runtime
  - /docs/functions/functions-api-reference
  - /docs/fluid-compute
  - /docs/frameworks/backend/hono
  - /docs/routing/rewrites
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

Vercel Functions use [Node.js by default](/docs/functions/configuring-functions/runtime#node.js) for JavaScript and TypeScript. You can use a [Web handler](/docs/functions/functions-api-reference#function-signature) or a [Node.js handler](#node.js-request-and-response-objects) with request and response helpers.

## Create a Node.js function in /api

Vercel creates a separate function for each supported source file in the root `api/` directory. Avoid creating a separate function for each API endpoint. Keep related routes in a shared function so [Fluid compute](/docs/fluid-compute#optimized-concurrency) can reuse instances across routes and Vercel builds fewer functions.

For example, you can use [Next.js Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers), a framework with routing support such as [Hono](/docs/frameworks/backend/hono), or define a single [`fetch` handler](/docs/functions/functions-api-reference?framework=other\&language=ts#fetch-web-standard) that receives requests for all HTTP methods and routes them by URL pathname. Keep shared utilities and route modules outside `api/` and import them from your function entry point.

Create a shared API entry point in the root `api/` directory using the [`fetch` Web Standard export](/docs/functions/functions-api-reference?framework=other\&language=ts#fetch-web-standard). As your API grows, add routing logic to this handler and configure [rewrites](/docs/routing/rewrites) to send related API paths to the same function:

```ts title="api/index.ts"
export default {
  fetch(request: Request) {
    return new Response('Hello from Vercel!');
  },
};
```

Alternatively, you can export each HTTP method as a separate export instead of using the `fetch` Web Standard export:

```ts title="api/index.ts"
export function GET(request: Request) {
  return new Response('Hello from Vercel!');
}
```

> **Note:**
>
> To use native ES modules in JavaScript handlers, use `.mjs` (for example,
> `api/index.mjs`) or set `"type": "module"` in the nearest `package.json`.
> Otherwise, Vercel compiles ES module syntax in `.js` files to CommonJS.

Check the [Functions API reference](/docs/functions/functions-api-reference) for handler signatures. For custom build steps and private npm packages, see [advanced Node.js configuration](/docs/functions/runtimes/node-js/advanced-node-configuration).

## Supported APIs

Vercel Functions using the Node.js runtime support [all Node.js APIs](https://nodejs.org/docs/latest/api/), including the web-standard [`Request` and `Response` APIs](/docs/functions/functions-api-reference#function-signature).

For functions with large dependencies, check the [bundle size limits](/docs/functions/limitations#bundle-size-limits).

## Node.js version

Choose a [supported Node.js version](/docs/functions/runtimes/node-js/node-js-versions) in your project settings. The `engines.node` field in `package.json` overrides that selection.

## Node.js dependencies

For dependencies listed in a `package.json` file at the root of a project, Vercel checks for lockfiles in the following order and uses the first match:

- If `yarn.lock` and either `bun.lock` or `bun.lockb` are present, `bun install` is executed
- If `yarn.lock` is present, `yarn install` is executed
- If `pnpm-lock.yaml` is present, `pnpm install` is executed
  - See [supported package managers](/docs/package-managers#supported-package-managers) for pnpm detection details
- If `package-lock.json` is present, `npm install` is executed
- If `bun.lock` or `bun.lockb` is present, `bun install` is executed
- If `vlt-lock.json` is present, `vlt install` is executed
- Otherwise, `npm install` is executed

If you need to select a specific version of a package manager, see [corepack](/docs/builds/configure-a-build#corepack).

## Using TypeScript with the Node.js runtime

The Node.js runtime supports TypeScript files inside the `/api` directory.

For example, export a `fetch` handler from `api/hello.ts`:

```typescript title="api/hello.ts"
export default {
  async fetch(request: Request) {
    const url = new URL(request.url);
    const name = url.searchParams.get('name') || 'World';

    return Response.json({ message: `Hello ${name}!` });
  },
};
```

You can use a `tsconfig.json` file at the root of your project to configure the TypeScript compiler. Most options are supported aside from ["Path Mappings"](https://www.typescriptlang.org/docs/handbook/module-resolution.html#path-mapping) and ["Project References"](https://www.typescriptlang.org/docs/handbook/project-references.html).

## Node.js request and response objects

Node.js handlers that take `(request, response)` receive an [`IncomingMessage`](https://nodejs.org/api/http.html#http_class_http_incomingmessage) and a [`ServerResponse`](https://nodejs.org/api/http.html#http_class_http_serverresponse). Web handlers such as `fetch(request)` receive a web-standard `Request` and return a `Response`.

### Node.js helpers

The following helpers apply to Node.js handlers with `(request, response)` parameters. For web-standard handlers, use the [Web APIs](/docs/functions/functions-api-reference#function-signature) instead:

| method                               | description                                                                                                                                                                                         | object   |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `request.query`                      | An object containing the request's [query string](https://en.wikipedia.org/wiki/Query_string), or `{}` if the request does not have a query string.                                                 | Request  |
| `request.cookies`                    | An object containing the cookies sent by the request, or `{}` if the request contains no cookies.                                                                                                   | Request  |
| [`request.body`](#request-body)      | The parsed request body, or `undefined` if the request has no `Content-Type` header or an unsupported one.                                                                                          | Request  |
| `response.status(code)`              | A function to set the status code sent with the response where `code` must be a valid [HTTP status code](https://en.wikipedia.org/wiki/List_of_HTTP_status_codes). Returns `response` for chaining. | Response |
| `response.send(body)`                | A function to set the content of the response where `body` can be a `string`, an `object` or a `Buffer`.                                                                                            | Response |
| `response.json(obj)`                 | A function to send a JSON response where `obj` is the JSON object to send.                                                                                                                          | Response |
| `response.redirect(url)`             | A function to redirect to the URL derived from the specified path with status code "307 Temporary Redirect".                                                                                        | Response |
| `response.redirect(statusCode, url)` | A function to redirect to the URL derived from the specified path, with specified [HTTP status code](https://en.wikipedia.org/wiki/List_of_HTTP_status_codes).                                      | Response |

In `api/hello.ts`, read `who` from the request body, query string, or cookies:

```ts title="api/hello.ts"
import { VercelRequest, VercelResponse } from "@vercel/node";

module.exports = (request: VercelRequest, response: VercelResponse) => {
  let who = 'anonymous';

  if (request.body && request.body.who) {
    who = request.body.who;
  } else if (request.query.who) {
    who = request.query.who;
  } else if (request.cookies.who) {
    who = request.cookies.who;
  }

  response.status(200).send(`Hello ${who}!`);
};
```

Example Node.js Vercel Function using the `request.query`, `request.cookies`,
and `request.body` helpers. It returns greetings for the user specified using
`response.send()`.

> **Note:**
>
> If needed, you can opt-out of Vercel providing `helpers` using [advanced
> configuration](/docs/functions/runtimes/node-js/advanced-node-configuration).

### Request body

Vercel parses `request.body` according to the `Content-Type` header:

| `Content-Type` header               | Value of `request.body`                                                                 |
| ----------------------------------- | --------------------------------------------------------------------------------------- |
| No header                           | `undefined`                                                                             |
| `application/json`                  | An object representing the parsed JSON sent by the request.                             |
| `application/x-www-form-urlencoded` | An object representing the parsed data sent with the request.                           |
| `text/plain`                        | A string containing the text sent by the request.                                       |
| `application/octet-stream`          | A [Buffer](https://nodejs.org/api/buffer.html) containing the data sent by the request. |

With the `request.body` helper, you can build applications without extra dependencies or having to parse the content of the request manually.

> **Note:**
>
> The `request.body` helper is set using a [JavaScript
> getter](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Functions/get).
> In turn, it is only computed when it is accessed.

When the request body contains malformed JSON, accessing `request.body` will throw an error. You can catch that error by wrapping `request.body` with [`try...catch`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/try...catch):

```ts title="api/hello.ts"
try {
  request.body;
} catch (error) {
  return response.status(400).json({ error: 'My custom 400 error' });
}
```

Catching the error thrown by `request.body` with
[`try...catch`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/try...catch).

The `request.body` helper returns the parsed body. If you need the unparsed body, for example to verify a webhook signature, write your function with the web-standard `Request` signature and [read the raw request body](/docs/functions/functions-api-reference#read-the-raw-request-body).

### Cancelled requests

Request cancellation must be enabled on a per-route basis. See [Functions API Reference](/docs/functions/functions-api-reference#cancel-requests) for more information.

You can listen for the `error` event on the request object to detect request cancellation:

```typescript title="api/cancel.ts" {5-8}
import { VercelRequest, VercelResponse } from '@vercel/node';

export default async (request: VercelRequest, response: VercelResponse) => {
  let cancelled = false;
  request.on('error', (error) => {
    if (error.message === 'aborted') {
      console.log('request aborted');
    }
    cancelled = true;
  });

  response.writeHead(200);

  for (let i = 1; i < 5; i++) {
    if (cancelled) {
      // the response must be explicitly ended
      response.end();
      return;
    }

    response.write(`Count: ${i}\n`);

    await new Promise((resolve) => setTimeout(resolve, 1000));
  }

  response.end('All done!');
};
```

## Using Express with Vercel

[Deploy an Express app on Vercel](/docs/frameworks/backend/express) by exporting the app or keeping your existing `app.listen()` call. Vercel runs the router and middleware in a single function.

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
````

</details>

<details>
<summary>Tool call 3 · WebFetch: https://vercel.com/docs/functions/functions-api-reference · 22:46:33</summary>

**url:** `https://vercel.com/docs/functions/functions-api-reference`

**prompt:**

```text
Quote exactly which handler export forms are documented (e.g. named GET/POST exports, default export with fetch) for functions in .js files, and any mention of package.json type module. Include exact short quotes.
```

</details>

<details>
<summary>Output of tool call 3 · 22:46:33</summary>

````text
Fetched https://vercel.com/docs/functions/functions-api-reference (HTTP 200 OK, text/markdown, 23228 characters).
<fetched-web-content>
---
title: Vercel Functions API Reference
description: Look up Vercel Functions handler signatures, runtime configuration, and how to handle the SIGTERM signal when a function shuts down.
url: "https://vercel.com/docs/functions/functions-api-reference"
docs_index: /llms.txt
lastUpdated: 2026-12-16
navTitle: "API Reference"
related:
  - /docs/functions/functions-api-reference/vercel-sdk-python
  - /docs/functions/configuring-functions/advanced-configuration
  - /docs/functions/functions-api-reference/vercel-functions-package
  - /docs/functions/streaming-functions
  - /docs/background-workers
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

Vercel Functions written as JavaScript or TypeScript web handlers receive a `Request` and return a `Response` or a promise that resolves to one. The file path and exports depend on your framework. For Python, see the [`vercel.functions` reference](/docs/functions/functions-api-reference/vercel-sdk-python).

> **For Next.js (App Router):**

In the Next.js App Router, define a [Route Handler](https://nextjs.org/docs/app/api-reference/file-conventions/route) in `app/api/hello/route.ts`. Export a named function for each HTTP method, such as `GET` or `POST`.

> **For Next.js (Pages Router):**

Next.js Pages Router [API Routes](https://nextjs.org/docs/pages/building-your-application/routing/api-routes) use a default export with `req` and `res` parameters. To use the web handler examples below, create `app` alongside `pages` and add a [Route Handler](https://nextjs.org/docs/app/api-reference/file-conventions/route) in `app/api/hello/route.ts`. Don't define `/api/hello` in both routers.

> **For Other frameworks:**

Without a framework, create `api/hello.ts` in the project root. Vercel builds [supported source files](/docs/functions/configuring-functions/advanced-configuration) in `api/` as separate functions. For native JavaScript modules, use `.mjs` or set `"type": "module"` in `package.json`.

## Function signature

Web handlers use the standard [`Request`](https://developer.mozilla.org/en-US/docs/Web/API/Request) API. Next.js Route Handlers extend it with [`NextRequest`](https://nextjs.org/docs/app/api-reference/functions/next-request).

| Parameter | Next.js Route Handler                                                                                    | Standalone web handler                                                                                                                                                |
| --------- | -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `request` | `NextRequest`                                                                                            | `Request`                                                                                                                                                             |
| `context` | Optional [route context](https://nextjs.org/docs/app/api-reference/file-conventions/route) with `params` | The `context.waitUntil` API is deprecated. Import [`waitUntil`](/docs/functions/functions-api-reference/vercel-functions-package#waituntil) from `@vercel/functions`. |

Export `GET` to respond to `GET /api/hello`:

```ts title="app/api/hello/route.ts" framework="nextjs"
export function GET(request: Request) {
  return new Response('Hello from Vercel!');
}
```

```js title="app/api/hello/route.js" framework="nextjs"
export function GET(request) {
  return new Response('Hello from Vercel!');
}
```

```ts title="api/hello.ts" framework="other"
export function GET(request: Request) {
  return new Response('Hello from Vercel!');
}
```

```js title="api/hello.js" framework="other"
export function GET(request) {
  return new Response('Hello from Vercel!');
}
```

```ts title="app/api/hello/route.ts" framework="nextjs-app"
export function GET(request: Request) {
  return new Response('Hello from Vercel!');
}
```

```js title="app/api/hello/route.js" framework="nextjs-app"
export function GET(request) {
  return new Response('Hello from Vercel!');
}
```

> **For Next.js (Pages Router):**

For [streaming responses](/docs/functions/streaming-functions) with the web `Response` API, use the App Router example above even if the rest of your project uses the Pages Router.

> **For Other frameworks:**

### `fetch` Web Standard

To handle all HTTP methods in one standalone function, export an object with a `fetch` method from `api/hello.ts` or `api/hello.js`. Use `request.method` to distinguish methods. This example returns the same response for every method:

```ts title="api/hello.ts" framework="all"
export default {
  fetch(request: Request) {
    return new Response('Hello from Vercel!');
  },
};
```

```js title="api/hello.js" framework="all"
export default {
  fetch(request) {
    return new Response('Hello from Vercel!');
  },
};
```

### Cancel requests

Request cancellation is opt-in and available only in the Node.js runtime. Enable it to stop long-running work when a client disconnects, for example when a user stops an AI chat response.

#### How it works

When the client disconnects, Vercel triggers the [`AbortSignal`](https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal) on `request.signal` and can terminate the invocation. This applies to every function matching the configured path, even if your code doesn't listen for the signal.

Use [`waitUntil`](/docs/functions/functions-api-reference/vercel-functions-package#waituntil) or Next.js [`after`](https://nextjs.org/docs/app/api-reference/functions/after) for cleanup that can finish within the function's duration. For work that needs retries, use a [background job](/docs/background-workers).

#### Enable cancellation

In `vercel.json`, set `supportsCancellation` to `true` for the [source files](/docs/project-configuration/vercel-json#key-definition) that can stop on disconnect. This example matches the standalone TypeScript handlers below. For Next.js App Router handlers, use a pattern such as `app/api/**/route.ts` instead:

```json title="vercel.json" {4}
{
  "functions": {
    "api/*.ts": {
      "supportsCancellation": true
    }
  }
}
```

#### Use the abort signal

In `api/proxy.ts`, pass `request.signal` to `fetch` to cancel the upstream request when the client disconnects. Before running these examples, replace the backend URLs and set the `AUTH_TOKEN` [environment variable](/docs/environment-variables) for your service:

```ts title="api/proxy.ts" {4}
export async function GET(request: Request) {
  const response = await fetch('https://my-backend-service.example.com', {
    headers: { Authorization: `Bearer ${process.env.AUTH_TOKEN}` },
    signal: request.signal,
  });

  return new Response(response.body, {
    status: response.status,
    headers: response.headers,
  });
}
```

To coordinate cancellation across multiple operations, connect an `AbortController` to `request.signal` in `api/abort-controller.ts`:

```ts title="api/abort-controller.ts" {2,4-8,14}
export async function GET(request: Request) {
  const abortController = new AbortController();

  if (request.signal.aborted) {
    abortController.abort();
  } else {
    request.signal.addEventListener('abort', () => abortController.abort());
  }

  const response = await fetch('https://my-backend-service.example.com', {
    headers: {
      Authorization: `Bearer ${process.env.AUTH_TOKEN}`,
    },
    signal: abortController.signal,
  });

  return new Response(response.body, {
    status: response.status,
    headers: response.headers,
  });
}
```

In `api/cancel-with-cleanup.ts`, register a deferred promise with `waitUntil` before starting the upstream request. On disconnect, `abortPendingTask` calls your backend's cancellation endpoint. Otherwise, settle the promise when the stream finishes, the response has no body, or the upstream request fails. Install [`@vercel/functions`](/docs/functions/functions-api-reference/vercel-functions-package#install-and-use-the-package) first:

```ts title="api/cancel-with-cleanup.ts" {1,4-5}
import { waitUntil } from '@vercel/functions';

export async function GET(request: Request) {
  const cleanup = Promise.withResolvers<void>();
  waitUntil(cleanup.promise);

  function finish() {
    if (!request.signal.aborted) cleanup.resolve();
  }

  function onAbort() {
    abortPendingTask().then(cleanup.resolve, cleanup.reject);
  }

  if (request.signal.aborted) {
    onAbort();
  } else {
    request.signal.addEventListener('abort', onAbort, { once: true });
  }

  try {
    const response = await fetch('https://my-backend-service.example.com', {
      headers: { Authorization: `Bearer ${process.env.AUTH_TOKEN}` },
      signal: request.signal,
    });
    if (!response.body) {
      finish();
      return response;
    }

    const { readable, writable } = new TransformStream();
    response.body.pipeTo(writable).then(finish, finish);
    return new Response(readable, {
      status: response.status,
      headers: response.headers,
    });
  } catch (error) {
    finish();
    throw error;
  }
}

async function abortPendingTask() {
  const result = await fetch('https://my-backend-service.example.com/cancel', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.AUTH_TOKEN}` },
  });
  if (!result.ok) throw new Error(`Cancellation failed: ${result.status}`);
}
```

### Read the raw request body

Webhook providers such as Stripe sign the exact bytes they send, so you need the unparsed request body to verify a signature. In a web handler, call `request.text()` to read the body as a string or `request.arrayBuffer()` to read it as bytes. Pages Router [API Routes](https://nextjs.org/docs/pages/building-your-application/routing/api-routes) parse the body by default. Set `config.api.bodyParser` to `false` there to read the raw stream.

This example reads the body but doesn't verify a signature. Before processing real webhooks, verify the signature and reject invalid requests before parsing the JSON:

```ts title="app/api/webhook/route.ts" framework="nextjs-app"
export async function POST(request: Request) {
  const rawBody = await request.text();

  // Verify the provider's signature against rawBody here, before you parse it

  const payload = JSON.parse(rawBody);
  return Response.json({ received: true });
}
```

```js title="app/api/webhook/route.js" framework="nextjs-app"
export async function POST(request) {
  const rawBody = await request.text();

  // Verify the provider's signature against rawBody here, before you parse it

  const payload = JSON.parse(rawBody);
  return Response.json({ received: true });
}
```

```ts title="app/api/webhook/route.ts" framework="nextjs"
export async function POST(request: Request) {
  const rawBody = await request.text();

  // Verify the provider's signature against rawBody here, before you parse it

  const payload = JSON.parse(rawBody);
  return Response.json({ received: true });
}
```

```js title="app/api/webhook/route.js" framework="nextjs"
export async function POST(request) {
  const rawBody = await request.text();

  // Verify the provider's signature against rawBody here, before you parse it

  const payload = JSON.parse(rawBody);
  return Response.json({ received: true });
}
```

```ts title="api/webhook.ts" framework="other"
export async function POST(request: Request) {
  const rawBody = await request.text();

  // Verify the provider's signature against rawBody here, before you parse it

  const payload = JSON.parse(rawBody);
  return Response.json({ received: true });
}
```

```js title="api/webhook.js" framework="other"
export async function POST(request) {
  const rawBody = await request.text();

  // Verify the provider's signature against rawBody here, before you parse it

  const payload = JSON.parse(rawBody);
  return Response.json({ received: true });
}
```

You can read a request body only once. After you call `request.text()`, parse the string yourself instead of calling `request.json()`.

To test the function, start your local development server and send a request with a JSON body:

```bash title="terminal"
curl -X POST -H "Content-Type: application/json" --data '{"type":"test"}' http://localhost:3000/api/webhook
```

The function responds with `{"received":true}`.

For Vercel webhooks, [verify the `x-vercel-signature` header](/docs/headers/request-headers#2.-verifying-the-signature) against the raw body.

> **For Next.js (Pages Router) and Other frameworks:**

## `config` object

Export `config` alongside your existing handler in a Next.js Pages Router API Route or a standalone Node.js function. Next.js App Router handlers use [route segment options](https://nextjs.org/docs/app/api-reference/file-conventions/route-segment-config) instead.

> **For Next.js (Pages Router):**

```ts title="pages/api/hello.ts" framework="all"
// config object

export const config = {
  runtime: 'nodejs',
  maxDuration: 15,
};
```

```js title="pages/api/hello.js" framework="all"
// config object

export const config = {
  runtime: 'nodejs',
  maxDuration: 15,
};
```

```ts title="app/api/example/route.ts" framework="all"
// segment options

export const maxDuration = 15;
```

```js title="app/api/example/route.js" framework="all"
// segment options

export const maxDuration = 15;
```

> **For Other frameworks:**

```ts title="api/config-object.ts" framework="all"
export const config = {
  runtime: 'nodejs',
  maxDuration: 15,
};
```

```js title="api/config-object.js" framework="all"
export const config = {
  runtime: 'nodejs',
  maxDuration: 15,
};
```

> **For Next.js (Pages Router) and Other frameworks:**

### `config` properties

These optional properties apply to `config`. For project defaults and per-function overrides, see [Configuring Vercel Functions](/docs/functions/configuring-functions).

| Property                                                        | Type       | Description                                                                                                                                                        |
| --------------------------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [`runtime`](/docs/functions/configuring-functions/runtime)      | `string`   | Defaults to `nodejs`. Next.js deprecated `edge` in version 16.3.                                                                                                   |
| [`regions`](/docs/functions/configuring-functions/region)       | `string[]` | Specifies the [regions](/docs/regions#region-list) where the function runs.                                                                                        |
| [`maxDuration`](/docs/functions/configuring-functions/duration) | `number`   | Maximum execution time in whole seconds. Defaults to the [configured duration](/docs/functions/configuring-functions/duration#setting-a-default-maximum-duration). |

> **For Next.js (App Router):**

## Route segment config

In the Next.js App Router, export [segment options](https://nextjs.org/docs/app/api-reference/file-conventions/route-segment-config) alongside your handler in `app/api/example/route.ts` or `route.js`:

```ts title="app/api/example/route.ts" framework="all"
export const maxDuration = 15;
```

```js title="app/api/example/route.js" framework="all"
export const maxDuration = 15;
```

Next.js passes `maxDuration` to Vercel. If you omit it, the [configured default duration](/docs/functions/configuring-functions/duration#setting-a-default-maximum-duration) applies.

| Property                                                          | Type                   | Description                                                                                                                                                                                                                   |
| ----------------------------------------------------------------- | ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`runtime`](/docs/functions/configuring-functions/runtime)        | `string`               | Defaults to `nodejs`. Next.js deprecated `edge` in version 16.3. With Cache Components, omit the `runtime` export.                                                                                                            |
| [`preferredRegion`](/docs/functions/configuring-functions/region) | `string` or `string[]` | Deprecated in Next.js. Remove the `preferredRegion` export from your route files. To set the regions your function executes in, see [Configuring regions for Vercel Functions](/docs/functions/configuring-functions/region). |
| [`maxDuration`](/docs/functions/configuring-functions/duration)   | `number`               | Maximum execution time in whole seconds.                                                                                                                                                                                      |

## `SIGTERM` signal

> **Note:**
>
> This feature is supported on the Node.js, Bun, Rust, and Python runtimes, and container images.

Vercel sends `SIGTERM` before stopping a function instance, for example when scaling down. Register a signal handler to clean up resources before the instance stops.

Your code can run for up to 500 milliseconds (30 seconds for container images) after receiving a `SIGTERM` signal. After this period, the function instance will be terminated immediately.

```ts title="api/hello.ts" framework="all"
process.on('SIGTERM', () => {
  // Perform cleanup operations here
});
```

```js title="api/hello.js" framework="all"
process.on('SIGTERM', () => {
  // Perform cleanup operations here
});
```

## The `@vercel/functions` package

Install [`@vercel/functions`](/docs/functions/functions-api-reference/vercel-functions-package) to access request metadata, schedule background work, or manage cached responses.

### Helper methods

| Helper                                                                                                                          | Behavior                                                                                                       |
| ------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| [`waitUntil()`](/docs/functions/functions-api-reference/vercel-functions-package#waituntil)                                     | Keeps the handler alive while a promise settles, up to the function timeout.                                   |
| [`getEnv()`](/docs/functions/functions-api-reference/vercel-functions-package#getenv)                                           | Reads system environment variables.                                                                            |
| [`getDeadline()`](/docs/functions/functions-api-reference/vercel-functions-package#getdeadline)                                 | Returns the invocation deadline as a `Date`, or `undefined` if unavailable.                                    |
| [`geolocation()`](/docs/functions/functions-api-reference/vercel-functions-package#geolocation)                                 | Reads location information from the request.                                                                   |
| [`ipAddress()`](/docs/functions/functions-api-reference/vercel-functions-package#ipaddress)                                     | Reads the IP address from the request headers.                                                                 |
| [`invalidateByTag()`](/docs/functions/functions-api-reference/vercel-functions-package#invalidatebytag)                         | Marks tagged entries as stale for background revalidation on the next request.                                 |
| [`dangerouslyDeleteByTag()`](/docs/functions/functions-api-reference/vercel-functions-package#dangerouslydeletebytag)           | Deletes tagged entries for foreground revalidation after the configured deadline.                              |
| [`invalidateBySrcImage()`](/docs/functions/functions-api-reference/vercel-functions-package#invalidatebysrcimage)               | Marks all cached transformations of a source image as stale.                                                   |
| [`dangerouslyDeleteBySrcImage()`](/docs/functions/functions-api-reference/vercel-functions-package#dangerouslydeletebysrcimage) | Deletes cached image transformations. Foreground revalidation can send many concurrent requests to the origin. |
| [`getCache()`](/docs/functions/functions-api-reference/vercel-functions-package#getcache)                                       | Returns a `RuntimeCache` object for the [Vercel Runtime Cache](/docs/runtime-cache).                           |

## The `@vercel/oidc` package

> **Note:**
>
> The `@vercel/oidc` package was previously provided by
> `@vercel/functions/oidc`.

The `@vercel/oidc` package provides helper methods and utilities for working with OpenID Connect (OIDC) tokens.

### OIDC helper methods

[`getVercelOidcToken()`](/docs/functions/functions-api-reference/vercel-functions-package#getverceloidctoken) reads the OIDC token from the request context, a configured token file, or an environment variable. See [token lookup order](/docs/oidc/reference#other-cloud-providers).

## The `@vercel/oidc-aws-credentials-provider` package

> **Note:**
>
> The `@vercel/oidc-aws-credentials-provider` package was previously provided by
> `@vercel/functions/oidc`.

The `@vercel/oidc-aws-credentials-provider` package provides helper methods and utilities for working with OpenID Connect (OIDC) tokens and AWS credentials.

### AWS helper methods

[`awsCredentialsProvider()`](/docs/functions/functions-api-reference/vercel-functions-package#awscredentialsprovider) creates an [AWS SDK credentials provider](/docs/oidc/reference#aws-sdk-credentials-provider) that exchanges the Vercel OIDC token for temporary AWS credentials.

## More resources

- [Stream responses from Vercel Functions](/docs/functions/streaming-functions)
- [Python API reference for Vercel Functions](/docs/functions/functions-api-reference/vercel-sdk-python)

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
````

</details>

<details>
<summary>Tool call 4 · WebFetch: https://vercel.com/docs/project-configuration/vercel-json · 22:46:34</summary>

**url:** `https://vercel.com/docs/project-configuration/vercel-json`

**prompt:**

```text
Find the vercel.json property for regions and the includeFiles property. Quote exactly what each says, including whether regions applies to preview deployments, and the example for bom1. Include exact short quotes.
```

</details>

<details>
<summary>Tool call 5 · WebFetch: https://vercel.com/docs/functions/configuring-functions/region · 22:46:34</summary>

**url:** `https://vercel.com/docs/functions/configuring-functions/region`

**prompt:**

```text
Quote exactly how regions are configured (vercel.json regions key, bom1 Mumbai mention), and whether the setting applies to preview deployments. Include exact short quotes.
```

</details>

<details>
<summary>Output of tool call 5 · 22:46:34</summary>

````text
Fetched https://vercel.com/docs/functions/configuring-functions/region (HTTP 200 OK, text/markdown, 8362 characters).
<fetched-web-content>
---
title: Configuring Regions for Vercel Functions
description: Set the default region for Vercel Functions in the dashboard, vercel.json, or Vercel CLI. Override regions per function and configure failover.
url: "https://vercel.com/docs/functions/configuring-functions/region"
docs_index: /llms.txt
lastUpdated: 2026-12-16
navTitle: "Region"
related:
  - /docs/regions
  - /docs/pricing/regional-pricing/iad1
  - /docs/functions/runtimes/edge
  - /docs/deployments
  - /docs/project-configuration/vercel-json
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

Choose a [region](/docs/regions#region-list) near your database to reduce the time each Vercel Function spends waiting for queries. Set the default in the [dashboard](#dashboard), in [`vercel.json`](#project-configuration), or with [Vercel CLI](#vercel-cli). If your functions access different databases, [override the region per function](#per-function-configuration).

## Setting your default region

New projects default to [Washington, D.C., USA (`iad1`)](/docs/pricing/regional-pricing/iad1). The [Edge runtime](/docs/functions/runtimes/edge#region) runs closest to the incoming request by default.

### Dashboard

To change the default regions in the dashboard:

1. Choose the appropriate project from your [dashboard](/dashboard) on Vercel
2. Open **Settings** in the sidebar
3. From the left side, select [**Functions**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Ffunctions\&title=Go+to+Functions+Settings)
4. Use the **Function Regions** accordion to select your project's default regions:

![The Function Regions setting in a Vercel project's dashboard](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/edge-network/regions/function-regions-selection-light.png)

The Function Regions setting in a Vercel project's dashboard

After deploying, check the [deployment summary](/docs/deployments#resources-tab-and-deployment-summary) to verify the region for each function.

### Project configuration

To change the default region in your `vercel.json` [configuration file](/docs/project-configuration/vercel-json#regions), add the region code(s) to the `"regions"` key:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "regions": ["sfo1"]
}
```

Pro and Enterprise teams can deploy Vercel Functions to multiple regions. See [Limits](#limits) for the number of regions available on each plan.

Enterprise users can also use [`functionFailoverRegions`](/docs/project-configuration/vercel-json#functionfailoverregions) to specify regions that a Vercel Function should fail over to if the default region is out of service.

### Per-function configuration

You can override the project-level `regions` and `functionFailoverRegions` settings for individual functions using the [`functions`](/docs/project-configuration/vercel-json#functions) property in your project configuration. This is useful when different functions access different data sources in different regions.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "regions": ["iad1"],
  "functionFailoverRegions": ["cle1"],
  "functions": {
    "api/eu-data.js": {
      "regions": ["cdg1"],
      "functionFailoverRegions": ["lhr1"]
    },
    "api/us-west.js": {
      "regions": ["sfo1"],
      "functionFailoverRegions": ["pdx1"]
    }
  }
}
```

In this example:

- `api/eu-data.js` runs in Paris (`cdg1`) and fails over to London (`lhr1`)
- `api/us-west.js` runs in San Francisco (`sfo1`) and fails over to Portland (`pdx1`)
- All other functions use the project-level defaults: Washington, D.C. (`iad1`) with Cleveland (`cle1`) as failover

Per-function `regions` accepts an array of [region identifiers](/docs/regions#region-list). Per-function `functionFailoverRegions` is Enterprise only and accepts up to 4 region identifiers. When set on a function, these values completely override the corresponding project-level setting for that function.

### Vercel CLI

Pass `--regions` to `vercel deploy` (or the default `vercel` command) from your project's root directory with a region value, for example `vercel --regions sfo1`. The flag requires a region value; running `vercel --regions` on its own fails with `option requires argument: --regions`. Learn more about setting regions with the `--regions` flag in the [CLI docs](/docs/cli/deploy#regions).

## Limits

The number of regions your functions can run in depends on your plan:

| Plan       | Function regions |
| ---------- | ---------------- |
| Hobby      | Single region    |
| Pro        | 3 regions        |
| Enterprise | All regions      |

Deploying to more regions than your plan allows causes the deployment to fail before the [build step](/docs/builds/configure-a-build).

Vercel deploys [Routing Middleware](/docs/routing-middleware) to all regions by default, regardless of your region settings. On the Hobby plan, Routing Middleware runs in fewer regions.

> **Warning:**
>
> If your functions communicate with external services, choosing regions far
> from those services increases latency. Select only regions close to your
> external services.

## Available regions

To learn more about the regions that you can set for your Functions, see the [region list](/docs/regions#region-list).

## Automatic failover

Vercel Functions have multiple availability zone redundancy by default. Multi-region redundancy is available depending on your runtime.

### Node.js runtime failover

> Setting failover regions are available on [Enterprise](/docs/plans/enterprise) plan

Enterprise teams can enable multi-region redundancy for Vercel Functions using Node.js.

To fail over to the closest available region during an outage:

1. Select your project from your team's [dashboard](/dashboard)
2. Open **Settings** in the sidebar and select [**Functions**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Ffunctions\&title=Go+to+Functions+Settings)
3. If your project uses [fluid compute](/docs/fluid-compute), select **Advanced Settings**. Then enable the **Function Failover** toggle:

   ![](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/functions/function-failover-light.png)

To manually specify the fallback region, you can pass one or more regions to the [`functionFailoverRegions`](/docs/project-configuration/vercel-json#functionfailoverregions) property in your `vercel.json` file:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "functionFailoverRegions": ["dub1", "fra1"]
}
```

You can also set `functionFailoverRegions` on a per-function basis using the [`functions`](/docs/project-configuration/vercel-json#functions) property. See [per-function configuration](#per-function-configuration) above.

The region(s) set in the `functionFailoverRegions` property **must be different** from the default region(s) specified in the [`regions`](/docs/project-configuration/vercel-json#regions) property.

During an automatic failover, Vercel will reroute application traffic to the next closest region, meaning the order of the regions in `functionFailoverRegions` does not matter. For more information on how failover routing works, see [`functionFailoverRegions`](/docs/project-configuration/vercel-json#functionfailoverregions).

You can view your default and failover regions through the [deployment summary](/docs/deployments#resources-tab-and-deployment-summary):

![Failover regions for your Vercel functions shown in the deployment summary.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/functions/function-failover-region-light.png)

Failover regions for your Vercel functions shown in the deployment summary.

Region failover is supported with Secure Compute. See [Region Failover](/docs/networking/secure-compute#region-failover) to learn more.

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
````

</details>

<details>
<summary>Tool call 6 · WebFetch: https://vercel.com/docs/environment-variables/system-environment-variables · 22:46:34</summary>

**url:** `https://vercel.com/docs/environment-variables/system-environment-variables`

**prompt:**

```text
Quote exactly what this page says about VERCEL_REGION (availability at runtime and its contents) and VERCEL_ENV (values and where available). Include exact short quotes.
```

</details>

<details>
<summary>Output of tool call 6 · 22:46:35</summary>

````text
Fetched https://vercel.com/docs/environment-variables/system-environment-variables (HTTP 200 OK, text/markdown, 11003 characters).
<fetched-web-content>
---
title: System environment variables
description: System environment variables are automatically populated by Vercel, such as the URL of the deployment or the name of the Git branch deployed.
url: "https://vercel.com/docs/environment-variables/system-environment-variables"
docs_index: /llms.txt
lastUpdated: 2026-11-17
navTitle: "System Environment Variables"
related:
  - /docs/skew-protection
  - /docs/environment-variables
  - /docs/deployments/environments
  - /docs/deployments/generated-urls
  - /docs/security/deployment-protection
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

Vercel provides a set of environment variables that are automatically populated by the system, such as the URL of the deployment or the name of the Git branch deployed.

## Enable system environment variables

To enable these environment variables to your deployments:

1. Navigate to your project on your [dashboard](/dashboard).
2. Select [**Environment Variables**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Fenvironment-variables\&title=Go+to+Environment+Variables) in the sidebar.
3. Select the **Enable access to System Environment Variables** checkbox.

> **Warning:**
>
> If you disable this setting, no deployment ID will be made available for supported frameworks (like Next.js) to use, which means [Skew Protection](/docs/skew-protection) will also be disabled.

## System environment variables

If you are using a framework for your project, Vercel provides the following prefixed environment variables:

> **Note:**
>
> When you enable system environment variables, Create React App builds can
> fail on warnings. See [Create React App treats warnings as
> errors](#create-react-app-treats-warnings-as-errors) for the fix.

### VERCEL

**Available at:** Both build and runtime

An indicator to show that system environment variables have been exposed to your project's Deployments.

```bash title=".env"
VERCEL=1
```

### CI

**Available at:** Build time

An indicator that the code is running in a [Continuous Integration](https://en.wikipedia.org/wiki/Continuous_integration) environment.

```bash title=".env"
CI=1
```

### VERCEL\_ENV

**Available at:** Both build and runtime

The [environment](/docs/environment-variables#environments) that the app is deployed and running on. The value can be either `production`, `preview`, or `development`.

```bash title=".env"
VERCEL_ENV=production
```

### VERCEL\_TARGET\_ENV

**Available at:** Both build and runtime

The [system or custom environment](/docs/environment-variables#environments) that the app is deployed and running on. The value can be either `production`, `preview`, `development`, or the name of a [custom environment](/docs/deployments/environments#custom-environments).

```bash title=".env"
VERCEL_TARGET_ENV=production
```

### VERCEL\_URL

**Available at:** Both build and runtime

The domain name of the [generated deployment URL](/docs/deployments/generated-urls). Example: `*.vercel.app`. The value **does not** include the protocol scheme `https://`.

> **Note:**
>
> This variable cannot be used in conjunction with [Standard Deployment Protection](/docs/security/deployment-protection#configuring-deployment-protection). See [Migrating to Standard Protection](/docs/security/deployment-protection#migrating-to-standard-protection).

```bash title=".env"
VERCEL_URL=my-site.vercel.app
```

### VERCEL\_BRANCH\_URL

**Available at:** Both build and runtime

The domain name of the [generated Git branch URL](/docs/deployments/generated-urls#url-with-git-branch). Example: `*-git-*.vercel.app`. The value **does not** include the protocol scheme `https://`.

```bash title=".env"
VERCEL_BRANCH_URL=my-site-git-improve-about-page.vercel.app
```

### VERCEL\_PROJECT\_PRODUCTION\_URL

**Available at:** Both build and runtime

A production domain name of the project. We select the shortest production custom domain, or vercel.app domain if no custom domain is available. Note, that this is always set, even in preview deployments. This is useful to reliably generate links that point to production such as OG-image URLs. The value **does not** include the protocol scheme `https://`.

```bash title=".env"
VERCEL_PROJECT_PRODUCTION_URL=my-site.com
```

### VERCEL\_REGION

**Available at:** Runtime

The ID of the [Region](/docs/regions) where the app is running.

```bash title=".env"
VERCEL_REGION=cdg1
```

### VERCEL\_DEPLOYMENT\_ID

**Available at:** Both build and runtime

The unique identifier for the deployment, which can be used to implement [Skew Protection](/docs/skew-protection).

```bash title=".env"
VERCEL_DEPLOYMENT_ID=dpl_7Gw5ZMBpQA8h9GF832KGp7nwbuh3
```

### VERCEL\_PROJECT\_ID

**Available at:** Both build and runtime

The unique identifier for the project.

```bash title=".env"
VERCEL_PROJECT_ID=prj_Rej9WaMNRbffVm34MfDqa4daCEvZzzE
```

### VERCEL\_PROJECT\_NAME

**Available at:** Both build and runtime

The name of the project.

> **Note:**
>
> Vercel sets this variable for deployments only when the project has a name.
> Renaming the project changes the value for subsequent deployments. Vercel CLI
> does not automatically set it for local development or local builds.

```bash title=".env"
VERCEL_PROJECT_NAME=my-site
```

### VERCEL\_SKEW\_PROTECTION\_ENABLED

**Available at:** Both build and runtime

When [Skew Protection](/docs/skew-protection) is enabled in Project Settings, this value is set to `1`.

```bash title=".env"
VERCEL_SKEW_PROTECTION_ENABLED=1
```

### VERCEL\_AUTOMATION\_BYPASS\_SECRET

**Available at:** Both build and runtime

The [Protection Bypass for Automation](/docs/security/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation) value, if the secret has been generated in the project's [Deployment Protection](/docs/security/deployment-protection) settings.

```bash title=".env"
VERCEL_AUTOMATION_BYPASS_SECRET=secret
```

### VERCEL\_OIDC\_TOKEN

**Available at:** Build time

When Secure Backend Access with [OpenID Connect (OIDC) Federation](/docs/oidc) is enabled in Project Settings, this value is set to a Vercel-issued OIDC token. At runtime, the token is set to the`x-vercel-oidc-token` header on your functions' `Request` object. In local development, you can download the token using the CLI command`vercel env pull`.

```bash title=".env"
VERCEL_OIDC_TOKEN=secret
```

### VERCEL\_HASH\_SALT

**Available at:** Build time

A salt to rotate the filenames of framework-generated content-addressed output. See also [Immutable Static Files](/docs/build-output-api/primitives#immutable-static-files).

```bash title=".env"
VERCEL_HASH_SALT=1783933175
```

### VERCEL\_GIT\_PROVIDER

**Available at:** Both build and runtime

The Git Provider the deployment is triggered from.

```bash title=".env"
VERCEL_GIT_PROVIDER=github
```

### VERCEL\_GIT\_REPO\_SLUG

**Available at:** Both build and runtime

The origin repository the deployment is triggered from.

```bash title=".env"
VERCEL_GIT_REPO_SLUG=my-site
```

### VERCEL\_GIT\_REPO\_OWNER

**Available at:** Both build and runtime

The account that owns the repository the deployment is triggered from.

```bash title=".env"
VERCEL_GIT_REPO_OWNER=acme
```

### VERCEL\_GIT\_REPO\_ID

**Available at:** Both build and runtime

The ID of the repository the deployment is triggered from.

```bash title=".env"
VERCEL_GIT_REPO_ID=117716146
```

### VERCEL\_GIT\_COMMIT\_REF

**Available at:** Both build and runtime

The git branch of the commit the deployment was triggered by.

```bash title=".env"
VERCEL_GIT_COMMIT_REF=improve-about-page
```

### VERCEL\_GIT\_COMMIT\_SHA

**Available at:** Both build and runtime

The git [SHA](https://help.github.com/articles/github-glossary/#commit) of the commit the deployment was triggered by.

```bash title=".env"
VERCEL_GIT_COMMIT_SHA=fa1eade47b73733d6312d5abfad33ce9e4068081
```

### VERCEL\_GIT\_COMMIT\_MESSAGE

**Available at:** Both build and runtime

The message attached to the commit the deployment was triggered by. The message is truncated if it exceeds 2048 bytes.

```bash title=".env"
VERCEL_GIT_COMMIT_MESSAGE=Update about page
```

### VERCEL\_GIT\_COMMIT\_AUTHOR\_LOGIN

**Available at:** Both build and runtime

The username attached to the author of the commit that the project was deployed by.

```bash title=".env"
VERCEL_GIT_COMMIT_AUTHOR_LOGIN=timmytriangle
```

### VERCEL\_GIT\_COMMIT\_AUTHOR\_NAME

**Available at:** Both build and runtime

The name attached to the author of the commit that the project was deployed by.

```bash title=".env"
VERCEL_GIT_COMMIT_AUTHOR_NAME=Timmy Triangle
```

### VERCEL\_GIT\_PREVIOUS\_SHA

**Available at:** Build time

The git [SHA](https://help.github.com/articles/github-glossary/#commit) of the last successful deployment for the project and branch. It's empty on a branch's first deployment, since that branch has no previous successful deployment yet.

> **Note:**
>
> This variable is only exposed when an [Ignored Build Step](/docs/project-configuration/project-settings#ignored-build-step) is provided.

```bash title=".env"
VERCEL_GIT_PREVIOUS_SHA=fa1eade47b73733d6312d5abfad33ce9e4068080
```

### VERCEL\_GIT\_PULL\_REQUEST\_ID

**Available at:** Both build and runtime

The pull request id the deployment was triggered by. If a deployment is created on a branch before a pull request is made, this value will be an empty string.

```bash title=".env"
VERCEL_GIT_PULL_REQUEST_ID=23
```

## Create React App treats warnings as errors

When system environment variables are enabled, Vercel sets the `CI` environment variable during the build. [Create React App](https://create-react-app.dev/) treats warnings as errors when `CI` is set to any value other than `false`, so a build that only has warnings fails with this message:

```text
Treating warnings as errors because process.env.CI = true.
```

To let the build pass with warnings, override `CI` for your project:

1. Navigate to your project on your [dashboard](/dashboard).
2. Select [**Environment Variables**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Fenvironment-variables\&title=Go+to+Environment+Variables) in the sidebar.
3. Add an environment variable with the **Key** `CI` and the **Value** `false`.
4. [Redeploy](/docs/deployments/managing-deployments#redeploy-a-project) your project.

Your value replaces the one Vercel sets, and Create React App reports warnings without failing the build. To keep treating warnings as errors, fix the warnings listed in the [build logs](/docs/deployments/logs) instead.

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
````

</details>

<details>
<summary>Output of tool call 4 · 22:46:37</summary>

````text
Fetched https://vercel.com/docs/project-configuration/vercel-json (HTTP 200 OK, text/markdown, 100623 characters, truncated to the first 39930, then a model-extracted summary of the rest).
<fetched-web-content>
---
title: Static Configuration with vercel.json
description: "Learn how to use vercel.json to configure and override the default behavior of Vercel from within your project. "
url: "https://vercel.com/docs/project-configuration/vercel-json"
docs_index: /llms.txt
lastUpdated: 2026-10-06
navTitle: "vercel.json"
related:
  - /docs/builds/configure-a-build
  - /docs/release-phases
  - /docs/plans
  - /docs/functions
  - /docs/routing-middleware
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

The `vercel.json` file lets you configure, and override the default behavior of Vercel from within your project.

This file should be created in your project's root directory and allows you to set:

- [schema autocomplete](#schema-autocomplete)
- [buildCommand](#buildcommand)
- [bunVersion](#bunversion)
- [cleanUrls](#cleanurls)
- [crons](#crons)
- [devCommand](#devcommand)
- [fluid](#fluid)
- [framework](#framework)
- [functions](#functions)
- [headers](#headers)
- [ignoreCommand](#ignorecommand)
- [images](#images)
- [installCommand](#installcommand)
- [outputDirectory](#outputdirectory)
- [proxy](#proxy)
- [publishContainerImages](#publishcontainerimages)
- [redirects](#redirects)
- [bulkRedirectsPath](#bulkredirectspath)
- [regions](#regions)
- [functionFailoverRegions](#functionfailoverregions)
- [rewrites](#rewrites)
- [routes](#routes)
- [skipMiddlewareRequestBody](#skipmiddlewarerequestbody)
- [trailingSlash](#trailingslash)

## schema autocomplete

To add autocompletion, type checking, and schema validation to your `vercel.json` file, add the following to the top of your file:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json"
}
```

## buildCommand

**Type:** `string | null`

The `buildCommand` property can be used to override the Build Command in the Project Settings dashboard, and the `build` script from the `package.json` file for a given deployment. For more information on the default behavior of the Build Command, visit the [Configure a Build - Build Command](/docs/builds/configure-a-build#build-command) section.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "buildCommand": "next build"
}
```

This value overrides the [Build Command](/docs/builds/configure-a-build#build-command) in Project Settings.

## bunVersion

> The Bun runtime is available in [Beta](/docs/release-phases#beta) on [all plans](/docs/plans)

**Type:** `string`

**Value:** `"1.4.x" | "1.x"`

The `bunVersion` property configures your project to use the Bun runtime instead of Node.js. When set, all [Vercel Functions](/docs/functions) and [Routing Middleware](/docs/routing-middleware) not using the [Edge runtime](/docs/functions/runtimes/edge) will run using the specified Bun version.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "bunVersion": "1.4.x"
}
```

> **Note:**
>
> Vercel manages the Bun minor versions automatically. `1.4.x` and `1.x` are the
> only valid values currently.

If the `engines` field of your `package.json` sets a Node.js version and no Bun version, `package.json` takes precedence over `bunVersion`. The build logs a warning, and your functions run on Node.js. To run on Bun, remove [`engines.node`](/docs/functions/runtimes/node-js/node-js-versions#version-overrides-in-package.json) from `package.json`.

When using Next.js with [ISR](/docs/incremental-static-regeneration) (Incremental Static Regeneration), you must also update your `build` and `dev` commands in `package.json`:

```json title="package.json"
{
  "scripts": {
    "dev": "bun run --bun next dev",
    "build": "bun run --bun next build"
  }
}
```

To learn more about using Bun with Vercel Functions, see the [Bun runtime documentation](/docs/functions/runtimes/bun).

## cleanUrls

**Type**: `Boolean`.

**Default Value**: `false`.

When set to `true`, all HTML files and Vercel functions will have their extension removed. When visiting a path that ends with the extension, a 308 response will redirect the client to the extensionless path.

For example, a static file named `about.html` will be served when visiting the `/about` path. Visiting `/about.html` will redirect to `/about`.

Similarly, a Vercel Function named `api/user.go` will be served when visiting `/api/user`. Visiting `/api/user.go` will redirect to `/api/user`.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "cleanUrls": true
}
```

If you are using Next.js and running `vercel dev`, you will get a 404 error when visiting a route configured with `cleanUrls` locally. It does however work fine when deployed to Vercel. In the example above, visiting `/about` locally will give you a 404 with `vercel dev` but `/about` will render correctly on Vercel.

## crons

Used to configure [cron jobs](/docs/cron-jobs) for the production deployment of a project.

> **Warning:**
>
> Cron Jobs are a legacy feature and will be migrated to [Schedules](/docs/schedules) in the future. Schedules include timezones, private function and queue targets. You can also create schedules at runtime. [Migrate your Cron Jobs to Schedules](/docs/schedules/migrate-from-cron-jobs).

**Type**: `Array` of cron `Object`.

**Limits**:

- A maximum of string length of 512 for the `path` value.
- A maximum of string length of 256 for the `schedule` value.

### Cron object definition

- `path` - **Required** - The path to invoke when the cron job is triggered. Must start with `/`.
- `schedule` - **Required** - The [cron schedule expression](/docs/cron-jobs#cron-expressions) to use for the cron job.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "crons": [
    {
      "path": "/api/every-minute",
      "schedule": "* * * * *"
    },
    {
      "path": "/api/every-hour",
      "schedule": "0 * * * *"
    },
    {
      "path": "/api/every-day",
      "schedule": "0 0 * * *"
    }
  ]
}
```

## devCommand

This value overrides the [Development Command](/docs/builds/configure-a-build#development-command) in Project Settings.

**Type:** `string | null`

The `devCommand` property can be used to override the Development Command in the Project Settings dashboard. For more information on the default behavior of the Development Command, visit the [Configure a Build - Development Command](/docs/builds/configure-a-build#development-command) section.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "devCommand": "next dev"
}
```

## fluid

This value allows you to enable [Fluid compute](/docs/fluid-compute) programmatically.

**Type:** `boolean`

The `fluid` property allows you to test Fluid compute on a per-deployment or per [custom environment](/docs/deployments/environments#custom-environments) basis when using branch tracking, without needing to enable Fluid in production.

> **Note:**
>
> As of April 23, 2025, Fluid compute is enabled by default for new projects.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "fluid": true
}
```

## framework

This value overrides the [Framework](/docs/builds/configure-a-build#framework-preset) in Project Settings.

**Type:** `string | null`

Available framework slugs:

- [`nextjs`](https://nextjs.org)
- [`nuxtjs`](https://nuxt.com)
- [`svelte`](https://svelte.dev)
- [`create-react-app`](https://create-react-app.dev)
- [`gatsby`](https://gatsbyjs.org)
- [`remix`](https://remix.run)
- [`react-router`](https://reactrouter.com)
- [`solidstart`](https://solidjs.com)
- [`sveltekit`](https://kit.svelte.dev)
- [`container`](https://docs.docker.com/reference/dockerfile/)
- [`blitzjs`](https://blitzjs.com)
- [`astro`](https://astro.build)
- [`hexo`](https://hexo.io)
- [`eleventy`](https://www.11ty.dev)
- [`docusaurus-2`](https://v2.docusaurus.io)
- [`docusaurus`](https://docusaurus.io/)
- [`preact`](https://preactjs.com)
- [`solidstart-1`](https://start.solidjs.com)
- [`dojo`](https://dojo.io)
- [`ember`](https://emberjs.com/)
- [`vue`](https://vuejs.org)
- [`scully`](https://github.com/scullyio/scully)
- [`ionic-angular`](https://ionicframework.com)
- [`angular`](https://angular.io)
- [`polymer`](https://www.polymer-project.org/)
- [`sveltekit-1`](https://kit.svelte.dev)
- [`ionic-react`](https://ionicframework.com)
- [`gridsome`](https://gridsome.org/)
- [`umijs`](https://umijs.org)
- [`sapper`](https://sapper.svelte.dev)
- [`saber`](https://saber.egoist.dev)
- [`stencil`](https://stenciljs.com/)
- [`redwoodjs`](https://redwoodjs.com)
- [`hugo`](https://gohugo.io)
- [`jekyll`](https://jekyllrb.com/)
- [`brunch`](https://brunch.io/)
- [`middleman`](https://middlemanapp.com/)
- [`zola`](https://www.getzola.org)
- [`hydrogen`](https://hydrogen.shopify.dev)
- [`vite`](https://vitejs.dev)
- [`tanstack-start`](https://tanstack.com/start)
- [`tanstack-start-lovable`](https://lovable.dev/)
- [`vitepress`](https://vitepress.vuejs.org/)
- [`vuepress`](https://vuepress.vuejs.org/)
- [`parcel`](https://parceljs.org)
- [`fastapi`](https://fastapi.tiangolo.com)
- [`flask`](https://flask.palletsprojects.com)
- [`fasthtml`](https://fastht.ml)
- [`django`](https://www.djangoproject.com)
- `factory-eve`
- `eve`
- [`sanity`](https://www.sanity.io)
- [`sanity-v2`](https://www.sanity.io)
- [`storybook`](https://storybook.js.org)
- [`nitro`](https://nitro.build/)
- [`hono`](https://hono.dev)
- [`express`](https://expressjs.com)
- [`h3`](https://h3.dev/)
- [`koa`](https://koajs.com)
- [`nestjs`](https://nestjs.com/)
- [`elysia`](https://elysiajs.com/)
- [`fastify`](https://fastify.dev/)
- [`xmcp`](https://xmcp.dev)
- [`python`](https://python.org)
- [`node`](https://nodejs.org)
- [`go`](https://go.dev)
- [`services`](https://vercel.com)
- [`mastra`](https://mastra.ai)

The `framework` property can be used to override the Framework Preset in the Project Settings dashboard. The value must be a valid framework slug. For more information on the default behavior of the Framework Preset, visit the [Configure a Build - Framework Preset](/docs/builds/configure-a-build#framework-preset) section.

> **Note:**
>
> To select "Other" as the Framework Preset, use `null`.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "nextjs"
}
```

## functions

**Type:** `Object` of key `String` and value `Object`.

### Key definition

A [glob](https://github.com/isaacs/node-glob#glob-primer) pattern that matches the paths of the Vercel functions you would like to customize:

- `api/*.js` (matches one level e.g. `api/hello.js` but not `api/hello/world.js`)
- `api/**/*.ts` (matches all levels `api/hello.ts` and `api/hello/world.ts`)
- `src/pages/**/*` (matches all functions from `src/pages`)
- `api/test.js`

### Value definition

- `runtime` (optional): The npm package name of a [Runtime](/docs/functions/runtimes), including its version.
- `memory`: Memory cannot be set in `vercel.json` with [Fluid compute](/docs/fluid-compute) enabled. Instead set it in the **Functions** section in your project dashboard sidebar. See [setting default function memory](/docs/functions/configuring-functions/memory#setting-your-default-function-memory-/-cpu-size) for more information.
- `maxDuration` (optional): How long your Vercel Function can run on each request. Set an integer number of seconds between `1` and your plan's maximum limit. See [max duration](/docs/functions/limitations#max-duration). `"max"` is also accepted and resolves to your plan's maximum at deploy time, but not to the [extended max duration](/docs/functions/configuring-functions/duration#extended-max-duration-beta) beta.
- `supportsCancellation` (optional): A boolean defining whether your Vercel Function should [support request cancellation](/docs/functions/functions-api-reference#cancel-requests). This is only available when you're using the Node.js runtime.
- `includeFiles` (optional): A [glob](https://github.com/isaacs/node-glob#glob-primer) pattern to match files that should be included in your Vercel Function. If you’re using a Community Runtime, the behavior might vary. Please consult its documentation for more details. (Not supported in Next.js, instead use [`outputFileTracingIncludes`](https://nextjs.org/docs/app/api-reference/config/next-config-js/output#caveats) in `next.config.js` )
- `excludeFiles` (optional): A [glob](https://github.com/isaacs/node-glob#glob-primer) pattern to match files that should be excluded from your Vercel Function. If you’re using a Community Runtime, the behavior might vary. Please consult its documentation for more details. (Not supported in Next.js, instead use [`outputFileTracingExcludes`](https://nextjs.org/docs/app/api-reference/config/next-config-js/output#caveats) in `next.config.js` )
- `regions` (optional): An array of [region](/docs/regions) identifiers specifying where this specific function should be deployed. This overrides the project-level [`regions`](/docs/project-configuration/vercel-json#regions) setting for the matched functions. See [per-function region configuration](/docs/functions/configuring-functions/region#per-function-configuration) for more details.
- `functionFailoverRegions` (optional): An array of [region](/docs/regions) identifiers specifying passive regions this specific function can fail over to during an outage. This overrides the project-level [`functionFailoverRegions`](/docs/project-configuration/vercel-json#functionfailoverregions) setting for the matched functions. Enterprise only. See [per-function region configuration](/docs/functions/configuring-functions/region#per-function-configuration) for more details.

### Description

By default, no configuration is needed to deploy Vercel functions to Vercel.

For all [officially supported runtimes](/docs/functions/runtimes), the only requirement is to create an `api` directory at the root of your project directory, placing your Vercel functions inside.

The `functions` property cannot be used in combination with `builds`. Since the latter is a legacy configuration property, we recommend dropping it in favor of the new one.

Because [Incremental Static Regeneration (ISR)](/docs/incremental-static-regeneration) uses Vercel functions, the same configurations apply. The ISR route can be defined using a glob pattern, and accepts the same properties as when using Vercel functions.

When deployed, each Vercel Function uses your project's default memory and maximum duration. See [Vercel Functions limits](/docs/functions/limitations) for plan limits and defaults.

With Fluid compute enabled, set memory in the **Functions** section of your project dashboard, not in `vercel.json`. To override the maximum duration for matched functions, add the `functions` property.

#### `functions` property with Vercel functions

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "functions": {
    "api/test.js": {
      "maxDuration": 30
    },
    "api/*.js": {
      "maxDuration": 30
    }
  }
}
```

#### `functions` property with ISR

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "functions": {
    "pages/blog/[hello].tsx": {
      "maxDuration": 5
    },
    "src/pages/isr/**/*": {
      "maxDuration": 10
    }
  }
}
```

#### Per-function `regions` and `functionFailoverRegions`

You can set `regions` and `functionFailoverRegions` on individual functions to override the project-level defaults. This is useful when different functions need to run in different regions, for example when they access different data sources.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "regions": ["iad1"],
  "functions": {
    "api/eu-data.js": {
      "regions": ["cdg1"],
      "functionFailoverRegions": ["lhr1"]
    },
    "api/us-data.js": {
      "regions": ["sfo1", "iad1"],
      "functionFailoverRegions": ["pdx1"]
    }
  }
}
```

In the example above, `api/eu-data.js` runs in Paris (`cdg1`) with London (`lhr1`) as a failover, while `api/us-data.js` runs in San Francisco (`sfo1`) and Washington, D.C. (`iad1`) with Portland (`pdx1`) as a failover. All other functions use the project-level default of `iad1`.

### Using unsupported runtimes

To use a runtime that is not [officially supported](/docs/functions/runtimes), you can add a `runtime` property to the definition:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "functions": {
    "api/test.php": {
      "runtime": "vercel-php@0.5.2"
    }
  }
}
```

In the example above, the `api/test.php` Vercel Function does not use one of the [officially supported runtimes](/docs/functions/runtimes). In turn, a `runtime` property was added to invoke the [vercel-php](https://www.npmjs.com/package/vercel-php) community runtime.

For more information on Runtimes, see the [Runtimes documentation](/docs/functions/runtimes):

## headers

**Type:** `Array` of header `Object`.

**Valid values:** a list of header definitions.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "headers": [
    {
      "source": "/service-worker.js",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=0, must-revalidate"
        }
      ]
    },
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        }
      ]
    },
    {
      "source": "/:path*",
      "has": [
        {
          "type": "query",
          "key": "authorized"
        }
      ],
      "headers": [
        {
          "key": "x-authorized",
          "value": "true"
        }
      ]
    }
  ]
}
```

This example configures custom response headers for static files, [Vercel functions](/docs/functions), and a wildcard that matches all routes.

### Header object definition

| Property  | Description                                                                                                                                                                |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `source`  | A pattern that matches each incoming pathname (excluding querystring).                                                                                                     |
| `headers` | A non-empty array of key/value pairs representing each response header.                                                                                                    |
| `has`     | An optional array of `has` objects with the `type`, `key` and `value` properties. Used for conditional path matching based on the **presence** of specified properties.    |
| `missing` | An optional array of `missing` objects with the `type`, `key` and `value` properties. Used for conditional path matching based on the **absence** of specified properties. |

### Header `has` or `missing` object definition

| Property | Type                                | Description                                                                                                                                                                                                                                                                                                                                                                      |
| -------- | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `type`   | `String`                            | Must be either `header`, `cookie`, `host`, or `query`. The `type` property only applies to **request** headers sent by clients, not response headers sent by your functions or backends.                                                                                                                                                                                         |
| `key`    | `String`                            | The key from the selected type to match against. For example, if the `type` is `header` and the `key` is `X-Custom-Header`, we will match against the `X-Custom-Header` header key.                                                                                                                                                                                              |
| `value`  | `String` or `Object` or `undefined` | The value to check for, if `undefined` any value will match. A regex like string can be used to capture a specific part of the value. For example, if the value `first-(?<paramName>.*)` is used for `first-second` then `second` will be usable in the destination with `:paramName`. If an object is provided, it will match when all conditions are met for its fields below. |

If `value` is an object, it has one or more of the following fields:

| Condition | Type                       | Description                          |
| --------- | -------------------------- | ------------------------------------ |
| `eq`      | `String` (optional)        | Check for equality                   |
| `neq`     | `String` (optional)        | Check for inequality                 |
| `inc`     | `Array<String>` (optional) | Check for inclusion in the array     |
| `ninc`    | `Array<String>` (optional) | Check for non-inclusion in the array |
| `pre`     | `String` (optional)        | Check for prefix                     |
| `suf`     | `String` (optional)        | Check for suffix                     |
| `re`      | `String` (optional)        | Check for a regex match              |
| `gt`      | `Number` (optional)        | Check for greater than               |
| `gte`     | `Number` (optional)        | Check for greater than or equal to   |
| `lt`      | `Number` (optional)        | Check for less than                  |
| `lte`     | `Number` (optional)        | Check for less than or equal to      |

This example demonstrates using the expressive `value` object to append the header `x-authorized: true` if the `X-Custom-Header` request header's value is prefixed by `valid` and ends with `value`.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "headers": [
    {
      "source": "/:path*",
      "has": [
        {
          "type": "header",
          "key": "X-Custom-Header",
          "value": {
            "pre": "valid",
            "suf": "value"
          }
        }
      ],
      "headers": [
        {
          "key": "x-authorized",
          "value": "true"
        }
      ]
    }
  ]
}
```

Learn more about [headers](/docs/headers) on Vercel and see [limitations](/docs/caching/cdn-cache#limits).

## ignoreCommand

This value overrides the [Ignored Build Step](/docs/project-configuration/project-settings#ignored-build-step) in Project Settings.

**Type:** `string | null`

This `ignoreCommand` property will override the Command for Ignoring the Build Step for a given deployment. When the command exits with code 1, the build will continue. When the command exits with 0, the build is ignored. For more information on the default behavior of the Ignore Command, visit the [Ignored Build Step](/docs/project-configuration/project-settings#ignored-build-step) section.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "ignoreCommand": "git diff --quiet HEAD^ HEAD ./"
}
```

## installCommand

This value overrides the [Install Command](/docs/builds/configure-a-build#install-command) in Project Settings.

**Type:** `string | null`

The `installCommand` property can be used to override the Install Command in the Project Settings dashboard for a given deployment. This setting is useful for trying out a new package manager for the project. An empty string value will cause the Install Command to be skipped. For more information on the default behavior of the install command visit the [Configure a Build - Install Command](/docs/builds/configure-a-build#install-command)
section.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "installCommand": "npm install"
}
```

## images

The `images` property defines the behavior of [Vercel's native Image Optimization API](/docs/image-optimization), which allows on-demand optimization of images at runtime.

**Type**: `Object`

### Value definition

- `sizes` - **Required** - Array of allowed image widths. The Image Optimization API will return an error if the `w` parameter is not defined in this list.
- `localPatterns` - Allow-list of local image paths which can be used with the Image Optimization API.
- `remotePatterns` - Allow-list of external domains which can be used with the Image Optimization API.
- `minimumCacheTTL` - Cache duration (in seconds) for the optimized images.
- `qualities` - Array of allowed image qualities. The Image Optimization API will return an error if the `q` parameter is not defined in this list.
- `formats` - Supported output image formats. Allowed values are either `"image/avif"` and/or `"image/webp"`.
- `dangerouslyAllowSVG` - Allow SVG input image URLs. This is disabled by default for security purposes.
- `contentSecurityPolicy` - Specifies the [Content Security Policy](https://developer.mozilla.org/docs/Web/HTTP/CSP) of the optimized images.
- `contentDispositionType` - Specifies the value of the `"Content-Disposition"` response header. Allowed values are `"inline"` or `"attachment"`.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "images": {
    "sizes": [256, 640, 1080, 2048, 3840],
    "localPatterns": [{
      "pathname": "^/assets/.*$",
      "search": ""
    }],
    "remotePatterns": [
      {
        "protocol": "https",
        "hostname": "example.com",
        "port": "",
        "pathname": "^/account123/.*$",
        "search": "?v=1"
      }
    ],
    "minimumCacheTTL": 60,
    "qualities": [25, 50, 75],
    "formats": ["image/webp"],
    "dangerouslyAllowSVG": false,
    "contentSecurityPolicy": "script-src 'none'; frame-src 'none'; sandbox;",
    "contentDispositionType": "inline"
  }
}
```

## outputDirectory

This value overrides the [Output Directory](/docs/builds/configure-a-build#output-directory) in Project Settings.

**Type:** `string | null`

The `outputDirectory` property can be used to override the Output Directory in the Project Settings dashboard for a given deployment.

In the following example, the deployment will look for the `build` directory rather than the default `public` or `.` root directory. For more information on the default behavior of the Output Directory see the [Configure a Build - Output Directory](/docs/builds/configure-a-build#output-directory) section. The following example is a `vercel.json` file that overrides the `outputDirectory` to `build`:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "outputDirectory": "build"
}
```

## proxy

**Type:** `Object`

The `proxy` property can be used to explicitly configure the file Vercel builds as [Routing Middleware](/docs/routing-middleware). Without it, Vercel looks for a `middleware.ts` or `middleware.js` file at your project root.

### Value definition

- `entrypoint` (required): Your Routing Middleware entrypoint, relative to your project root. It must reference an existing file and can live in a subdirectory. Use one of these forms:
  - TypeScript or JavaScript: a file path ending in `.ts` or `.js`, such as `src/proxy.ts`. See the [JS reference](/docs/routing-middleware/js-reference).
  - Python: a `module:attribute` value that names an ASGI or WSGI app, such as `proxy:proxy`. See the [Python reference](/docs/routing-middleware/python-reference).
- `matcher` (optional): A path matcher starting with `/`, or an array of path matchers starting with `/`, that defines which requests run your Routing Middleware. See [path matching](/docs/routing-middleware#path-matching) for the supported syntax.

### Description

The following configuration builds your entrypoint as Routing Middleware and runs it on requests under `/api`:

#### TypeScript

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "proxy": {
    "entrypoint": "proxy.ts",
    "matcher": "/api/:func*"
  }
}
```

```ts title="proxy.ts"
export default function proxy(request: Request) {
  return new Response('Hello from your Routing Middleware!');
}
```

#### Python

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "proxy": {
    "entrypoint": "proxy:proxy",
    "matcher": "/api/:func*"
  }
}
```

```python title="proxy.py"
from vercel.proxy import PlainTextResponse, Proxy, Request, Response

proxy = Proxy()


@proxy.route("/api/{path:path}")
def hello(request: Request) -> Response:
    return PlainTextResponse("Hello from your Routing Middleware!")
```

### Runtime

TypeScript and JavaScript entrypoints run on the [Node.js runtime](/docs/functions/runtimes/node-js), or on the [Bun runtime](/docs/functions/runtimes/bun) if you set [`bunVersion`](#bunversion). Python entrypoints run on the [Python runtime](/docs/functions/runtimes/python). Your Routing Middleware must use the same runtime as your app.

### Setting the matcher

You can set `proxy.matcher` in `vercel.json`. In TypeScript and JavaScript, you can instead export a `config` object with a `matcher` property from your entrypoint.

The matcher accepts a single path or an array of paths:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "proxy": {
    "entrypoint": "src/proxy.ts",
    "matcher": ["/about/:path*", "/dashboard/:path*"]
  }
}
```

Without a matcher, your Routing Middleware runs on every request.

### Setting function options

Set duration, memory, and other per-function options with the [`functions`](#functions) property:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "proxy": {
    "entrypoint": "proxy.ts"
  },
  "functions": {
    "proxy.ts": {
      "maxDuration": 10
    }
  }
}
```

Use your entrypoint's file path as the key in `functions`, such as `proxy.ts` or `proxy.py`.

## publishContainerImages

**Type:** `boolean`

**Default:** `false`

Set `publishContainerImages` to `true` to push images built from a `Dockerfile` or `Containerfile` to [Vercel Container Registry (VCR)](/docs/container-registry) during the build.

When omitted or `false`, Vercel builds container images for your functions and command schedules without creating a VCR repository or pushing to VCR. In projects with [Services](/docs/services) or `Dockerfile`-backed [command schedules](/docs/schedules/configuration#command-schedules), the top-level setting applies as the default unless an individual service or schedule overrides it with its own `publishContainerImages` property.

Enable VCR publishing in `vercel.json`:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "publishContainerImages": true
}
```

Override the top-level setting on an individual service in `vercel.json`:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "publishContainerImages": true,
  "services": {
    "frontend": {
      "root": "frontend/",
      "entrypoint": "Dockerfile",
      "publishContainerImages": false
    },
    "backend": {
      "root": "backend/",
      "entrypoint": "Dockerfile"
    }
  }
}
```

`publishContainerImages` applies only to builds from a `Dockerfile` or `Containerfile`. Services using other runtimes ignore it, and setting it on a service that uses a prebuilt `image` fails the deployment's configuration validation. See [Publishing images to Vercel Container Registry](/docs/functions/runtimes/container#publishing-images-to-vercel-container-registry) for repository names and tags.

## redirects

**Type:** `Array` of redirect `Object`.

**Valid values:** a list of redirect definitions.

### Redirects examples

This example redirects requests to the path `/me` from your site's root to the `profile.html` file relative to your site's root with a [307 Temporary Redirect](https://developer.mozilla.org/docs/Web/HTTP/Status/307):

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "redirects": [
    { "source": "/me", "destination": "/profile.html", "permanent": false }
  ]
}
```

This example redirects requests to the path `/me` from your site's root to the `profile.html` file relative to your site's root with a [308 Permanent Redirect](https://developer.mozilla.org/docs/Web/HTTP/Status/308):

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "redirects": [
    { "source": "/me", "destination": "/profile.html", "permanent": true }
  ]
}
```

This example redirects requests to the path `/user` from your site's root to the api route `/api/user` relative to your site's root with a [301 Moved Permanently](https://developer.mozilla.org/docs/Web/HTTP/Status/301):

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "redirects": [
    { "source": "/user", "destination": "/api/user", "statusCode": 301 }
  ]
}
```

This example redirects requests to the path `/view-source` from your site's root to the absolute path `https://github.com/vercel/vercel` of an external site with a redirect status of 308:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "redirects": [
    {
      "source": "/view-source",
      "destination": "https://github.com/vercel/vercel"
    }
  ]
}
```

This example redirects requests to all the paths (including all sub-directories and pages) from your site's root to the absolute path `https://vercel.com/docs` of an external site with a redirect status of 308:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "redirects": [
    {
      "source": "/(.*)",
      "destination": "https://vercel.com/docs"
    }
  ]
}
```

This example uses wildcard path matching to redirect requests to any path (including subdirectories) under `/blog/` from your site's root to a corresponding path under `/news/` relative to your site's root with a redirect status of 308:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "redirects": [
    {
      "source": "/blog/:path*",
      "destination": "/news/:path*"
    }
  ]
}
```

This example uses regex path matching to redirect requests to any path under `/posts/` that only contain numerical digits from your site's root to a corresponding path under `/news/` relative to your site's root with a redirect status of 308:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "redirects": [
    {
      "source": "/posts/:path(\\d{1,})",
      "destination": "/news/:path*"
    }
  ]
}
```

This example redirects requests to any path from your site's root that does not start with `/uk/` and has `x-vercel-ip-country` header value of `GB` to a corresponding path under `/uk/` relative to your site's root with a redirect status of 307:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "redirects": [
    {
      "source": "/:path((?!uk/).*)",
      "has": [
        {
          "type": "header",
          "key": "x-vercel-ip-country",
          "value": "GB"
        }
      ],
      "destination": "/uk/:path*",
      "permanent": false
    }
  ]
}
```

> **Note:**
>
> Using `has` does not yet work locally while using
> `vercel dev`, but does work when deployed.

### Redirect object definition

| Property      | Description                                                                                                                                                                                                                                                                            |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `source`      | A pattern that matches each incoming pathname (excluding querystring).                                                                                                                                                                                                                 |
| `destination` | A location destination defined as an absolute pathname or external URL.                                                                                                                                                                                                                |
| `permanent`   | An optional boolean to toggle between permanent and temporary redirect (default `true`). When `true`, the status code is [308](https://developer.mozilla.org/docs/Web/HTTP/Status/308). When `false` the status code is [307](https://developer.mozilla.org/docs/Web/HTTP/Status/307). |
| `statusCode`  | An optional integer to define the status code of the redirect. Used when you need a value other than 307/308 from `permanent`, and therefore cannot be used with `permanent` boolean.                                                                                                  |
| `has`         | An optional array of `has` objects with the `type`, `key` and `value` properties. Used for conditional redirects based on the **presence** of specified properties.                                                                                                                    |
| `missing`     | An optional array of `missing` objects with the `type`, `key` and `value` properties. Used for conditional redirects based on the **absence** of specified properties.                                                                                                                 |

### Redirect `has` or `missing` object definition

| Property | Type                                | Description                                                                                                                                                                                                                                                                                                                                                                      |
| -------- | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `type`   | `String`                            | Must be either `header`, `cookie`, `host`, or `query`. The `type` property only applies to **request** headers sent by clients, not response headers sent by your functions or backends.           

[The verbatim page text stops here, 39930 of 100623 characters in; re-fetching this URL returns the same split. What follows is a model-extracted summary, for your request, of the remaining 60693 characters.]
## `regions`

The page documents `regions` as follows:

- **Type:** "`Array` of region identifier `String`."
- **Valid values:** "List of [regions](/docs/regions), defaults to `iad1`."
- **Purpose:** "This value overrides the [Vercel Function Region](/docs/functions/configuring-functions/region) in Project Settings."
- **Plans:** "Users on Pro and Enterprise can deploy to multiple regions. Hobby plans can select any single region."
- **Static files:** "Selecting a Vercel Function region does not impact static files, which are deployed to every region by default."
- **Per-function override:** "You can also set `regions` on individual functions using the `functions` property to override the project-level default."

**Example:**

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "regions": ["sfo1"]
}
```

**Preview deployments:** The page does not say whether `regions` applies to preview deployments.

**bom1:** The page does not mention `bom1`. The only region example given is `sfo1`.

## `includeFiles`

The page does not contain an `includeFiles` property. Its text includes no section, field, or example for it, so I can't quote what it says.
</fetched-web-content>
````

</details>

<details>
<summary>Tool call 7 · WebFetch: https://vercel.com/docs/environment-variables · 22:46:41</summary>

**url:** `https://vercel.com/docs/environment-variables`

**prompt:**

```text
Quote exactly what this page says about environments (Production, Preview, Development), limiting a variable to Preview only, limiting a variable to a specific Git branch for previews, and environment variable scope. Include exact short quotes.
```

</details>

<details>
<summary>Output of tool call 7 · 22:46:41</summary>

````text
Fetched https://vercel.com/docs/environment-variables (HTTP 200 OK, text/markdown, 14659 characters).
<fetched-web-content>
---
title: Environment variables
description: Learn more about environment variables on Vercel.
url: "https://vercel.com/docs/environment-variables"
docs_index: /llms.txt
lastUpdated: 2026-11-08
navTitle: "Environment Variables"
related:
  - /docs/deployments/environments
  - /docs/environment-variables/sensitive-environment-variables
  - /docs/rbac/access-roles
  - /docs/environment-variables/rotating-secrets
  - /docs/builds/configure-a-build
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

Environment variables are key-value pairs you configure outside your source code. You can set a different value for each [environment](/docs/deployments/environments). Vercel encrypts these values at rest.

When you add a variable in the dashboard or CLI, choose [**Config** or **Secret**](/docs/environment-variables/sensitive-environment-variables). Team members whose [role](/docs/rbac/access-roles) grants access can read Config values. Secret values are write-only after you save them. To replace an API key or token without downtime, follow the steps for [rotating environment variables](/docs/environment-variables/rotating-secrets).

## Build-time and runtime environment variables

You can read the same project environment variable at build time and at runtime. For example, a blog can use one API key for its content service:

| Phase         | When to read the variable                                                            | Example                                                               |
| ------------- | ------------------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| At build time | Your [build step](/docs/builds/configure-a-build) needs the value to generate files. | Fetch blog posts with the API key and save each post as an HTML page. |
| At runtime    | Your [Vercel Function](/docs/functions) needs the value to handle a request.         | Use the API key to search for posts that match a visitor's query.     |

Keep credentials out of generated HTML, browser JavaScript, and API responses. Use your [framework's public prefix](/docs/environment-variables/framework-environment-variables) only for values visitors can see. For example, Next.js replaces `process.env.NEXT_PUBLIC_ANALYTICS_ID` in client code with its value at build time.

After changing a variable, [redeploy your project](/docs/deployments/managing-deployments#redeploy-a-project) in the affected environment. Existing deployments keep their original values, even when a function reads the variable at runtime.

## Creating environment variables

Environment variables can either be declared at the team or project level. When declared at the team level, they are available only to the projects that you [link them to](/docs/environment-variables/shared-environment-variables#linking-to-projects). When declared at the project level, they are only available to that project.

To learn how to create and manage environment variables, see [Managing environment variables](/docs/environment-variables/managing-environment-variables).

### Add variables in bulk

To add many variables at once, such as when you move a project from another platform, use an existing `.env` file. In the **Add Environment Variable** form, paste the file's contents into the **Key** field, or select **Import .env** and choose the file. Vercel creates one variable for each line. Review the type and environments for each variable before you save.

### Choose Config or Secret from the CLI

[`vercel env add`](/docs/cli/env#type) accepts these flags to set a variable's type. `vercel env update` accepts `--type` and `--sensitive`:

| Type   | Flag            | Equivalent flag  |
| ------ | --------------- | ---------------- |
| Config | `--type config` | `--no-sensitive` |
| Secret | `--type secret` | `--sensitive`    |

`--visibility` is a deprecated alias for `--type`, so `--visibility secret` still creates a Secret. Passing `--sensitive` or `--no-sensitive` with a conflicting `--type` returns an error. If you omit all of these flags, the CLI uses the [default type for the target environment](/docs/cli/env#type).

## Environment variable size

Developers on all plans using the runtimes stated below can use a total of **64 KB** in Environment Variables **per-Deployment** on Vercel. This [limit](/docs/limits#environment-variables) is for all variables combined, and so no **single** variable can be larger than 64 KB. The total size includes any variables configured through the dashboard or the [CLI](/docs/cli).

With support for 64 KB of environment variables, you can add large values for authentication tokens, JWTs, or certificates.

Deployments using the following runtimes can support environment variables up to 64 KB:

- Node.js
- Python
- Ruby
- Go

Vercel also provides support for custom runtimes, through the Build Output API. For information on creating custom runtime support, see the following guides:

- [Guides for runtime builders](https://github.com/vercel/vercel/blob/main/DEVELOPING_A_RUNTIME.md#supporting-large-environment)
- [Build Output API documentation](/docs/build-output-api/primitives#base-config)

> **Note:**
>
> While Vercel allows environment variables up to a total of 64KB in size,
> functions and Middleware using the `edge` runtime are limited to 5KB per
> Environment Variable.

## Environments

For each Environment Variable, you can select one or more Environments to apply the Variable to:

| Environment                                                                   | Description                                                                                                                                                                                                                                                                                          |
| ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [**Production**](/docs/deployments/environments#production-environment)       | When selected, the Environment Variable will be applied to your next Production Deployment. To create a Production Deployment, push a commit to the [Production Branch](/docs/git#production-branch) (usually `main`) or run `vercel --prod`.                                                        |
| [**Preview**](#preview-environment-variables)                                 | The Environment Variable is applied to your next Preview Deployment. Preview Deployments are created when you push to a branch that is not the [Production Branch](/docs/git#production-branch) or run `vercel`.                                                                                     |
| [**Custom environments**](/docs/deployments/environments#custom-environments) | With custom environments you can choose to [import environment variables](/docs/deployments/environments#custom-environments) from another environment and [detach](/docs/deployments/environments#custom-environments) when you need to update the environment variable for your custom environment |
| **[Development](#development-environment-variables)**                         | The Environment Variable is used when running your project locally with `vercel dev` or your preferred development command. To download Development Environment Variables, run [`vercel env pull`](/docs/cli/env).                                                                                   |

### Preview environment variables

> **Note:**
>
> You need Vercel CLI version 22.0.0 or higher to use the features described in
> this section.

Preview environment variables are applied to deployments from any Git branch that does not match the [Production Branch](/docs/git#production-branch). When you add a preview environment variable, you can choose to apply to all non-production branches or you can select a specific branch.

![Adding an Environment Variable](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/projects/environment-variables/env-var-section-light.png)

Adding an Environment Variable

Any branch-specific variables will override other preview environment variables with the same name. This means you don't need to replicate all your existing preview environment variables for each branch – you only need to add the values you wish to override.

### Development environment variables

> **Note:**
>
> You need Vercel CLI version 21.0.1 or higher to use the features described in
> this section.

Environment variables for local development are defined in the `.env.local` file. This is a plain text file that contains `key=value` pairs of environment variables, that you can manually create in your project's root directory to define specific variables.

You can use the `vercel env pull` command to automatically create and populate the `.env.local` file with the environment variables from your Vercel project:

```text
vercel env pull
Downloading Development Environment Variables for Project my-lovely-project
✅ Created .env.local file [510ms]
```

This command creates a `.env.local` file in your project's current directory with the environment variables from your Vercel project's **Development** environment.

If you're using [`vercel dev`](/docs/cli/dev), there's no need to run `vercel env pull`, as `vercel dev` automatically downloads the Development Environment Variables into memory. For more information on the `vercel env` command, see the [CLI](/docs/cli/env) docs.

For more information, see [Environment variables for local development](/docs/deployments/environments#local-development-environment).

## Integration environment variables

[Integrations](/docs/integrations) can automatically add environment variables to your Project Settings.
In that case, the Integration that added the Variable will be displayed in your project settings:

![An Environment Variable added by the MongoDB Integration.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/projects/environment-variables/integration-env-variable-light.png)

An Environment Variable added by the MongoDB Integration.

For Native Marketplace resources, the variable scope matches the environments on the project connection. The scope can include Production, Preview, Development, and individual Custom Environments. A Custom Environment uses the provider's Preview secret value when one exists. Otherwise, the Custom Environment uses the default secret value.

## Troubleshooting environment variables

If a variable doesn't have the value you expect, find your symptom in the following table:

| Symptom                                                     | Cause                                                                                                                                                                                            | Fix                                                                                                                                                                                                     |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A change in the dashboard has no effect                     | The deployment serving the request predates the change.                                                                                                                                          | [Redeploy](/docs/deployments/managing-deployments#redeploy-a-project) the project and check that the new deployment serves the request.                                                                 |
| A `NEXT_PUBLIC_` variable is `undefined` in the browser     | Next.js doesn't inline dynamic lookups such as `process.env[name]`.                                                                                                                              | Reference the public variable by its full name, check that it's set for the environment you build, and redeploy.                                                                                        |
| A preview deployment reads the wrong values                 | The variable isn't scoped to Preview, or code that branches on `VERCEL_ENV` runs in a [custom environment](/docs/deployments/environments#custom-environments), where `VERCEL_ENV` is `preview`. | Check the variable's environments. To identify a custom environment, read [`VERCEL_TARGET_ENV`](/docs/environment-variables/system-environment-variables), which returns the custom environment's name. |
| A Turborepo build uses values from another environment      | Turborepo leaves environment variables out of its cache key unless `turbo.json` lists them, so it can reuse a build made with different values.                                                  | List the variables in `env` for each task or in `globalEnv` in `turbo.json`.                                                                                                                            |
| System environment variables are empty in local development | Deployment-specific [system environment variables](/docs/environment-variables/system-environment-variables), such as `VERCEL_GIT_REPO_OWNER`, are set only when Vercel builds a deployment.     | Set the values you need in `.env.local` for local development.                                                                                                                                          |

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
````

</details>

<details>
<summary>Tool call 8 · WebFetch: https://vercel.com/docs/environment-variables/sensitive-environment-variables · 22:46:42</summary>

**url:** `https://vercel.com/docs/environment-variables/sensitive-environment-variables`

**prompt:**

```text
Quote exactly what this page says about sensitive environment variables: which environments support them, whether values can be read back later, and any other restrictions. Include exact short quotes.
```

</details>

<details>
<summary>Output of tool call 8 · 22:46:42</summary>

````text
Fetched https://vercel.com/docs/environment-variables/sensitive-environment-variables (HTTP 200 OK, text/markdown, 8098 characters).
<fetched-web-content>
---
title: Config and Secret environment variables
description: Choose Config or Secret environment variables based on whether their values should remain readable after saving.
url: "https://vercel.com/docs/environment-variables/sensitive-environment-variables"
docs_index: /llms.txt
lastUpdated: 2026-10-08
navTitle: "Config and Secret Variables"
related:
  - /docs/environment-variables
  - /docs/environment-variables/shared-environment-variables
  - /docs/activity-log
  - /docs/rest-api
  - /docs/cli/env
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

When you add or edit [environment variables](/docs/environment-variables), choose **Config** or **Secret**:

- **Config** values remain readable after saving for members with access. Use them for non-sensitive configuration such as public prefixes and other values you may need to review later.
- **Secret** values are write-only after saving. Use them for passwords, API keys, and tokens. Existing [Sensitive environment variables](#legacy-sensitive-environment-variables) continue to work as Secrets.

Both [project environment variables](/docs/environment-variables) and [shared environment variables](/docs/environment-variables/shared-environment-variables) support Config and Secret types.

> **Note:**
>
> Secrets are allowed in Development. This reverses the earlier rule that limited Sensitive environment variables to Production and Preview.

## Build log redaction

During builds, if a Secret environment variable value is 32 characters or longer and appears in build logs, Vercel replaces the value with `[REDACTED]`. Vercel always redacts the `VERCEL_AUTOMATION_BYPASS_SECRET` and `VERCEL_OIDC_TOKEN` system environment variables from build logs, regardless of value length.

When Vercel redacts a Secret value, Vercel records an [Activity Log](/docs/activity-log) event for each masked environment variable key. The event includes the key name, project, and deployment, but not the value.

## Creating environment variables

#### Dashboard

Environment variables can be created at the project or team level:

1. Go to the Vercel [dashboard](/d?to=%2Fdashboard\&title=Open+Dashboard) and select your team from the team switcher. Open [**Environment Variables**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Fenvironment-variables\&title=Go+to+Environment+Variables) from the sidebar. For project-level variables, select the project first.
2. Choose **Config** or **Secret** under **Type**.
3. Fill in the key, value, and target environments. For Secrets, you can assign different values per environment or Preview branch.
4. In the environment variable table, each variable shows a **Config** or **Secret** label.

#### cURL

To create an Authorization Bearer token, see the [access token](/docs/rest-api#creating-an-access-token) section of the API documentation.

The API accepts a single environment variable object or an array of objects. Both examples below send an array.

```bash title="cURL"
curl --request POST \
  --url https://api.vercel.com/v10/projects/<project-id-or-name>/env \
  --header "Authorization: Bearer $VERCEL_TOKEN" \
  --header "Content-Type: application/json" \
  --data '[
    {
      "key": "<env-key-1>",
      "value": "<env-value-1>",
      "type": "sensitive",
      "visibility": "secret",
      "target": ["<target-environment>"],
      "gitBranch": "<git-branch>",
      "comment": "<comment>",
      "customEnvironmentIds": ["<custom-env-id>"]
    }
  ]'
```

For readable Config values, set `"type": "encrypted"` (or `"plain"`) and `"visibility": "config"`.

#### SDK

To create an Authorization Bearer token, see the [access token](/docs/rest-api#creating-an-access-token) section of the API documentation.

```ts title="createProjectEnv"
import { Vercel } from '@vercel/sdk';

const vercel = new Vercel({
  bearerToken: '<YOUR_BEARER_TOKEN_HERE>',
});

async function run() {
  const result = await vercel.projects.createProjectEnv({
    idOrName: '<project-id-or-name>',
    requestBody: [
      {
        key: '<env-key-1>',
        value: '<env-value-1>',
        type: 'sensitive',
        visibility: 'secret',
        target: ['<target-environment>'],
        gitBranch: '<git-branch>',
        comment: '<comment>',
        customEnvironmentIds: ['<custom-env-id>'],
      },
    ],
  });

  // Handle the result
  console.log(result);
}

run();
```

With the [Vercel CLI](/docs/cli/env), use `--type config` or `--type secret` to set the type explicitly. You can also pass `--sensitive` or `--no-sensitive` to infer Secret or Config. The `--visibility` flag is a deprecated alias for `--type`.

## Edit environment variables

You can edit the value and [environment](/docs/environment-variables#environments) for any environment variable. You cannot edit the key of a Secret after it is saved.

For **Config** variables, authorized members can view the current value when editing.

For **Secret** variables, the current value is hidden. Provide a new value to rotate the secret. You cannot convert a saved Secret to Config in place.

1. From your [dashboard](/dashboard), go to the team or project and select [**Environment Variables**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Fenvironment-variables\&title=Go+to+Environment+Variables) in the sidebar.
2. Click **Edit** from the three-dot menu.
3. Update the value and target environments, then click **Save**.

## Environment variables policy

The legacy **Enforce Sensitive Environment Variables** team policy is deprecated. That policy required every environment variable a team member created in Production and Preview to be stored as Sensitive, decryptable only during deployments. With Config and Secret types, you choose the right classification per variable instead of forcing everything to be a Secret.

It is replaced by [**Separate Production Secret Values**](/d?to=%2F%5Bteam%5D%2F%7E%2Fsettings%2Fsecurity%23disjunctive-production-secret-policy\&title=Separate+Production+Secret+Values), an optional team policy in [Security settings](/d?to=%2F%5Bteam%5D%2F%7E%2Fsettings%2Fsecurity\&title=Go+to+Security+settings). Users with the [owner](/docs/rbac/access-roles#owner-role) role can enable **Require Separate Values**.

When enabled, each Secret must use a **different value in Production** than in Preview, Development, and custom environments. You cannot assign Production the same secret value as another environment for the same key. The dashboard shows **Production must use a separate value.** when you try to group Production with another target.

Teams that had the legacy policy enabled should review the new setting after upgrading.

## Legacy Sensitive environment variables

Existing Sensitive environment variables are treated as **Secret** in the dashboard and API. You do not need to migrate them manually. To store the same key as Config instead, delete the Secret and create a new Config variable. You cannot convert Secret to Config in place.

## Sensitive environment variables for integrations

Environment variables created by [integrations](/docs/integrations) can't be changed to Secret from the environment variables list. To store them as Secrets:

1. Disconnect the integration resource from all of its projects.
2. [Rotate the resource's secrets](/docs/environment-variables/rotating-secrets) so the previous values are no longer valid.
3. Reconnect the resource to each project. Deselect **Development** in the connection environments, then enable **Sensitive** in the advanced options. Integration connections that include Development cannot enable Sensitive.
4. Redeploy your projects to use the new values.

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
````

</details>

<details>
<summary>Tool call 9 · WebFetch: https://vercel.com/docs/deployment-protection · 22:46:42</summary>

**url:** `https://vercel.com/docs/deployment-protection`

**prompt:**

```text
Quote exactly what this page says about Standard Protection and which deployments it applies to by default (preview vs production), and whether it differs by plan (Hobby). Include exact short quotes.
```

</details>

<details>
<summary>Output of tool call 9 · 22:46:42</summary>

````text
Fetched https://vercel.com/docs/deployment-protection (HTTP 200 OK, text/markdown, 13973 characters).
<fetched-web-content>
---
title: Deployment Protection on Vercel
description: "Learn how to control access to your Vercel project's preview and production URLs with Deployment Protection. Configure protection methods and scope at the project level."
url: "https://vercel.com/docs/deployment-protection"
docs_index: /llms.txt
lastUpdated: 2026-11-24
navTitle: "Deployment Protection"
related:
  - /docs/deployment-protection/methods-to-protect-deployments/vercel-authentication
  - /docs/passport
  - /docs/deployment-protection/methods-to-protect-deployments/password-protection
  - /docs/deployment-protection/methods-to-protect-deployments/trusted-ips
  - /docs/deployment-protection/protected-source-maps
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

Deployment Protection lets you control who can access your preview and production URLs. You configure it at the project level, choosing both a **protection method** (how you protect) and a **protection scope** (what you protect).

Deployment Protection requires authentication for all requests, including those to Routing Middleware.

## What protection methods are available

You can choose from several methods to protect your deployments:

- [**Vercel Authentication**](/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication): Restricts access to only Vercel users with suitable access rights
- [**Passport**](/docs/passport): Restricts access to visitors who authenticate through your identity provider. **Available on the Enterprise plan**
- [**Password Protection**](/docs/deployment-protection/methods-to-protect-deployments/password-protection): Restricts access to users with the correct password. **Available on Pro for $20 per month per protected project and included on Enterprise at the team level. Not available on Hobby**
- [**Trusted IPs**](/docs/deployment-protection/methods-to-protect-deployments/trusted-ips): Restricts access to users with the correct IP address. **Available on the Enterprise plan**

## Choose which URLs to protect

The protection scope determines which URLs you protect:

- [**Standard Protection**](#standard-protection): Protects all deployments **except** production domains
- [**All Deployments**](#all-deployments): Protects **all** URLs, including production domains
- [**(Legacy) Standard Protection**](#legacy-standard-protection): Protects all preview URLs and deployment URLs. All up-to-date production URLs remain unprotected.
- [**(Legacy) Pre-Production Deployments**](#legacy-pre-production-deployments): Protects only preview URLs. Does not protect past production deployments.

To protect [**only production URLs**](#only-production-deployments), use [Trusted IPs](/docs/deployment-protection/methods-to-protect-deployments/trusted-ips). This option is **only available on the Enterprise plan**.

## Restrict access to source maps

[Protected Source Maps](/docs/deployment-protection/protected-source-maps) gates `.map` file requests behind [Vercel Authentication](/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication), so you can ship browser source maps to production without exposing source code.

## Where to find Deployment Protection settings

You manage Deployment Protection through your project settings:

1. From the [dashboard](/dashboard), select the project you want to configure
2. Open **Settings** in the sidebar and select [**Deployment Protection**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Fdeployment-protection\&title=Go+to+Deployment+Protection+settings)

### How team default settings apply to new projects

You can set a default Deployment Protection configuration for new projects in your team settings. You can override this default on individual projects as needed.

When setting a team default, choose the protection level (All Deployments, Standard Protection, or None) and one of the available protection methods, including Vercel Authentication, Passport, or Password Protection.

![Team default Deployment Protection](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/deployment-protection/deployment-protection-team-default-light.png)

Team default Deployment Protection

## Standard Protection

> Standard Protection is available on [all plans](/docs/plans)

**Standard Protection** is the recommended option for most projects. It protects all domains except [production domains](/docs/domains/working-with-domains/add-a-domain).

![Selecting Standard Protection in the Vercel Dashboard.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/contentful/image/e5382hct74si/7LHNvuRkcDlKMWswY7c8xd/858a8627a82bcec2c456bcd42618b3f5/Screenshot_2025-07-09_at_5.05.58%C3%A2__pm.png)

Selecting Standard Protection in the Vercel Dashboard.

You can combine Standard Protection with any of the following methods:

- [Vercel Authentication](/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication)
- [Passport](/docs/passport)
- [Password Protection](/docs/deployment-protection/methods-to-protect-deployments/password-protection)
- [Trusted IPs](/docs/deployment-protection/methods-to-protect-deployments/trusted-ips)

### How to migrate to Standard Protection

When you enable Standard Protection, the production [generated deployment URL](/docs/deployments/generated-urls) becomes restricted. Update any fetch requests that use `VERCEL_URL` or `VERCEL_BRANCH_URL` from [System Environment Variables](/docs/environment-variables/system-environment-variables#system-environment-variables) to target the same domain the user requested, since those variables will no longer be publicly accessible.

> **Note:**
>
> The Framework Environment Variable `VERCEL_URL` is prefixed with the name of
> the framework. For example, `VERCEL_URL` for Next.js is
> `NEXT_PUBLIC_VERCEL_URL`, and `VERCEL_URL` for Nuxt is `NUXT_ENV_VERCEL_URL`.
> See the [Framework Environment
> Variables](/docs/environment-variables/framework-environment-variables)
> documentation for more information.

For client-side requests, use relative paths in the fetch call to target the current domain. This automatically includes the user's authentication cookie for protected URLs:

```ts
// Before
fetch(`${process.env.VERCEL_URL}/some/path`);

// After
fetch('/some/path');
// Note: For operations requiring fully qualified URLs, such as generating OG images,
// replace '/some/path' with the actual domain (e.g. 'https://yourdomain.com/some/path').
```

For server-side requests, use the origin from the incoming request and manually add request cookies to pass the user's authentication cookie:

```ts
export async function GET(request: Request) {
  const { origin } = new URL(request.url);
  const headers = { cookie: request.headers.get('cookie') ?? '' };

  return fetch(`${origin}/some/path`, { headers });
}
```

Bypassing protection using [Protection Bypass for Automation](/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation) is an option but not required for requests targeting the same domain.

## All Deployments

> Protecting all deployments is available on [all plans](/docs/plans)

Select **All Deployments** to secure all deployments (both preview and production), restricting public access entirely.

With this configuration, all URLs are protected, including your production domain `example.com` and [generated URLs](/docs/deployments/generated-urls) like `my-project-1234.vercel.app`.

![Selecting All Deployments in the Vercel Dashboard.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/front/docs/security/all-deployments-light.png)

Selecting All Deployments in the Vercel Dashboard.

You can combine All Deployments protection with any of the following methods:

- [Vercel Authentication](/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication)
- [Passport](/docs/passport)
- [Password Protection](/docs/deployment-protection/methods-to-protect-deployments/password-protection)
- [Trusted IPs](/docs/deployment-protection/methods-to-protect-deployments/trusted-ips)

### Which requests All Deployments still allows

All Deployments restricts public access, but Deployment Protection still admits requests that pass its checks. With [Vercel Authentication](/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication), Vercel users with suitable access rights can open protected URLs. Requests that carry a valid [Protection Bypass for Automation](/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation) secret skip the Password Protection, Vercel Authentication, and Trusted IPs checks. Other [bypass methods](/docs/deployment-protection/methods-to-bypass-deployment-protection) can also let requests through.

To block requests from users who pass Vercel Authentication, add a [Web Application Firewall (WAF) custom rule](/docs/vercel-firewall/vercel-waf/custom-rules) with the [Deny action](/docs/vercel-firewall/firewall-concepts#deny). After Deployment Protection allows a request, Vercel [checks it against your project's WAF rules](/docs/vercel-firewall/firewall-concepts#how-vercel-secures-requests). When a request matches a rule with the Deny action, Vercel returns a `403 Forbidden` response and the request doesn't reach your application. WAF custom rules are available on all plans, and a rule change takes effect as soon as you publish it from **Review Changes**, without a redeploy.

To stop requests that use a Protection Bypass for Automation secret, regenerate or delete the secret in your project settings. Each secret works on all deployments in the project until you revoke it. Vercel sets the secret as the `VERCEL_AUTOMATION_BYPASS_SECRET` environment variable when it builds a deployment, so regenerating or deleting it also breaks automation that uses the old value, such as CI or end-to-end tests. Redeploy to use the new secret.

## Only Production Deployments

> Protecting production deployments is available on [Enterprise](/docs/plans/enterprise) plan

Use [Trusted IPs](/docs/deployment-protection/methods-to-protect-deployments/trusted-ips) to restrict access to production deployments to a specific list of IPv4 addresses.

Preview deployment URLs remain publicly accessible. This feature is **only available on the Enterprise plan**. To get access, [contact our sales team](/contact/sales).

![Selecting Only Production Deployments in the Vercel Dashboard.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/front/docs/security/prod-deployments-light.png)

Selecting Only Production Deployments in the Vercel Dashboard.

## (Legacy) Standard Protection

**(Legacy) Standard Protection** protects all preview URLs and [deployment URLs](/docs/deployments/generated-urls). All [up to date production URLs](/docs/deployments/generated-urls) remain unprotected.

## (Legacy) Pre-Production Deployments

Select **(Legacy) Pre-Production Deployments** to protect preview URLs while the production environment remains publicly accessible.

For example, Vercel generates a preview URL such as `my-preview-5678.vercel.app`, which will be protected. In contrast, all production URLs, including any past or current generated production branch URLs like `*-main.vercel.app`, remain accessible.

## Password Protection pricing

Password Protection pricing depends on your plan and when your team started using the feature:

| Plan or billing model                                                     | Price                               | Coverage                                             |
| ------------------------------------------------------------------------- | ----------------------------------- | ---------------------------------------------------- |
| Hobby                                                                     | Not available                       | Upgrade to Pro to enable Password Protection         |
| Pro                                                                       | $20 per month per protected project | The project where you enable Password Protection     |
| Enterprise                                                                | Included                            | Every project through Team Level Password Protection |
| Existing Pro teams with the legacy Advanced Deployment Protection package | $150 per month per team             | Every project through Team Level Password Protection |

For project-priced Pro teams, enabling Password Protection adds a charge for that project. [Disable Password Protection from the project's settings](/docs/deployment-protection/methods-to-protect-deployments/password-protection#how-to-enable-and-manage-password-protection) to stop future charges for the project.

Vercel Authentication for All Deployments and Deployment Protection Exceptions do not require a paid add-on.

See [Usage & Pricing for Deployment Protection](/docs/deployment-protection/usage-and-pricing) for the full feature and plan comparison.

## Related resources

- [Methods to protect deployments](/docs/deployment-protection/methods-to-protect-deployments): Learn about each protection method in detail
- [Methods to bypass deployment protection](/docs/deployment-protection/methods-to-bypass-deployment-protection): Configure exceptions and shareable links
- [Usage & Pricing](/docs/deployment-protection/usage-and-pricing): Compare feature availability and pricing by plan
- [Vercel plans](/docs/plans): Compare plan features and pricing

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
````

</details>

<details>
<summary>Tool call 10 · WebFetch: https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication · 22:46:43</summary>

**url:** `https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication`

**prompt:**

```text
Quote exactly what this page says about which deployments Vercel Authentication protects by default, the production domain, and plan availability (Hobby). Include exact short quotes.
```

</details>

<details>
<summary>Output of tool call 10 · 22:46:43</summary>

````text
Fetched https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication (HTTP 200 OK, text/markdown, 13628 characters).
<fetched-web-content>
---
title: Restrict access to deployments with Vercel Authentication
description: Vercel Authentication restricts access to your deployments so only authorized users can view and comment on your site.
url: "https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication"
docs_index: /llms.txt
lastUpdated: 2026-12-15
navTitle: "Restrict access to deployments with Vercel Authentication"
related:
  - /docs/plans
  - /docs/rbac/access-roles
  - /docs/deployment-protection
  - /docs/organizations
  - /docs/rbac/access-groups
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

> Vercel Authentication is available on [all plans](/docs/plans)
>
> Those with the [owner](/docs/rbac/access-roles#owner-role), [member](/docs/rbac/access-roles#member-role), and [admin](/docs/rbac/access-roles#admin-role) roles can manage Vercel Authentication

Vercel Authentication lets you restrict access to your public and non-public deployments. It is the **recommended** approach to protecting your deployments. When enabled, it allows only users with deployment access to view and comment on your site.

Users attempting to access the deployment will encounter a Vercel login redirect. If already logged into Vercel, Vercel will authenticate them automatically.

After login, Vercel redirects the user and sets a cookie in the browser if they have view access. If the user does not have access to view the deployment, Vercel redirects them to [request access](#access-requests).

New projects start with [Standard Protection](/docs/deployment-protection#standard-protection) and Vercel Authentication, unless your team or [organization](/docs/organizations#set-deployment-protection-defaults-for-new-projects) sets a different default.

## Who can access protected deployments?

- Logged in [team members](/docs/rbac/access-roles#team-level-roles) with at least a viewer role ([Viewer Pro](/docs/rbac/access-roles#pro-viewer-role) or [Viewer Enterprise](/docs/rbac/access-roles#enterprise-viewer-role))
- Logged in [project members](/docs/rbac/access-roles#project-level-roles) with at least the [project Viewer](/docs/rbac/access-roles#project-viewer) role
- Logged in members of an [access group](/docs/rbac/access-groups) that has access to the project the deployment belongs to
- Logged in Vercel users who have been [granted access](#access-requests)
- Anyone who has been given a [Shareable Link](/docs/deployment-protection/methods-to-bypass-deployment-protection/sharable-links) to the deployment
- Tools using the [protection bypass for automation](/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation) header

## Access requests

> Access requests are available on [all plans](/docs/plans)
>
> Those with the [owner](/docs/rbac/access-roles#owner-role), [member](/docs/rbac/access-roles#member-role), [admin](/docs/rbac/access-roles#admin-role), and [developer](/docs/rbac/access-roles#developer-role) roles can accept or reject access requests

When a Vercel user visits your protected deployment, but they do not have permission to access it, they have the option to request access for their Vercel account.
This request triggers an email and Vercel notification to the branch authors.

![External users can request access to protected deployments.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/deployments/preview-deployments/request-access.png)

External users can request access to protected deployments.

The access request can be approved or declined. Additionally, granted access can be revoked for a user at any time.

Users granted access can view the latest deployment from a specific branch when logged in with their Vercel account.
They can also leave preview [Comments](/docs/comments) if these are enabled on your team.

Those on the Hobby plan can only have one external user per account. If you need more, you can upgrade to a [Pro plan](/docs/plans/pro-plan/trials).

You can manage access requests in the following way.

1. From your [dashboard](/dashboard), go to [**Deployment Protection**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Fdeployment-protection\&title=Go+to+Deployment+Protection+settings) in the sidebar
2. Choose the **Requests** section in the sidebar to see pending requests
3. Choose **Access** to manage existing access

![Access requests can be approved and declined on the Dashboard > Settings > Deployment Protection > Requests section.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/deployments/preview-deployments/manage-requests.png)

Access requests can be approved and declined on the Dashboard > Settings > Deployment Protection > Requests section.

![Granted access requests can be managed on the Dashboard > Settings > Deployment Protection > Access section.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/deployments/preview-deployments/granted-access-list.png)

Granted access requests can be managed on the Dashboard > Settings > Deployment Protection > Access section.

You can also manage access requests using the share modal on the deployment page.

![Access requests can be approved, declined and revoked in the deployment share modal.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/deployments/preview-deployments/manage-access-v2-light.png)

Access requests can be approved, declined and revoked in the deployment share modal.

## Vercel Authentication security considerations

Disabling Vercel Authentication renders all existing deployments unprotected. When you re-enable it, previously authenticated users can maintain access without a new login, provided they already authenticated to the specific deployment and have a cookie set in their browser. The authentication token sent as a cookie is restricted to one URL and isn't transferable, even between URLs pointing to the same deployment.

| Consideration                 | Description                                                                                                                                                                                                                                                                                                                                                                                          |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Environment configuration** | Can be enabled for different environments. See [Choose which URLs to protect](/docs/deployment-protection#choose-which-urls-to-protect)                                                                                                                                                                                                                                                              |
| **Compatibility**             | Works alongside [Password Protection](/docs/deployment-protection/methods-to-protect-deployments/password-protection) and [Trusted IPs](/docs/deployment-protection/methods-to-protect-deployments/trusted-ips)                                                                                                                                                                                      |
| **Bypass methods**            | Can be bypassed using [Shareable Links](/docs/deployment-protection/methods-to-bypass-deployment-protection/sharable-links) and [Protection bypass for Automation](/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation), or by callers listed in [Trusted Sources](/docs/deployment-protection/methods-to-bypass-deployment-protection/trusted-sources) |
| **Disabling**                 | All existing deployments become unprotected when Vercel Authentication is disabled                                                                                                                                                                                                                                                                                                                   |
| **Re-enabling**               | Users who have logged in previously will still have access without re-authenticating                                                                                                                                                                                                                                                                                                                 |
| **Token scope**               | Tokens are valid for a single URL and are not reusable across different URLs                                                                                                                                                                                                                                                                                                                         |

## Managing Vercel Authentication

Admins and members can enable or disable Vercel Authentication for their team. Hobby teams can also enable or disable for their own projects. Vercel Authentication is managed on a **per-project** basis.

You can manage Vercel Authentication through the dashboard, API, or Terraform:

### How to manage Vercel Authentication from the dashboard

### 1. Go to project deployment protection settings

From your Vercel [dashboard](/dashboard):

1. **Select the project** that you wish to enable Vercel Authentication for
2. Go to [**Deployment Protection**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Fdeployment-protection\&title=Go+to+Deployment+Protection+settings) in the sidebar

### 2. Enable and configure Vercel Authentication

From the **Vercel Authentication** section:

1. Use the toggle to enable the feature
2. Select the [deployment environment](/docs/deployments/environments) you want to protect
3. Select **Save**

Vercel Authentication now protects all your existing and future deployments in the environments you selected. Next time when you access a deployment, you will be asked to log in with Vercel if you aren't already logged in, you will be redirected to the deployment URL and a cookie will be set in your browser for that deployment URL.

![Enabling Vercel Authentication.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/projects/sso-protection-light.png)

Enabling Vercel Authentication.

### How to manage Vercel Authentication with the API

You can manage Vercel Authentication using the Vercel API endpoint to [update an existing project](/docs/rest-api/projects/update-an-existing-project) with the following body. Set `deploymentType` to one of these values:

- `all_except_custom_domains`: Standard Protection
- `prod_deployment_urls_and_all_previews`: (Legacy) Standard Protection
- `all`: All Deployments
- `preview`: (Legacy) Pre-Production Deployments

To enable or update Vercel Authentication, send the `ssoProtection` object:

```json
{
  "ssoProtection": {
    "deploymentType": "all_except_custom_domains"
  }
}
```

To disable Vercel Authentication, set `ssoProtection` to `null`:

```json
{
  "ssoProtection": null
}
```

### How to manage Vercel Authentication with Terraform

You can configure Vercel Authentication using `vercel_authentication` in the `vercel_project` data source in the [Vercel Terraform Provider](https://registry.terraform.io/providers/vercel/vercel/latest/docs/data-sources/project).

## Troubleshoot cross-origin static asset errors

Use relative paths such as `/styles.css` for static assets on protected deployments. In your browser's **Network** panel, compare the URL of a failing CSS or JavaScript request with the URL in the address bar.

If you visit a branch alias or custom domain, URLs built from [`VERCEL_URL`](/docs/environment-variables/system-environment-variables) can point to a different hostname for the same deployment. The browser doesn't send the alias's Vercel Authentication cookie to that hostname. The asset request can return `401 Unauthorized`, and the browser may report `net::ERR_BLOCKED_BY_ORB`.

For Sitecore JSS with Next.js, open [**Environment Variables**](/docs/environment-variables/managing-environment-variables) in your project. In non-editing environments, set `PUBLIC_URL` to an empty string to generate relative paths. Deleting the variable can make Sitecore JSS fall back to `VERCEL_URL`. If you need absolute URLs, set `PUBLIC_URL` to the stable origin visitors use, such as `https://www.example.com`.

Redeploy and reload the alias. Confirm that the browser requests assets from the same hostname as the page and loads them with Vercel Authentication still on.

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
````

</details>

<details>
<summary>Tool call 11 · WebFetch: https://vercel.com/docs/git · 22:46:43</summary>

**url:** `https://vercel.com/docs/git`

**prompt:**

```text
Quote exactly what this page says about which branch pushes create preview deployments versus production deployments, and anything about Git Fork Protection. Include exact short quotes.
```

</details>

<details>
<summary>Output of tool call 11 · 22:46:43</summary>

```text
Fetched https://vercel.com/docs/git (HTTP 200 OK, text/markdown, 24108 characters).
<fetched-web-content>
---
title: Deploying Git Repositories with Vercel
description: "Connect a Git repository to Vercel, choose your production branch, and troubleshoot commits that don't trigger preview or production deployments."
url: "https://vercel.com/docs/git"
docs_index: /llms.txt
lastUpdated: 2026-12-16
navTitle: "Git"
related:
  - /docs/git/vercel-for-github
  - /docs/git/vercel-for-gitlab
  - /docs/git/vercel-for-bitbucket
  - /docs/git/vercel-for-origin
  - /docs/git/vercel-for-azure-pipelines
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

Vercel allows for **automatic deployments on every branch push** and merges onto the [production branch](#production-branch) of your [GitHub](/docs/git/vercel-for-github), [GitLab](/docs/git/vercel-for-gitlab), [Bitbucket](/docs/git/vercel-for-bitbucket), [Origin](/docs/git/vercel-for-origin), and [Azure DevOps Pipelines](/docs/git/vercel-for-azure-pipelines) projects.

Using Git with Vercel provides the following benefits:

- [Preview deployments](/docs/deployments/environments#preview-environment-pre-production) for every push.
- [Production deployments](/docs/deployments/environments#production-environment) for the most recent changes from the [production branch](#production-branch).
- Instant rollbacks when reverting changes assigned to a custom domain.
- CI tasks like lint, typecheck, and tests on every push with [Vercel CI](/docs/ci).

When working with Git, have a branch that works as your production branch, often called `main`. After you create a pull request (PR) to that branch, Vercel creates a unique deployment you can use to preview any changes. Once you are happy with the changes, you can merge your PR into the `main` branch, and
Vercel will create a production deployment.

You can choose a different [production branch](#production-branch). If a push doesn't create a deployment, [check the commit author and build settings](#commits-not-triggering-deployments).

## Managing deployment notifications

Choose where to change notification settings based on the source of the message:

| Notification                                           | Where to manage it                                                                                                                                                                                                    |
| ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Email from GitHub, GitLab, or Bitbucket                | Your Git provider's notification preferences. See [Git provider emails](#git-provider-emails).                                                                                                                        |
| Vercel bot comments on GitHub pull requests or commits | Your project's **Git** settings. See [Silence GitHub comments](/docs/git/vercel-for-github#silence-github-comments).                                                                                                  |
| GitHub deployment activity on a pull request           | The **deployment\_status Events** control in your project's **Git** settings. See [Silence deployment notifications on pull requests](/docs/git/vercel-for-github#silence-deployment-notifications-on-pull-requests). |
| Notifications sent by Vercel                           | Your [Vercel notification preferences](/docs/notifications#managing-notifications).                                                                                                                                   |

### Git provider emails

Your Git provider controls email delivery for repository activity and CI workflows. Adjust the preferences for the repository or event type generating the email:

- **GitHub**: Configure email delivery for [watched repositories and conversations](https://docs.github.com/en/subscriptions-and-notifications/get-started/configuring-notifications). If you deploy through GitHub Actions, review [workflow-run notifications](https://docs.github.com/en/actions/concepts/workflows-and-actions/notifications-for-workflow-runs) separately.
- **GitLab**: Configure [notification levels](https://docs.gitlab.com/user/profile/notifications/) globally, per group, or per project. Use a custom level to choose the events you receive, including pipeline events when you use GitLab CI/CD.
- **Bitbucket**: Manage [email notifications and watched activity](https://support.atlassian.com/bitbucket-cloud/docs/manage-email-notifications-for-watched-objects/) in your personal Bitbucket settings.

Changing your provider's email preferences affects your notifications. Changing Vercel's bot-comment or deployment-event settings affects the project's Git integration for everyone.

Before disabling GitHub `deployment_status` events, check whether any GitHub Actions workflows depend on them. Follow the [migration instructions](/docs/git/vercel-for-github#migrating-from-deployment_status) to use `repository_dispatch` where appropriate.

## Supported Git Providers

- [GitHub Free](https://github.com/pricing)
- [GitHub Team](https://github.com/pricing)
- [GitHub Enterprise Cloud](https://docs.github.com/en/get-started/learning-about-github/githubs-products#github-enterprise)
- [GitLab Free](https://about.gitlab.com/pricing/)
- [GitLab Premium](https://about.gitlab.com/pricing/)
- [GitLab Ultimate](https://about.gitlab.com/pricing/)
- [GitLab Enterprise](https://about.gitlab.com/enterprise/)
- [Bitbucket Free](https://www.atlassian.com/software/bitbucket/pricing)
- [Bitbucket Standard](https://www.atlassian.com/software/bitbucket/pricing)
- [Bitbucket Premium](https://www.atlassian.com/software/bitbucket/pricing)
- [Origin](/docs/git/vercel-for-origin) (public beta)
- [Azure Pipelines](https://learn.microsoft.com/en-us/azure/devops/pipelines/get-started/what-is-azure-pipelines)

### Self-Hosted examples

- [GitHub Enterprise Server](/docs/git/external-pipelines)
- [Self-Managed GitLab](/docs/git/external-pipelines#gitlab-pipelines)
- [Bitbucket Data Center (Self-Hosted)](/docs/git/external-pipelines#bitbucket-data-center)

If your provider is not listed here, you can also use the [Vercel CLI to deploy](/docs/cli/deploying-from-cli#deploying-from-a-ci/cd-pipeline) with any git provider.

## Deploying a Git repository

Setting up your GitHub, GitLab, Bitbucket, or Origin repository on Vercel is only a matter of clicking the ["New Project"](/new) button on the top right of your dashboard and following the steps.

> **Note:**
>
> For Azure DevOps repositories, use the [Vercel Deployment
> Extension](/docs/git/vercel-for-azure-pipelines)

After clicking it, you'll be presented with a list of repositories available from your connected Git providers.

To select a different Git namespace or provider, you can use the dropdown list on the top left of the section.

![](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/deployments/git/index/repo-list-light.png)

A list of repositories available from your connected Git providers.

You can also [import a third-party Git repository](/new/git/third-party).

After you've selected the Git repository or template you want to use for your new project, you'll be taken to a page where you can configure your project before it's deployed.

You can:

- Customize the project's name
- Select [a **Framework Preset**](/docs/builds/configure-a-build#framework-preset)
- Select the root directory of your project
- Configure [Build Output Settings](/docs/builds/configure-a-build#build-command)
- Set [Environment Variables](/docs/environment-variables)

When your settings are correct, you can select the **Deploy** button to initiate a deployment.

### Creating a deployment from a Git reference

You can initiate new deployments directly from the Vercel Dashboard using a Git reference. This approach is ideal when automatic deployments are interrupted or unavailable.

To create a deployment from a Git reference:

1. From your [dashboard](/dashboard), select the project you'd like to create a deployment for

2. Open **Deployments** in the sidebar. Once on the Deployments page, select the **Create Deployment** button

3. Depending on how you would like to deploy, enter the following:
   - **Targeted Deployments:** Provide the unique ID (SHA) of a commit to build a deployment based on that specific commit
   - **Branch-Based Deployments:** Provide the full name or URL of a branch when you want to build the most recent changes from that specific branch (for example, `deploy` or `https://github.com/vercel/examples/tree/deploy`)

4. Select **Create Deployment**. Vercel will build and deploy your commit or branch as usual

When the same commit appears in multiple branches, Vercel will prompt you to choose the appropriate branch configuration. Your choice determines settings like the environment variables linked to each branch.

## Deploying private Git repositories

As an additional security measure, Vercel deploys commits on private GitHub and Bitbucket repositories (and commits of forks that target those repositories) only if the commit author also has access to the respective project on Vercel.

Depending on whether the owner of the connected Vercel project is a Hobby team or a Pro or Enterprise team, the behavior changes as mentioned in the sections below.

Repository visibility decides which repositories this check covers: every private GitHub or Bitbucket repository connected to a Vercel project, whether a personal account, a GitHub organization, or a Bitbucket workspace owns it.

Which repositories trigger this check does not decide whether a particular commit author can deploy. The plan of the Vercel team that owns the project, and that author's membership of the team, decide that.

For public Git repositories, [a different behavior](/docs/git#deploying-forks-of-public-git-repositories) applies.

### Using Pro and Enterprise teams

To deploy commits under a Vercel Pro or Enterprise team, the commit author must be a member of the team containing the Vercel project connected to the Git repository.

Membership is verified by finding the Vercel user associated with the commit author through [**Login Connections**](/docs/accounts#login-methods-and-connections). If a Vercel user is found, it checks if the account is a member of the team.

If the commit author is not yet a member but has a Vercel account, they may be automatically added to the team or require approval, depending on your [collaboration settings](/d?to=%2F%5Bteam%5D%2F%7E%2Fsettings%2Fmembers%23collaboration-settings\&title=Collaboration+Settings). Both Pro and Enterprise teams can choose between **Auto Approval** and **Manual Approval** for private-repository committers. If the commit author does not have a Vercel account, they must create one and link their Git provider before they can deploy.

With **Auto Approval**, Vercel adds the commit author to your team with the [Developer role](/docs/rbac/access-roles#developer-role), which is a paid seat on Pro and Enterprise teams, and there's no confirmation step. To decide who becomes a paid member of your team, select **Manual Approval** in your team's **Settings** > **Members** > **Collaboration**. With **Manual Approval**, no seat is added until a team owner approves the pending membership. For how each mode affects billing, see [Collaboration settings](/docs/accounts#collaboration-settings).

### Using Hobby teams

You cannot deploy to a Hobby team from a private repository in a GitHub organization, GitLab group, or Bitbucket workspace. Consider making the repository public or upgrading to [Pro](/docs/plans/pro-plan).

To deploy commits under a Hobby team, the commit author must be the owner of the Hobby team containing the Vercel project connected to the Git repository. This is verified by comparing the [**Login Connections**](/docs/accounts#login-methods-and-connections) Hobby team's owner with the commit author.

If the commit author is not the owner of the destination Hobby team, the deployment will be prevented, and a recommendation to transfer the project to a Pro team will be displayed on the Git provider.

After transferring the project to a Pro team, commit authors can be added as members of that team. The behavior mentioned in the [section above](/docs/git#using-pro-and-enterprise-teams) will then apply to them whenever they commit.

## Deploying forks of public Git repositories

When a public repository is forked, commits from it will usually deploy automatically. However, when you receive a pull request from a fork of your repository, Vercel will require authorization from you or a [team member](/docs/accounts#team-membership) to deploy the pull request. This is a security measure that protects you from leaking sensitive project information. A link to authorize the deployment will be posted as a comment on the pull request.

The authorization step will be skipped if the commit author is already a [team member](/docs/accounts#team-membership) on Vercel.

## Protected Git Scopes

> Protected Git Scopes are available on [Enterprise](/docs/plans/enterprise) plan
>
> Those with the [owner](/docs/rbac/access-roles#owner-role) role can access this feature

Teams often need control over who can deploy their repositories to which teams or accounts. For example, a user on your team may accidentally try to deploy your project on their personal Vercel Account. To control this, you can add a Protected Git Scope.

Protected Git Scopes restrict Vercel account and team access to Organization-level Git repositories. This ensures that only authorized Vercel teams can deploy your repositories.

If your team isn't on the Enterprise plan, [contact our sales team](/contact/sales) to get access to Protected Git Scopes.

### Managing Protected Git Scopes

You can [add](#adding-a-protected-git-scope) up to five Protected Git Scopes to your Vercel Team. Protected Git Scopes are configured at the team level, not per project. Multiple teams can specify the same scope, allowing both teams access.

To add a Protected Git Scope to your Vercel Team, you must be an [Owner](/docs/rbac/access-roles#owner-role) of the Vercel Team, and have the required permission in the Git namespace.

For GitHub you must be an `admin`, for GitLab you must be an `owner`, and for Bitbucket you must be an `owner`.

### Adding a Protected Git Scope

To add a Protected Git Scope:

1. Go to your Team's dashboard and open **Settings** in the sidebar.
2. In the **Security & Privacy** section, go to **Protected Git Scopes**.

![](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/security/protected-git-scopes-light.png)

3. Select **Add Scope** to add a new Protected Git Scope.
4. In the modal, select the Git provider you wish to add:

   ![](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/security/protected-git-scopes-modal-1-light.png)
5. In the modal, select the Git namespace you wish to add:

   ![](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/security/protected-git-scopes-modal-2-light.png)
6. Select **Save**.

### Removing a Protected Git Scope

To remove a Protected Git Scope:

1. Go to your Team's dashboard and open **Settings** in the sidebar.
2. In the **Security & Privacy** section, go to **Protected Git Scopes**.

![](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/security/protected-git-scopes-light.png)

3. Select **Remove** to remove the Protected Git Scope.

## Production branch

A [Production deployment](/docs/deployments/environments#production-environment) will be created each time you merge to the **production branch**.

### Default configuration

When you create a new Project from a Git repository on Vercel, the Production Branch will be selected in the following order:

- The `main` branch.
- If not present, the `master` branch ([more details](/blog/custom-production-branch#a-note-on-the-master-branch)).
- \[Only for Bitbucket]: If not present, the "production branch" setting of your Git repository is used.
- If not present, the Git repository's default branch.

### Customizing the production branch

On the **Environments** page in the **Project Settings**, you can change your production branch:

- Click on the **Production** environment and go to **Branch Tracking**
- Change the name of the branch and click **Save**

Whenever a new commit is then pushed to the branch you configured here, a [production deployment](/docs/deployments/environments#production-environment) will be created for you.

## Preview branches

While the [production branch](/docs/git#production-branch) is a single Git branch that contains the code that is served to your visitors, all other branches are deployed as pre-production branches (either preview branches, or if you have configured them, custom environments branches).

For example, if your production branch is `main`, then [by default](/docs/git#using-custom-environments) all the Git branches that are not `main` are considered preview branches. That means there can be many preview branches, but only a single production branch.

To learn more about previews, see the [Preview Deployments](/docs/deployments/environments#preview-environment-pre-production) page.

By default, every preview branch automatically receives its own domain similar to the one shown below, whenever a commit is pushed to it. To learn more about generated URLs, see the [Accessing Deployments through Generated URLs](/docs/deployments/generated-urls#generated-from-git) page.

### Multiple preview phases

For most use cases, the default preview behavior mentioned above is enough. If you'd like your changes to pass through multiple phases of preview branches instead of a single phase, you can accomplish it by [assigning Domains](/docs/domains/working-with-domains/assign-domain-to-a-git-branch) and [Environment Variables](/docs/environment-variables#preview-environment-variables) to specific Preview Branches.

For example, you could create a phase called "Staging" where you can accumulate Preview changes before merging them onto production by following these steps:

1. Create a Git branch called "staging" in your Git repository.
2. Add a domain of your choice (like `staging.example.com`) on your Vercel project and assign it to the "staging" Git branch [like this](/docs/domains/working-with-domains/assign-domain-to-a-git-branch).
3. Add Environment Variables that you'd like to use for your new Staging phase on your Vercel project [like this](/docs/environment-variables#preview-environment-variables).
4. Push to the "staging" Git branch to update your Staging phase and automatically receive the domain and environment variables you've defined.
5. Once you're happy with your changes, you would then merge the respective Preview Branch into your production branch. However, unlike with the default Preview behavior, you'd then keep the branch around instead of deleting it, so that you can push to it again in the future.

Alternatively, teams on the Pro plan can use [custom environments](/docs/deployments/environments#custom-environments).

### Using custom environments

[Custom environments](/docs/deployments/environments#custom-environments) allow you to create and define a pre-production environment. As part of creating a custom environment, you can match specific branches or branch names, including `main`, to automatically deploy to that environment. You can also attach a domain to the environment.

## Troubleshooting

### Commits not triggering deployments

If a Git push doesn't trigger a Vercel deployment, check the author's Git login and your project's build settings before reinstalling the integration. Look for the commit in **Deployments**, then check your team's [Activity Log](/docs/activity-log) and any Vercel bot comments for errors.

1. In the commit author's [account settings](/account/authentication), open **Authentication** and reconnect the Git provider if the login connection expired or disappeared. Linking the same Git account to a second Vercel account removes the first connection.
2. Compare the latest commit's author email (`git log -1 --format=%ae`) with the addresses your Git provider has verified. If they don't match, correct `git config user.email` for future commits. Check the author's [access to the project](#deploying-private-git-repositories). For private GitHub and Bitbucket repositories, the author must belong to the Pro or Enterprise team or own the Hobby team. Hobby doesn't support private repositories in GitHub organizations, GitLab groups, or Bitbucket workspaces.
3. If the deployment shows `CANCELED`, check **Settings** > **Build and Deployment** > [**Ignored Build Step**](/docs/project-configuration/project-settings#ignored-build-step). Test the command with paths relative to the project's **Root Directory**. Exit code `0` skips the build and `1` continues it. Check what the script compares. For example, `git diff HEAD^ HEAD --quiet -- .` compares `HEAD` with its first parent and can miss earlier changes since the last successful deployment.
4. Check [`git.deploymentEnabled`](/docs/project-configuration/git-configuration#git.deploymentenabled) in `vercel.json` for `false` globally or a rule that disables your branch. Vercel can also [skip unaffected projects](/docs/monorepos#skipping-unaffected-projects) in a monorepo or reuse a deployment for the same commit SHA.
5. Verify webhook permissions. On GitHub, check [your repository role](/docs/git/vercel-for-github#check-your-repository-permissions) and [the Vercel GitHub App's repository access](/docs/git/vercel-for-github#grant-the-vercel-github-app-access-to-the-repository). To configure webhooks, you need [Maintainer access on GitLab](/docs/git/vercel-for-gitlab#missing-git-repository) or [Admin access on Bitbucket](/docs/git/vercel-for-bitbucket#missing-git-repository).
6. If push events still don't arrive, reconnect the repository in [**Settings** > **Git**](/docs/project-configuration/project-settings#git). Reinstall the Vercel GitHub App only if delivery still fails with the correct permissions. Uninstalling the app interrupts other repositories that use the same installation.
7. Compare your usage with the [daily deployment limits](/docs/limits#general-limits) and [concurrent build limits](/docs/builds/managing-builds#concurrency-limits-by-plan). If you reach the daily limit, wait for the rate limit window to reset. When all build slots are busy, new builds [wait in the queue](/docs/builds/build-queues).

| Plan       | Deployments per day | Concurrent builds                                                                                         |
| ---------- | ------------------- | --------------------------------------------------------------------------------------------------------- |
| Hobby      | 100                 | 1                                                                                                         |
| Pro        | 6,000               | Up to 500 on demand. Without on-demand concurrency, 3 by default unless your team has a configured limit. |
| Enterprise | Custom              | Custom                                                                                                    |

To verify the fix, push a new commit that changes the project on a preview branch and look for its SHA in **Deployments**.

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
```

</details>

<details>
<summary>Tool call 12 · WebFetch: https://vercel.com/docs/git/vercel-for-github · 22:46:43</summary>

**url:** `https://vercel.com/docs/git/vercel-for-github`

**prompt:**

```text
Quote exactly what this page says about pushing non-production branches versus main (production) creating deployments, and any mention of Git Fork Protection. Include exact short quotes.
```

</details>

<details>
<summary>Output of tool call 12 · 22:46:43</summary>

````text
Fetched https://vercel.com/docs/git/vercel-for-github (HTTP 200 OK, text/markdown, 27787 characters).
<fetched-web-content>
---
title: Deploying GitHub Projects with Vercel
description: Vercel for GitHub automatically deploys your GitHub projects with Vercel, providing Preview Deployment URLs, and automatic Custom Domain updates.
url: "https://vercel.com/docs/git/vercel-for-github"
docs_index: /llms.txt
lastUpdated: 2026-12-15
navTitle: "GitHub"
related:
  - /docs/deployments/generated-urls
  - /docs/domains/working-with-domains
  - /docs/git
  - /docs/project-configuration/project-settings
  - /docs/project-configuration/git-configuration
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

Vercel for GitHub automatically deploys your GitHub projects with [Vercel](/), providing [Preview Deployment URLs](/docs/deployments/generated-urls#viewing-generated-urls), and automatic [Custom Domain](/docs/domains/working-with-domains) updates.

## Supported GitHub Products

- [GitHub Free](https://github.com/pricing)
- [GitHub Team](https://github.com/pricing)
- [GitHub Enterprise Cloud](https://docs.github.com/en/get-started/learning-about-github/githubs-products#github-enterprise)
- [GitHub Enterprise Server](#using-github-actions) (When used with GitHub Actions)

> **Note:**
>
> When using [Data Residency with a unique subdomain](https://docs.github.com/en/get-started/learning-about-github/githubs-plans#github-enterprise:~:text=The%20option%20to%20host%20your%20company%27s%20data%20in%20a%20specific%20region%2C%20on%20a%20unique%20subdomain) on GitHub Enterprise Cloud you'll need to use [GitHub Actions](#using-github-actions)

## Deploying a GitHub Repository

The [Deploying a Git repository](/docs/git#deploying-a-git-repository) guide outlines how to create a new Vercel Project from a GitHub repository, and enable automatic deployments on every branch push.

## Changing the GitHub Repository of a Project

If you'd like to connect your Vercel Project to a different GitHub repository or disconnect it, you can do so from the [Git section](/docs/project-configuration/project-settings#git) in the Project Settings.

### A Deployment for Each Push

Vercel for GitHub will **deploy every push by default**. This includes
pushes and pull requests made to branches. This allows those working within the
repository to preview changes made before they are pushed to production.

With each new push, if Vercel is already building a previous commit on the same branch, the current build will complete and any commit pushed during this time will be queued. Once the first build completes, the most recent commit will begin deployment and the other queued builds will be cancelled. This ensures that you always have the latest changes deployed as quickly as possible.

You can disable this feature for GitHub by configuring the [github.autoJobCancelation](/docs/project-configuration/git-configuration#github.autojobcancelation) option in your `vercel.json` file.

### Select Turbo for one deployment

To select a [Turbo build machine](/docs/builds/managing-builds#build-machines) for one deployment, include the exact, case-sensitive marker `#VERCEL_BUILD_MACHINE=TURBO` in the Git commit message. This marker currently supports deployments triggered by Vercel's GitHub integration only. Vercel's GitLab and Bitbucket integrations don't support it.

For example, create a commit with a subject and the marker in its body:

```bash
git commit -m "Test this change with Turbo" \
  -m "#VERCEL_BUILD_MACHINE=TURBO"
```

The marker applies only to the deployment triggered by that commit. It doesn't change the project's build machine settings. You must have permission to update the project's build machine. If Turbo isn't available or you don't have permission, Vercel uses the project's normal build machine selection instead of failing the deployment. Normal Turbo plan eligibility and billing still apply.

### Updating the Production Domain

If [Custom Domains](/docs/domains/working-with-domains/add-a-domain) are set from a project domains dashboard, pushes and merges to the [Production Branch](/docs/git#production-branch) (commonly "main") will be made live to those domains with the latest deployment made with a push.

If you decide to revert a commit that has already been deployed to production, the previous [Production Deployment](/docs/deployments/environments#production-environment) from a commit will automatically be made available at the [Custom Domain](/docs/domains/working-with-domains/add-a-domain) instantly; providing you with instant rollbacks.

### Preview URLs for the Latest Changes for Each Pull Request

The latest push to any pull request will automatically be made available at a unique [preview URL](/docs/deployments/generated-urls#viewing-generated-urls) based on the project name, branch, and team or username. These URLs will be provided through a comment on each pull request. Vercel also supports Comments on preview deployments made from PRs on GitHub. [Learn more about Comments on preview deployments in GitHub here](/docs/comments/integrations#git-provider-integration).

### Deployment Authorizations for Forks

If you receive a pull request from a fork of your repository, Vercel will require authorization from you or a [team member](/docs/rbac/managing-team-members) to deploy the pull request.

This behavior protects you from leaking sensitive project information such as environment variables and the [OIDC Token](/docs/oidc).

You can disable [Git Fork Protection](/docs/project-configuration/security-settings#git-fork-protection) in the Security section of your Project Settings.

Vercel for GitHub uses the deployment API to bring you an extended user interface both in GitHub, when showing deployments, and Slack, if you have notifications setup using the [Slack GitHub app](https://slack.github.com/).

You will see all of your deployments, production or preview, from within GitHub on its own page.

Due to using GitHub's Deployments API, you will also be able to integrate with other services through [GitHub's checks](https://help.github.com/en/articles/about-status-checks). Vercel will provide the deployment URL to the checks that require it, for example; to a testing suite such as [Checkly](https://checklyhq.com/docs/cicd/github/).

### Configuring for GitHub

To configure the Vercel for GitHub integration, see [the configuration reference for Git](/docs/project-configuration/git-configuration).

### System environment variables

You may want to use different workflows and APIs based on Git information. To support this, the following [System Environment Variables](/docs/environment-variables/system-environment-variables) are exposed to your Deployments:

#### VERCEL\_GIT\_PROVIDER

The Git Provider the deployment is triggered from. In the case of GitHub, the value is always `github`.

#### VERCEL\_GIT\_REPO\_SLUG

The origin repository of the app on GitHub.

```bash title=".env"
VERCEL_GIT_REPO_SLUG=my-site
```

#### VERCEL\_GIT\_REPO\_OWNER

The GitHub organization that owns the repository the deployment is triggered from.

```bash title=".env"
VERCEL_GIT_REPO_OWNER=acme
```

#### VERCEL\_GIT\_REPO\_ID

The ID of the GitHub repository the deployment is triggered from.

```bash title=".env"
VERCEL_GIT_REPO_ID=117716146
```

#### VERCEL\_GIT\_COMMIT\_REF

The GitHub branch that the deployment was made from.

```bash title=".env"
VERCEL_GIT_COMMIT_REF=improve-about-page
```

#### VERCEL\_GIT\_COMMIT\_SHA

The GitHub [SHA](https://help.github.com/articles/github-glossary/#commit) of the commit the deployment was triggered by.

```bash title=".env"
VERCEL_GIT_COMMIT_SHA=fa1eade47b73733d6312d5abfad33ce9e4068081
```

#### VERCEL\_GIT\_COMMIT\_MESSAGE

The message attached to the GitHub commit the deployment was triggered by. The message is truncated if it exceeds 2048 bytes.

```bash title=".env"
VERCEL_GIT_COMMIT_MESSAGE=Update about page
```

#### VERCEL\_GIT\_COMMIT\_AUTHOR\_LOGIN

The GitHub username belonging to the author of the commit that the project was deployed by.

```bash title=".env"
VERCEL_GIT_COMMIT_AUTHOR_LOGIN=timmytriangle
```

#### VERCEL\_GIT\_COMMIT\_AUTHOR\_NAME

The GitHub name belonging to the author of the commit that the project was deployed by.

```bash title=".env"
VERCEL_GIT_COMMIT_AUTHOR_NAME=Timmy Triangle
```

#### VERCEL\_GIT\_PULL\_REQUEST\_ID

The GitHub pull request id the deployment was triggered by. If a deployment is created on a branch before a pull request is made, this value will be an empty string.

```bash title=".env"
VERCEL_GIT_PULL_REQUEST_ID=23
```

We require some permissions through our Vercel for GitHub integration. Below are listed the permissions required and a description for what they are used for.

### Repository Permissions

Repository permissions allow us to interact with repositories belonging to or associated with (if permitted) the connected account.

| Permission        | Read | Write | Description                                                                                                               |
| ----------------- | ---- | ----- | ------------------------------------------------------------------------------------------------------------------------- |
| `Administration`  | Y    | Y     | Allows us to create repositories on the user's behalf.                                                                    |
| `Checks`          | Y    | Y     | Allows us to add checks against source code on push.                                                                      |
| `Contents`        | Y    | Y     | Allows us to fetch and write source code for new project templates for the connected user or organization.                |
| `Deployments`     | Y    | Y     | Allows us to synchronize deployment status between GitHub and the Vercel infrastructure.                                  |
| `Pull Requests`   | Y    | Y     | Allows us create deployments for each Pull Request (PR) and comment on those PR's with status updates.                    |
| `Issues`          | Y    | Y     | Allows us to interact with Pull Requests as with the `Pull Requests` permissions due to GitHub requiring both for access. |
| `Metadata`        | Y    | N     | Allows us to read basic repository metadata to provide a detailed dashboard.                                              |
| `Web Hooks`       | Y    | Y     | Allows us to react to various GitHub events.                                                                              |
| `Commit Statuses` | Y    | Y     | Allows us to synchronize commit status between GitHub and Vercel.                                                         |
| `Actions`         | Y    | N     | Allows agents to read workflow run logs to help diagnose CI failures.                                                     |
| `Workflows`       | Y    | Y     | Allows agents to configure and update CI workflow files on your behalf.                                                   |

### Organization Permissions

Organization permissions allow us to offer an enhanced experience through information about the connected organization.

| Permission | Read | Write | Description                                             |
| ---------- | ---- | ----- | ------------------------------------------------------- |
| `Members`  | Y    | N     | Allows us to offer a better team onboarding experience. |

### User Permissions

User permissions allow us to offer an enhanced experience through information about the connected user.

| Permission        | Read | Write | Description                                            |
| ----------------- | ---- | ----- | ------------------------------------------------------ |
| `Email addresses` | Y    | N     | Allows us to associate an email with a GitHub account. |

> **Note:**
>
> We use the permissions above to provide you with the best possible
> deployment experience. If you have any questions or concerns about any of the
> permission scopes, please [contact Vercel Support](/help#issues).

To sign up on Vercel with a different GitHub account, sign out of your current GitHub account.

Then, restart the Vercel [signup process](/signup).

## Missing Git repository

A GitHub repository can be missing from the import screen, or unavailable when you connect it to an existing project. This section explains why that happens and how to fix it.

### Why can't I find my GitHub repository in Vercel?

If you can't find your GitHub repository when you [create a project](/docs/git#deploying-a-git-repository) or connect an existing project, Vercel can't see it yet. Vercel connects to GitHub through the Vercel GitHub App, and the app only sees the repositories you grant it access to. Your role on the repository also controls whether you can import it.

Check these causes in order. Missing GitHub App access is the most common one.

### Check the selected Git account

The import screen lists repositories for one GitHub account or organization at a time. If the repository belongs to a different account or organization, select it from the account selector at the top left of the repository list.

### Grant the Vercel GitHub App access to the repository

When you install the Vercel GitHub App, you choose **All repositories** or **Only select repositories**. If you chose **Only select repositories**, the app can't see repositories you didn't select, including any repositories you've created since.

To grant access:

1. On the import screen, click **Adjust GitHub App Permissions** below the repository list, or **Configure GitHub App** if no repositories appear. You can also open the app from your GitHub **Settings** > **Applications** > **Installed GitHub Apps**, then click **Configure** next to Vercel.
2. Under **Repository access**, add the missing repository, or select **All repositories**.
3. Click **Save**.

For a repository that an organization owns, the Vercel GitHub App must be installed on that organization. If you aren't an organization Owner, GitHub sends your installation request to the Owners for approval.

### Check your repository permissions

If the Vercel GitHub App has access and you still can't see the repository, check who owns it and your role on it. The required permissions depend on whether a personal GitHub account or a GitHub organization [owns the repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories#about-repository-ownership).

#### Personal account repositories

To import or connect a GitHub repository owned by a [personal account](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/repository-access-and-collaboration/permission-levels-for-a-personal-account-repository), you must be the repository **Owner**. This allows Vercel to configure a webhook and automatically deploy your commits. A Collaborator on a personal repository cannot create new Vercel projects from that repository or connect it to existing projects.

#### Organization repositories

If an organization owns the repository, you need one of the following permissions to import or connect a GitHub repository:

- **Owner** of the GitHub organization

**OR**

- **Member** of the GitHub organization *with write or admin access to the repository*. If you are a Member of the organization and do not see the repository as an option in Vercel, or you cannot connect it, verify that you have the Write, Maintain, or Admin [access role](https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization#repository-roles-for-organizations) on the repository in addition to being an organization Member.

If you have access to the repository but are only an [Outside Collaborator in the GitHub organization](https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-outside-collaborators/adding-outside-collaborators-to-repositories-in-your-organization), you cannot import or connect a GitHub repository in Vercel. You need to be an Owner or a Member of the GitHub organization.

Contact your GitHub organization's Owner(s) to confirm your current role and repository-level access.

### Import the repository after you update access

After you update the GitHub App access or your repository role, return to the [import screen](/new) and search for the repository again. It now appears in the list, ready to import. If it still doesn't appear, work through the causes above again. Any one of them can block the repository, even when the others are correct.

## Silence GitHub comments

By default, comments from the Vercel GitHub bot will appear on your pull requests and commits. You can disable these comments while continuing to create preview deployments. To silence comments for your project:

1. From the Vercel [dashboard](/dashboard), select your project
2. From the **Settings** tab, select **Git**
3. Under **Connected Git Repository**, toggle the switches to your preference

If you had previously used the, now deprecated, [`github.silent`](/docs/project-configuration/git-configuration#github.silent) property in your project configuration, we'll automatically adjust the setting for you.

> **Note:**
>
> It is currently not possible to prevent comments for specific branches.

## Commit status

By default, git commits will receive a [GitHub Commit Status](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/collaborating-on-repositories-with-code-quality-features/about-status-checks#types-of-status-checks-on-github) for each project deployed by a commit. These
statuses indicates whether the commit successfully deployed or failed, or skipped its Vercel deployment.

Monorepos can enable a consolidated commit status to reduce noise on their pull requests and commits.
When projects are included in the consolidated commit status, they can also be configured as
soft failures, so they do not block merges or fail the commit. This is useful for projects that are temporarily
failing to deploy, so they do not block the rest of the team.

Configure the individual and consolidated commit status by going to the [Git settings](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Fgit%23git-commits) for your project

## Silence deployment notifications on pull requests

By default, Vercel notifies GitHub of deployments using [the `deployment_status` webhook event](https://docs.github.com/en/actions/writing-workflows/choosing-when-your-workflow-runs/events-that-trigger-workflows#deployment_status). This creates an entry in the activity log of GitHub's pull request UI.

Because Vercel also adds a comment to the pull request with a link to the deployment, unwanted noise can accumulate from the list of deployment notifications added to a pull request.

You can disable `deployment_status` events by:

- [Going to the Git settings for your project](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Fgit\&title=Project+Git+settings)
- Disabling the `deployment_status` Events toggle

> **Warning:**
>
> Before doing this, ensure that you aren't depending on `deployment_status`
> events in your GitHub Actions workflows. If you are, we encourage [migrating
> to `repository_dispatch` events](#migrating-from-deployment_status).

## Using GitHub Actions

Use [GitHub Actions to deploy to Vercel](/docs/git/external-pipelines) when you need to run checks before deploying or use GitHub Enterprise Server, which doesn't support Vercel's built-in Git integration. The runner builds your project with `vercel build`, then `vercel deploy --prebuilt` uploads `.vercel/output` without a second build on Vercel.

Choose a [branch, release tag, or hotfix workflow](/docs/git/external-pipelines#github-actions) and store your Vercel credentials as GitHub Actions secrets.

To run CI tasks like lint, typecheck, and tests on Vercel instead of GitHub Actions, use [Vercel CI](/docs/ci). If your checks already run in GitHub Actions, follow [Migrate from GitHub Actions to Vercel CI](/kb/guide/github-actions-to-vercel-ci).

### Deploying with a GitHub IP allow list

If your GitHub organization or enterprise uses an [IP allow list](https://docs.github.com/en/enterprise-cloud@latest/admin/configuring-settings/hardening-security-for-your-enterprise/restricting-network-traffic-to-your-enterprise-with-an-ip-allow-list), GitHub rejects API requests from IP addresses that aren't on the list. Vercel for GitHub uses the GitHub API to create projects, connect repositories, and fetch your source code for each build. Those requests come from Vercel's infrastructure, which uses dynamic IP addresses, so you can't add them to the allow list. The Git integration doesn't connect through your project's [Static IPs](/docs/networking/static-ips) either.

To keep the IP allow list on, build and deploy from GitHub Actions, as described above, instead of the Git integration. The workflow runs `vercel build` on your runner and uploads the result with `vercel deploy --prebuilt`, so Vercel doesn't need to call the GitHub API and you don't need to allow any Vercel IP addresses. GitHub requires [self-hosted runners or larger runners with static IP address ranges](https://docs.github.com/en/enterprise-cloud@latest/admin/configuring-settings/hardening-security-for-your-enterprise/restricting-network-traffic-to-your-enterprise-with-an-ip-allow-list#using-github-actions-with-an-ip-allow-list) for GitHub Actions when an IP allow list is on, so add your runners' IP addresses to the list.

On Enterprise plans, contact your Vercel account representative to discuss options for using the Git integration with an IP allow list.

### Repository dispatch events

> **Note:**
>
> This event will only trigger a workflow run if the workflow file exists on the
> default branch (e.g. `main`). If you'd like to test the workflow prior to
> merging to `main`, we recommend adding a [`workflow_dispatch`
> trigger](https://docs.github.com/en/actions/writing-workflows/choosing-when-your-workflow-runs/events-that-trigger-workflows#workflow_dispatch).

Vercel sends [`repository_dispatch` events](https://docs.github.com/en/actions/writing-workflows/choosing-when-your-workflow-runs/events-that-trigger-workflows#repository_dispatch) to GitHub when the status of your deployment changes. These events can trigger GitHub Actions, enabling continuous integration tasks dependent on Vercel deployments.

GitHub Actions can trigger on the following events:

```yaml
on:
  repository_dispatch:
    types:
      - 'vercel.deployment.ready'
      - 'vercel.deployment.success'
      - 'vercel.deployment.error'
      - 'vercel.deployment.canceled'
      # canceled as a result of the ignored build script
      - 'vercel.deployment.ignored'
      # canceled as a result of automatic deployment skipping https://vercel.com/docs/monorepos#skipping-unaffected-projects
      - 'vercel.deployment.skipped'
      - 'vercel.deployment.pending'
      - 'vercel.deployment.failed'
      - 'vercel.deployment.promoted'
```

`repository_dispatch` events contain a JSON payload with information about the deployment, such as deployment `url` and deployment `environment`. GitHub Actions can access this payload through `github.event.client_payload`. For example, accessing the URL of your triggering deployment through `github.event.client_payload.url`.

Read more and see the [full schema](https://github.com/vercel/repository-dispatch/blob/main/packages/repository-dispatch/src/types.ts) in [our `repository-dispatch` package](https://github.com/vercel/repository-dispatch).

#### Run end-to-end tests after a deployment

To test every deployment, trigger a workflow on the `vercel.deployment.success` event and point your test runner at the deployment URL from the payload. This example runs a [Playwright](https://playwright.dev/) test suite:

```yaml title=".github/workflows/e2e.yml"
name: End to End Tests

on:
  repository_dispatch:
    types:
      - 'vercel.deployment.success'

jobs:
  run-e2es:
    if: github.event_name == 'repository_dispatch'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd # v6.0.2
        with:
          ref: ${{ github.event.client_payload.git.sha }}
      - name: Install dependencies
        run: npm ci && npx playwright install --with-deps
      - name: Run tests
        run: npx playwright test
        env:
          BASE_URL: ${{ github.event.client_payload.url }}
```

GitHub runs `repository_dispatch` workflows against the last commit on the default branch. The `ref` input checks out the commit that Vercel deployed instead, so your tests come from the same commit as the deployment. Your Playwright configuration needs to read `BASE_URL` and use it as the [`baseURL`](https://playwright.dev/docs/api/class-testoptions#test-options-base-url).

The event fires for both preview and production deployments. To test only one of them, check `github.event.client_payload.environment` in the job's `if` condition.

If your project uses [Deployment Protection](/docs/deployment-protection), your tests need [Protection Bypass for Automation](/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation) to reach the deployment. See [end-to-end tests with Playwright](/docs/deployment-protection/automated-agent-access#end-to-end-tests-with-playwright) for the configuration.

If you use another CI provider, [configure a webhook](/docs/webhooks#configure-a-webhook) for the [`deployment.succeeded`](/docs/webhooks/webhooks-api#deployment.succeeded) event and start your test job when your CI provider receives it.

To run the tests on Vercel instead of GitHub Actions, see [running end-to-end tests in Vercel CI](/docs/ci/guides/end-to-end-tests).

#### Migrating from `deployment_status`

With `repository_dispatch`, the dispatch event `client_payload` contains details about your deployment allowing you to reduce GitHub Actions costs and complexity in your workflows.

For example, to migrate the GitHub Actions trigger for preview deployments for end-to-end tests:

Previously, we needed to check if the status of a deployment was successful. Now, with `repository_dispatch` we can trigger our workflow only on a successful deployment by specifying the `'vercel.deployment.success'` dispatch type.

Since we're no longer using the `deployment_status` event, we need to get the `url` from the `vercel.deployment.success` event's `client_payload`.

```yaml
name: End to End Tests

on:
  deployment_status: # [!code --]
  repository_dispatch: # [!code ++]
    types: # [!code ++]
     - 'vercel.deployment.success' # [!code ++]
jobs:
  run-e2es:
    if: github.event_name == 'deployment_status' && github.event.deployment_status.state == 'success' # [!code --]
    if: github.event_name == 'repository_dispatch' # [!code ++]
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd # v6.0.2
      - name: Install dependencies
        run: npm ci && npx playwright install --with-deps
      - name: Run tests
        run: npx playwright test
        env:
          BASE_URL: ${{ github.event.deployment_status.environment_url }} # [!code --]
          BASE_URL: ${{ github.event.client_payload.url }} # [!code ++]
```

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
````

</details>

<details>
<summary>Tool call 13 · WebFetch: https://vercel.com/docs/project-configuration/security-settings · 22:46:46</summary>

**url:** `https://vercel.com/docs/project-configuration/security-settings`

**prompt:** `Quote exactly what this page says about Git Fork Protection: what it blocks, its default state, and where it is set. Include exact short quotes.`

</details>

<details>
<summary>Output of tool call 13 · 22:46:46</summary>

```text
Fetched https://vercel.com/docs/project-configuration/security-settings (HTTP 200 OK, text/markdown, 3585 characters).
<fetched-web-content>
---
title: Security settings
description: Configure security settings for your Vercel project, including Vercel Support Code Visibility, Git Fork Protection, and Secure Backend Access with OIDC Federation.
url: "https://vercel.com/docs/project-configuration/security-settings"
docs_index: /llms.txt
lastUpdated: 2026-11-08
navTitle: "Security settings"
related:
  - /docs/vercel-firewall/attack-mode
  - /docs/plans/enterprise
  - /docs/plans/pro
  - /docs/rbac/managing-team-members
  - /docs/oidc
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

To adjust your project's security settings:

1. Select your project from your [dashboard](/dashboard)
2. Open [**Security**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Fsecurity\&title=Go+to+Security+settings) and select **Settings** in the sidebar

From here you can enable or disable [Attack Mode](/docs/vercel-firewall/attack-mode), [Vercel Support Code Visibility](#vercel-support-code-visibility), and [Git Fork Protection](#git-fork-protection).

## Vercel Support Code Visibility

> Vercel Support Code Visibility is available on [Enterprise](/docs/plans/enterprise) and [Pro](/docs/plans/pro) plans

This setting controls whether the Vercel Support team can view your deployment's source code. By default, it's disabled, so the source code is visible only to you and your team. The Vercel Support team might ask you to enable it to troubleshoot specific issues related to your source code. To allow them, open [Security](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Fsecurity\&title=Project+Security+Settings), enable **Vercel Support Code Visibility**, and click **Save**, then confirm by entering your `team-slug/project-name` and clicking Enable.

## Git fork protection

If you receive a pull request from a fork of your repository, Vercel will require authorization from you or a [Team Member](/docs/rbac/managing-team-members) to deploy the pull request.

This behavior protects you from leaking sensitive project information such as environment variables and the [OIDC Token](/docs/oidc).

You can disable this protection in the Security section of your Project Settings.

> **Note:**
>
> Do not disable this setting until you review Environment Variables in your
> project as well as `vercel.json` in your source code.

## Secure Backend Access with OIDC Federation

This feature allows you to secure access to your backend services by using short-lived, non-persistent tokens that are signed by Vercel's OIDC Identity Provider (IdP).

To learn more, see [Secure Backend Access with OIDC Federation](/docs/oidc).

## Recently Deleted Deployments

This section lists the recently deleted deployments of your project. You can restore a deleted deployment during its recovery period. To learn more, see [Restoring a deleted deployment](/docs/deployment-retention#restoring-a-deleted-deployment).

To set a limit on how long Vercel keeps older deployments for your project, use the **Deployment Retention Policy** section of your project's **Build and Deployment** settings. To learn more, see [Deployment Retention Policy](/docs/deployment-retention).

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
```

</details>

<details>
<summary>Tool call 14 · WebFetch: https://vercel.com/docs/instant-rollback · 22:46:46</summary>

**url:** `https://vercel.com/docs/instant-rollback`

**prompt:**

```text
Quote exactly what this page says about which plans can use Instant Rollback (Hobby in particular), and any limits on how far back or which deployments can be rolled back to. Include exact short quotes.
```

</details>

<details>
<summary>Output of tool call 14 · 22:46:47</summary>

````text
Fetched https://vercel.com/docs/instant-rollback (HTTP 200 OK, text/markdown, 10860 characters).
<fetched-web-content>
---
title: Performing an Instant Rollback on a Deployment
description: Learn how to perform an Instant Rollback on your production deployments and quickly roll back to a previously deployed production deployment.
url: "https://vercel.com/docs/instant-rollback"
docs_index: /llms.txt
lastUpdated: 2026-12-04
navTitle: "Instant Rollback"
related:
  - /docs/cron-jobs/manage-cron-jobs
  - /docs/deployments/promoting-a-deployment
  - /docs/cli/promote
  - /docs/rbac/access-roles
  - /docs/rbac/access-roles/extended-permissions
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

Vercel provides Instant Rollback as a way to quickly revert to a previous production deployment. This can be useful in situations that require a swift recovery from production incidents, like breaking changes or bugs. It's important to keep in mind that during a rollback:

- Vercel treats the rolled-back deployment as a restored version of a previous deployment
- The configuration used for the rolled-back deployment may become stale
- Vercel won't update environment variables if you change them in the project settings and will roll back to a previous build
- If the project uses [cron jobs](/docs/cron-jobs/manage-cron-jobs#rollbacks-and-promotions-with-cron-jobs), Vercel restores the cron job definitions associated with the target deployment. The project's **Disable Cron Jobs** setting persists across rollbacks and deployment promotions, so disabled cron jobs remain disabled until you explicitly re-enable them

For teams on a Pro or Enterprise plan, all deployments previously aliased to a production domain are [eligible to roll back](#eligible-deployments). Hobby users can roll back to the immediately previous deployment.

## How to roll back deployments

To initiate an Instant Rollback from the Vercel dashboard:

### 1. Select your project

On the project's overview page, you will see the Production Deployment tile. From there, click **Instant Rollback**.

![Access Instant Rollback from the production deployment tile.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/deployments/instant-rollback.png)

Access Instant Rollback from the production deployment tile.

### 2. Select the deployment to roll back to

After selecting Instant Rollback, you'll see an dialog that displays your current production deployment and the eligible deployments that you can roll back to.

If you're on the Pro or Enterprise plans, you can also click the **Choose another deployment** button to display a list of all [eligible](#eligible-deployments) deployments.

Select the deployment that you'd like to roll back to and click **Continue**.

![Dialog showing the current and previous deployments.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/deployments/rollback-process.png)

Dialog showing the current and previous deployments.

### 3. Verify the information

Once you've selected the deployment to roll back to, verify the roll back information:

- The names of the domains and sub-domains that will be rolled back
- There are no change in Environment Variables, and they will remain in their original state
- A reminder about the changing behavior of external APIs, databases, and CMSes used in the current or previous deployments

### 4. Confirm the rollback

Once you have verified the details, click the **Confirm Rollback** button. At this point, you'll get confirmation details about the successful rollback.

![Message for a successful roll back session.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/deployments/rollback-success.png)

Message for a successful roll back session.

> **Warning:**
>
> If you have custom aliases, ensure the domains listed above are correct. The
> rolled-back deployment does not include custom aliases since these are not a
> part of your project’s domain settings. Custom aliases will only be included
> if they were present on the previous production deployment.

### 5. Successful rollback

The rollback happens instantaneously. Vercel points your domains back to the selected deployment, and the production deployment tile highlights the canceled and rolled-back commits.

After a rollback, Vercel turns off auto-assignment of production domains. This means new pushes to your production branch won't replace the rolled-back deployment. To restore normal deployment behavior, see [Undo a rollback](#undo-a-rollback).

![Production tile showing details about the rolled-back deployment.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/deployments/rollback-on-production-tile.png)

Production tile showing details about the rolled-back deployment.

> **Note:**
>
> - You cannot run parallel roll backs on the same project
> - Only one deployment can be rolled back at a time for every project.
>   However, a rolled back deployment stays disabled in your deployment list
>   and can be accessed and re-reverted whenever you want

### Accessing Instant Rollback from Deployments tab

You can also roll back from the main **Deployments** section in your dashboard. Filtering the deployments list by `main` is recommended to view a list of [eligible roll back deployments](#eligible-deployments) as this list all your current and previous deployments promoted to production.

Click the vertical ellipses (⋮) next to the deployment row and select the **Instant Rollback** option from the context menu.

![Perform instant roll back on any of your main branch's deployments.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/deployments/rollback-from-deploys-list.png)

Perform instant roll back on any of your main branch's deployments.

## Undo a rollback

After a rollback, Vercel turns off [auto-assignment of production domains](/docs/deployments/promoting-a-deployment#staging-and-promoting-a-production-deployment). This means new pushes to your production branch won't go live automatically. To restore normal deployment behavior, you need to undo the rollback by promoting a different deployment.

### From the dashboard

When your project is in a rolled-back state, a **Manage** button appears on the production deployment tile:

1. On your project's overview page, click the **Manage** button on the production deployment tile
2. In the dialog, select the deployment you'd like to promote
3. Click **Confirm** to promote the selected deployment

This promotes the selected deployment to production and re-enables auto-assignment of production domains. New pushes to your production branch will go live automatically again.

### From the CLI

To undo a rollback from the command line, promote a deployment with [`vercel promote`](/docs/cli/promote):

```bash title="terminal"
vercel promote [deployment-id or url]
```

This has the same effect as undoing from the dashboard: it promotes the specified deployment and restores auto-assignment of production domains.

## Who can roll back deployments?

- **Hobby** plan: On the hobby plan you can roll back to the previous deployment
- **Pro** and **Enterprise** plan: Owners, Members, and Developers on these plans can roll back to any [eligible deployment](#eligible-deployments).

Rollback can also be initiated by:

- A [Project Administrator](/docs/rbac/access-roles#project-administrators) on a given project
- Anyone with the [**Full Production Deployment**](/docs/rbac/access-roles/extended-permissions#full-production-deployment) permission set on an [access group](/docs/rbac/access-groups)

## Eligible deployments

Deployments previously aliased to a production domain are eligible for Instant Rollback. Deployments that have never been aliased to production a domain, e.g., most [preview deployments](/docs/deployments/environments#preview-environment-pre-production), are not eligible.

### How long a deployment stays eligible for rollback

An eligible deployment remains available as an Instant Rollback target only while Vercel keeps it. [Deleting a deployment](/docs/deployments/managing-deployments#delete-a-deployment) prevents you from using Instant Rollback on it, whether you delete it manually or your [deployment retention policy](/docs/deployment-retention) deletes it automatically.

Your deployment retention policy counts a deployment's age from its creation date, not from the date a newer deployment replaced it in production.

Vercel doesn't always delete deployments older than the retention interval. The [exceptions to the retention policy](/docs/deployment-retention#exceptions-to-the-retention-policy) keep some deployments past the interval, depending on your plan and the deployment's state.

To keep more history available for rollback, choose a longer retention period for production deployments in your team or project settings. To change the period, see [Setting a deployment retention policy](/docs/deployment-retention#setting-a-deployment-retention-policy).

## Rollbacks and promotions run one at a time

A rollback or a [promotion](/docs/deployments/promoting-a-deployment) reassigns your production domains in a background job that usually finishes within seconds. Vercel allows only one such job per project at a time:

- A new rollback is rejected while a rollback or promotion is still in progress. The dashboard and CLI show an error, and the [rollback](/docs/rest-api/projects/point-production-traffic-to-a-previous-production-deployment-by-id) and [promote](/docs/rest-api/projects/point-production-traffic-to-a-given-deployment) REST API endpoints respond with `409 Conflict`
- A new promotion supersedes a promotion that is still in progress, except that promoting the same deployment twice is rejected until the first promotion finishes
- A job that has not finished within 3 minutes of being requested is treated as stale and no longer blocks new requests

To check for an in-progress job through the API, request the project with `rollbackInfo=true` and read `lastAliasRequest.jobStatus`: `pending` and `in-progress` mean a job is still running, while `succeeded`, `failed`, and `skipped` are final. Without the `rollbackInfo` parameter the field is always `null`.

## Comparing Instant Rollback and manual promote options

To compare the manual promotion options, see [Manually promoting to Production](/docs/deployments/promoting-a-deployment).

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
````

</details>

<details>
<summary>Tool call 15 · WebFetch: https://vercel.com/docs/deployments/managing-deployments · 22:46:47</summary>

**url:** `https://vercel.com/docs/deployments/managing-deployments`

**prompt:**

```text
Quote exactly what this page says about deleting a deployment (how, and what happens), and whether deleting a Git branch deletes its preview deployment. Include exact short quotes.
```

</details>

<details>
<summary>Output of tool call 15 · 22:46:47</summary>

````text
Fetched https://vercel.com/docs/deployments/managing-deployments (HTTP 200 OK, text/markdown, 7337 characters).
<fetched-web-content>
---
title: Managing Deployments
description: Learn how to manage your current and previously deployed projects to Vercel through the dashboard. You can redeploy at any time and even delete a deployment.
url: "https://vercel.com/docs/deployments/managing-deployments"
docs_index: /llms.txt
lastUpdated: 2026-09-15
navTitle: "Managing Deployments"
related:
  - /docs/rest-api
  - /docs/cli/deploying-from-cli
  - /docs/rest-api/deployments/get-deployment-events
  - /docs/deployment-retention
  - /docs/deployment-protection/methods-to-protect-deployments/vercel-authentication
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

You can manage all current and previous deployments regardless of environment, status, or branch from the [dashboard](/d?to=%2Fdashboard\&title=Open+Dashboard). To manage a deployment from the dashboard:

1. Ensure your team is selected from the team switcher
2. Select your project
3. Open [**Deployments**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fdeployments\&title=Go+to+Deployments) in the sidebar
4. You can then filter, redeploy, or manually promote your deployment to production

[Vercel CLI](/cli) and [Vercel REST API](/docs/rest-api) also provide alternative ways to manage your deployments. You can find a full list of the commands available in the [Vercel CLI Reference](/docs/cli/deploying-from-cli), along with the deployments section of the [Vercel REST API Reference](/docs/rest-api/deployments/get-deployment-events).

> Install the [Vercel plugin](/docs/agent-resources/vercel-plugin?from=docs-callout\&source_path=%2Fdocs%2Fdeployments%2Fmanaging-deployments) to manage deployments with your coding agent.
>
> ```bash
> npx plugins add vercel/vercel-plugin
> ```

## Filter deployment

You can filter your deployments based on branch, status, and deployment environment:

1. Select your project from the [dashboard](/d?to=%2Fdashboard\&title=Open+Dashboard)
2. Open [**Deployments**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fdeployments\&title=Go+to+Deployments) in the sidebar
3. Use the dropdowns to search by **Branch**, **Date Range**, **All Environments**, or **Status**

![The Deployments tab with the status filter dropdown open.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/deployments/filtering-deployments/filter-status-light.png)

The Deployments tab with the status filter dropdown open.

## Delete a deployment

#### Dashboard

If you no longer need a specific deployment of your app, you can delete it from your project with the following steps:

1. From your [dashboard](/d?to=%2Fdashboard\&title=Open+Dashboard), select the project where the specific deployment is located.
2. Click on the **Deployments** section in the sidebar.
3. From the list of deployments, click on the deployment that you want to delete
4. Click the ... button.
5. From the context menu, select **Delete**.

#### cURL

To create an Authorization Bearer token, see the [access token](/docs/rest-api#creating-an-access-token) section of the API documentation.

```bash title="cURL"
curl --request DELETE \
  --url https://api.vercel.com/v13/deployments/<deployment-id> \
  --header "Authorization: Bearer $VERCEL_TOKEN"
```

#### SDK

To create an Authorization Bearer token, see the [access token](/docs/rest-api#creating-an-access-token) section of the API documentation.

```ts title="deleteDeployment"
import { Vercel } from '@vercel/sdk';

const vercel = new Vercel({
  bearerToken: '<YOUR_BEARER_TOKEN_HERE>',
});

async function run() {
  const result = await vercel.deployments.deleteDeployment({
    id: 'deployment-id',
  });

  // Handle the result
  console.log(result);
}

run();
```

Deleting a deployment prevents you from using instant rollback on it and might break the links used in integrations, such as the ones in the pull requests of your Git provider.

You can also set a [deployment retention policy](#set-the-deployment-retention-policy) to automatically delete deployments after a certain period.

### Set the deployment retention policy

You can set the retention policy for your deployments to automatically delete them after a certain period. To learn more, see [Deployment Retention](/docs/deployment-retention).

## Deployment protection

Vercel provides a way to protect your deployments from being accessed by unauthorized users. You can use [Vercel Authentication](/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication) to restrict access to your deployments to only Vercel users with [suitable access rights](/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication#who-can-access-protected-deployments). You can also configure which [environments](/docs/deployment-protection#choose-which-urls-to-protect) are protected.

Vercel Authentication can protect preview and production deployments on all plans at no additional cost. [Password Protection](/docs/deployment-protection/methods-to-protect-deployments/password-protection) costs $20 per month per protected project on Pro and is included on Enterprise. [Trusted IPs](/docs/deployment-protection/methods-to-protect-deployments/trusted-ips) is available on Enterprise. See [Usage & Pricing for Deployment Protection](/docs/deployment-protection/usage-and-pricing) for the full plan comparison.

To learn more, see [Deployment Protection](/docs/deployment-protection).

## Redeploy a project

Vercel automatically redeploys your application when you make any commits. However, there can be situations such as bad cached data where you need to **Redeploy** your application to fix issues manually. To do so:

1. Ensure your team is selected from the team switcher
2. Select your project
3. Open [**Deployments**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fdeployments\&title=Go+to+Deployments) in the sidebar
4. Locate the deployment you wish to deploy. You may need to use the [filter](/docs/deployments/managing-deployments#filter-deployment) options
5. Click the ellipsis icon () and select **Redeploy**
6. In the **Redeploy to Production** window, decide if you want to use the existing [Build Cache](/docs/deployments/troubleshoot-a-build#understanding-build-cache), and then select **Redeploy**

![Option to confirm redeploy to production.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/deployments/redeploy-model-light.png)

Option to confirm redeploy to production.

### When to Redeploy

Other than your custom needs to redeploy, it's always recommended to redeploy your application to Vercel for the following use cases:

- Enabling the [Analytics](/docs/analytics/quickstart)
- Changing the [Environment Variables](/docs/environment-variables)
- [Outage Resiliency](/docs/regions#outage-resiliency)
- Making changes to **Build & Development Settings**
- **Redirect** or **Rewrites** from a subdomain to a subpath

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
````

</details>

<details>
<summary>Tool call 16 · WebFetch: https://vercel.com/docs/functions/limitations · 22:46:47</summary>

**url:** `https://vercel.com/docs/functions/limitations`

**prompt:**

```text
Quote exactly the Hobby plan default and maximum function duration (max duration section, default duration), and any statement about bundle size or file inclusion limits. Include exact short quotes and the table values for Hobby.
```

</details>

<details>
<summary>Output of tool call 16 · 22:46:48</summary>

````text
Fetched https://vercel.com/docs/functions/limitations (HTTP 200 OK, text/markdown, 20739 characters).
<fetched-web-content>
---
title: Vercel Functions Limits
description: Check Vercel Functions limits by plan and runtime, including maximum duration, memory, bundle size, and request and response body sizes.
url: "https://vercel.com/docs/functions/limitations"
docs_index: /llms.txt
lastUpdated: 2026-12-11
navTitle: "Limits"
related:
  - /docs/fluid-compute
  - /docs/functions/runtimes/python
  - /docs/functions/usage-and-pricing
  - /docs/functions/runtimes
  - /docs/functions/configuring-functions/region
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

Vercel Functions limits depend on your plan and runtime. These limits apply to functions with [Fluid compute](/docs/fluid-compute):

| Feature                                                               | Limits                                                                                                                                                                                                                                                   |
| --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Maximum memory](/docs/functions/limitations#memory-size-limits)      | Hobby: 2 GB, Pro and Enterprise: 4 GB                                                                                                                                                                                                                    |
| [Maximum duration](/docs/functions/limitations#max-duration)          | Hobby: 300s default and maximum. Pro and Enterprise: 300s default, 800s maximum, and 1800s extended maximum Beta. See [max duration](/docs/functions/limitations#max-duration) for requirements and configuration.                                       |
| [Size](/docs/functions/limitations#bundle-size-limits) (uncompressed) | 250 MB, or 500 MB for [Python](/docs/functions/runtimes/python). [Large functions](/docs/functions/limitations#large-functions-beta) support up to 5 GB Beta.                                                                                            |
| Concurrency                                                           | Scales automatically based on demand                                                                                                                                                                                                                     |
| [Cost](/docs/functions/usage-and-pricing)                             | Usage includes Active CPU, Provisioned Memory, and Invocations                                                                                                                                                                                           |
| [Regions](/docs/functions/runtimes#location)                          | Runs in a single region by default (`iad1`), which you can [change](/docs/functions/configuring-functions/region#setting-your-default-region).  Pro and Enterprise teams can set [multiple regions](/docs/functions/configuring-functions/region#limits) |
| [API Coverage](/docs/functions/limitations#api-support)               | Full Node.js coverage                                                                                                                                                                                                                                    |
| [File descriptors](/docs/functions/limitations#file-descriptors)      | 1,024 shared across concurrent executions (including runtime usage)                                                                                                                                                                                      |

## Functions name

The following limits apply to the function's name when using [Node.js runtime](/docs/functions/runtimes/node-js):

- Maximum length of 128 characters. This includes the extension of the file (e.g. `apps/admin/api/my-function.js` is 29 characters)
- No spaces are allowed. Replace them with a `-` or `_` (e.g. `api/my function.js` isn't allowed)

## Bundle size limits

Vercel places restrictions on the maximum size of the deployment bundle for functions to ensure that they execute in a timely manner.

For Vercel Functions, the maximum uncompressed size is **250 MB** including layers which are automatically used depending on [runtimes](/docs/functions/runtimes). These limits are [enforced by AWS](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html). For [Python functions](/docs/functions/runtimes/python), the maximum uncompressed size is **500 MB**.

You can use [`includeFiles` and `excludeFiles`](/docs/project-configuration/vercel-json#functions) to specify items which may affect the function size. These configurations are not supported in Next.js, instead use [`outputFileTracingIncludes`](https://nextjs.org/docs/app/api-reference/config/next-config-js/output).

### Troubleshooting the 250 MB limit

When a function exceeds the limit, the build fails with this error:

**Source language:** `txt`

```text
The Vercel Function "api/hello" is 300mb uncompressed which exceeds the maximum uncompressed size limit of 250mb.
```

If your project is eligible for [large functions](#large-functions-beta), the function can deploy without other changes once large functions are enabled. To find out what's making a function large, add the `VERCEL_ANALYZE_BUILD_OUTPUT` [environment variable](/docs/environment-variables) with the value `1` and redeploy. The build logs then list each function's uncompressed size and its largest files:

**Source language:** `txt`

```text
Function : /api
Size     : 1991.54 MB
  Large dependencies:
    • _vendor/tensorflow/libtensorflow_cc.so.2: 972.15 MB
    • _vendor/tensorflow/include: 307.87 MB
```

Common causes of large functions include:

- **Heavy dependencies:** Packages that ship binaries, such as [Puppeteer with its bundled Chromium](#running-puppeteer-and-headless-chromium), or machine learning libraries. Duplicate copies of the same package also add size. Run `npm ls <package>` to see why a package is installed, and `npm dedupe` to remove duplicates.
- **Static assets traced into the function:** Images, videos, or large JSON files that server code imports or reads are packaged with the function. Serve them from the `public` directory or external storage instead.
- **Dynamic imports with variable paths:** An import or `require` with a path built at runtime can make the bundler include every file in a directory. Use static import paths where you can.

To exclude files a function doesn't need, use `excludeFiles` in `vercel.json`. This example keeps the `public` and `test` directories out of every function under `api`:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "functions": {
    "api/**": {
      "excludeFiles": "{public,test}/**"
    }
  }
}
```

In Next.js, use [`outputFileTracingExcludes`](https://nextjs.org/docs/app/api-reference/config/next-config-js/output) in `next.config.js` instead.

### Running Puppeteer and headless Chromium

The `puppeteer` package downloads a Chrome build of about 280 MB for Linux when you install it, which is larger than the standard bundle size limit. To take screenshots, generate PDFs, or automate a browser in a function, install [`puppeteer-core`](https://pptr.dev/guides/installation), which doesn't download a browser, and pair it with [`@sparticuz/chromium`](https://github.com/Sparticuz/chromium), a Chromium build for serverless environments.

`@sparticuz/chromium` ships a compressed Chromium binary inside the package, so the binary counts toward the function's bundle size. If the function exceeds the 250 MB limit, enable [large functions](#large-functions-beta).

```ts title="app/api/title/route.ts"
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';

export async function GET() {
  const browser = await puppeteer.launch({
    args: await puppeteer.defaultArgs({
      args: chromium.args,
      headless: 'shell',
    }),
    executablePath: await chromium.executablePath(),
    headless: 'shell',
  });

  try {
    const page = await browser.newPage();
    await page.goto('https://example.com', { waitUntil: 'networkidle2' });
    return Response.json({ title: await page.title() });
  } finally {
    await browser.close();
  }
}
```

Next.js keeps `puppeteer-core` and `@sparticuz/chromium` out of the server bundle by default. If your Next.js version bundles them, add both packages to [`serverExternalPackages`](https://nextjs.org/docs/app/api-reference/config/next-config-js/serverExternalPackages) in `next.config.js`.

If you can't use large functions, install `@sparticuz/chromium-min` instead. It leaves the binary out of the package, and you pass `chromium.executablePath()` the URL of a Chromium archive that you host. The function downloads the archive when it starts, which makes the first request to a new function instance slower. The [Puppeteer on Vercel template](/templates/next.js/puppeteer-on-vercel) shows this setup.

Chromium uses more memory than most functions need. The `@sparticuz/chromium` documentation recommends 1,600 MB or more. If the function runs out of memory or times out, raise its [memory](/docs/functions/configuring-functions/memory) or [maximum duration](/docs/functions/configuring-functions/duration).

## Large functions

Large functions let you deploy uncompressed bundles up to **5 GB**. Use them for workloads that ship large dependencies, model files, or binaries. Large functions are supported on Node.js, Bun, and Python runtimes.

Large functions require [fluid compute](/docs/fluid-compute) with [Active CPU](/docs/functions/usage-and-pricing#active-cpu) enabled. Fluid compute is enabled by default for new projects.

### Enable large functions

New projects are eligible for large functions by default. For existing projects, opt in by setting the `VERCEL_SUPPORT_LARGE_FUNCTIONS` [environment variable](/docs/environment-variables).

The environment variable always takes precedence over the project default. Set it to `1` to enable support for large functions, or `0` to disable, for both new and existing projects.

You can set `VERCEL_SUPPORT_LARGE_FUNCTIONS` as a project [environment variable](/docs/environment-variables) in your project settings or with the [Vercel CLI](/docs/cli/env).

In eligible projects, Vercel only uses the large functions beta for Functions that exceed the standard bundle size limit. Functions that fit within the standard limit continue to use the standard path.

### Supported runtimes

Large functions are supported on the following runtimes:

- [`nodejs`](/docs/functions/runtimes/node-js)
- [`bun`](/docs/functions/runtimes/bun)
- [`python`](/docs/functions/runtimes/python)

> **Note:**
>
> Large functions are supported for projects using
> [Secure Compute](/docs/networking/secure-compute) or
> [Static IPs](/docs/networking/static-ips). They are not yet supported with
> [BYOC](/docs/networking/bring-your-own-cloud).

## Max duration

This refers to the longest time a function invocation can run before Vercel terminates it. For request handlers, this includes time spent processing the request and sending the response, including streamed responses.

While Vercel Functions have a default duration, this duration can be extended using the [maxDuration config](/docs/functions/configuring-functions/duration). If a Vercel Function doesn't complete within the duration, a 504 error code ([`FUNCTION_INVOCATION_TIMEOUT`](/docs/errors/function_invocation_timeout)) is returned.

With [fluid compute](/docs/fluid-compute) enabled, Vercel Functions have the following defaults and maximum limits:

### Node.js, Bun, and Python runtimes

|            | Default          | Maximum          | Extended maximum        |
| ---------- | ---------------- | ---------------- | ----------------------- |
| Hobby      | 300s (5 minutes) | 300s (5 minutes) | -                       |
| Pro        | 300s (5 minutes) | 800s             | 1800s (30 minutes) Beta |
| Enterprise | 300s (5 minutes) | 800s             | 1800s (30 minutes) Beta |

> **Note:**
>
> The 800 second maximum is generally available for Pro and Enterprise teams.
> The 1800 second extended maximum is in beta. Values above 800 seconds require
> function-level configuration and are only supported for specific Node.js,
> Bun, and Python runtime versions. Durations above 800 seconds are supported
> with [Secure Compute](/docs/networking/secure-compute) and
> [Static IPs](/docs/networking/static-ips), but not with
> [BYOC](/docs/networking/bring-your-own-cloud). See [configuring maximum
> duration](/docs/functions/configuring-functions/duration#extended-max-duration-beta)
> for the supported runtimes and examples.

> **Note:**
>
> For workloads that require unlimited execution time, use [Vercel
> Workflows](/docs/workflows), which allow your code to pause, resume, and
> maintain state for minutes to months without duration limits.

### Edge runtime

Vercel Functions using the [Edge runtime](/docs/functions/runtimes/edge) must begin sending a response within 25 seconds to maintain streaming capabilities beyond this period, and can continue [streaming](/docs/functions/streaming-functions) data for up to 300 seconds.

## Memory size limits

Vercel Functions have the following defaults and maximum limits:

|                  | Default       | Maximum       |
| ---------------- | ------------- | ------------- |
| Hobby            | 2 GB / 1 vCPU | 2 GB / 1 vCPU |
| Pro / Enterprise | 2 GB / 1 vCPU | 4 GB / 2 vCPU |

Users on Pro and Enterprise plans can [configure the default memory size](/docs/functions/configuring-functions/memory#setting-your-default-function-memory-/-cpu-size) for all functions in the dashboard.

The maximum size for a Function includes your JavaScript code, imported libraries and files (such as fonts), and all files bundled in the function.

If you reach the limit, make sure the code you are importing in your function is used
and is not too heavy. You can use a package size checker tool like [bundle](https://bundle.js.org/) to
check the size of a package and search for a smaller alternative.

## Request body size

Vercel Functions accept request bodies up to **4.5 MB** by default. Request bodies up to **20 MiB** are available in **Public Beta** for the Node.js, Python, and Bun runtimes.

To enable the 20 MiB limit:

1. Enable [fluid compute](/docs/fluid-compute#enabling-fluid-compute) for your project.
2. Set your project's [function memory](/docs/functions/configuring-functions/memory#setting-your-default-function-memory-/-cpu-size) to **Performance (4 GB)**, available on Pro and Enterprise plans.
3. Set `VERCEL_SUPPORT_LARGE_REQUEST_BODY=1` in your project's [environment variables](/docs/environment-variables) for the environments you want to enable, then redeploy.

The opt-in applies to the whole project in each selected environment, so you can test it in Preview before enabling it in Production.

When enabled, Routing Middleware receives headers and metadata but cannot access request bodies. Functions and Routing Middleware using the [Edge runtime](/docs/functions/runtimes/edge) keep the **4.5 MB** limit. Switch to the Node.js runtime to use larger bodies.

For larger requests, start reading the body as soon as it arrives. Where possible, process the data in smaller chunks to keep uploads moving and reduce memory use.

Requests exceeding the applicable limit return [413: `FUNCTION_PAYLOAD_TOO_LARGE`](/docs/errors/function_payload_too_large).

### Upload large files directly to Vercel Blob

To accept files larger than the request body limit, upload them from the browser directly to [Vercel Blob](/docs/vercel-blob) instead of sending them through your function. Your function only authorizes the upload and generates a client token, so the file never counts against the function's request body. See [Client Uploads with Vercel Blob](/docs/vercel-blob/client-upload) for the upload page and route handler.

## Response body size

Function responses are limited to **4.5 MB**, except for [streamed responses](/docs/functions/streaming-functions). Responses over the limit return [500: `FUNCTION_RESPONSE_PAYLOAD_TOO_LARGE`](/docs/errors/function_response_payload_too_large).

To check a route's response size, build and start your app locally with production data, then run this command, which prints the size in bytes:

```bash
curl -so /dev/null -w '%{size_download}\n' localhost:3000/your/route
```

If a response is over the limit:

- Return less data per request, such as a filtered or paginated result instead of the full dataset.
- [Stream the response](/docs/functions/streaming-functions), which isn't subject to the limit.
- Serve large files such as video from [Vercel Blob](/docs/vercel-blob) and return a URL to the file, or a [signed URL](/docs/vercel-blob/vercel-signed-urls) if the file is private, rather than proxying the file through the function.

## File descriptors

File descriptors are unique identifiers that the operating system uses to track and manage open resources like files, network connections, and I/O streams. Think of them as handles or references that your application uses to interact with these resources. Each time your code opens a file, establishes a network connection, or creates a socket, the system assigns a file descriptor to track that resource.

Vercel Functions have a limit of **1,024 file descriptors** shared across all concurrent executions. This limit includes file descriptors used by the runtime itself, so the actual number available to your application code will be strictly less than 1,024.

File descriptors are used for:

- Open files
- Network connections (TCP sockets, HTTP requests)
- Database connections
- File system operations

If your function exceeds this limit, you might encounter errors related to "too many open files" or similar resource exhaustion issues.

To manage file descriptors effectively, consider the following:

- Close files, database connections, and HTTP connections when they're no longer needed
- Use connection pooling for database connections
- Implement proper resource cleanup in your function code

## API support

|                        | Support                                                  |
| ---------------------- | -------------------------------------------------------- |
| Geolocation data       | [Yes](/docs/headers/request-headers#x-vercel-ip-country) |
| Access request headers | Yes                                                      |
| Cache responses        | [Yes](/docs/caching/cdn-cache#using-vercel-functions)    |

## Cost and usage

Hobby includes [monthly allowances](/docs/functions/usage-and-pricing) for Active CPU, Provisioned Memory, and Invocations. On Pro, Vercel bills these resources on demand. Your monthly usage credit can offset the charges.

Active CPU time is based on the amount of CPU time your code actively consumes, measured in milliseconds. Waiting for I/O (e.g. calling AI models, database queries) does not count towards active CPU time. Provisioned memory time is based on the memory allocated to your function instances multiplied by the time they are running.

Set a [maximum duration](/docs/functions/configuring-functions/duration) to limit how long each invocation can run.

## Environment variables

If you have [fluid compute](/docs/fluid-compute) enabled, the following environment variables are not accessible and you cannot log them:

- `AWS_EXECUTION_ENV`
- `AWS_LAMBDA_EXEC_WRAPPER`
- `AWS_LAMBDA_FUNCTION_MEMORY_SIZE`
- `AWS_LAMBDA_FUNCTION_NAME`
- `AWS_LAMBDA_FUNCTION_VERSION`
- `AWS_LAMBDA_INITIALIZATION_TYPE`
- `AWS_LAMBDA_LOG_GROUP_NAME`
- `AWS_LAMBDA_LOG_STREAM_NAME`
- `AWS_LAMBDA_RUNTIME_API`
- `AWS_XRAY_CONTEXT_MISSING`
- `AWS_XRAY_DAEMON_ADDRESS`
- `LAMBDA_RUNTIME_DIR`
- `LAMBDA_TASK_ROOT`
- `_AWS_XRAY_DAEMON_ADDRESS`
- `_AWS_XRAY_DAEMON_PORT`
- `_HANDLER`
- `_LAMBDA_TELEMETRY_LOG_FD`

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
````

</details>

<details>
<summary>Tool call 17 · WebFetch: https://vercel.com/docs/functions/runtimes/node-js/advanced-node-configuration · 22:46:48</summary>

**url:** `https://vercel.com/docs/functions/runtimes/node-js/advanced-node-configuration`

**prompt:**

```text
Quote exactly what this page says about file inclusion for Node.js functions: whether files imported from outside the api directory (e.g. ../public/js/x.js) are traced and included automatically, and anything about includeFiles or static file tracing. Include exact short quotes.
```

</details>

<details>
<summary>Output of tool call 17 · 22:46:48</summary>

````text
Fetched https://vercel.com/docs/functions/runtimes/node-js/advanced-node-configuration (HTTP 200 OK, text/markdown, 5029 characters).
<fetched-web-content>
---
title: Configure Node.js Builds and Runtime Options for Vercel Functions
description: Configure a custom build step, install private npm packages, disable Node.js helpers, or change how fetch uses HTTP/2 in Vercel Functions.
url: "https://vercel.com/docs/functions/runtimes/node-js/advanced-node-configuration"
docs_index: /llms.txt
lastUpdated: 2026-10-29
navTitle: "Advanced Node.js Configuration"
related:
  - /docs/functions/runtimes/node-js
  - /docs/environment-variables/managing-environment-variables
  - /docs/deployments/managing-deployments
  - /docs/cli/env
  - /docs/builds/build-features
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

Use project environment variables to change how Vercel builds and runs [Node.js functions](/docs/functions/runtimes/node-js). To generate files for your function during the build, add a [`vercel-build` script](#custom-build-step-for-node.js).

## Disabling helpers for Node.js

To disable the [request and response helpers](/docs/functions/runtimes/node-js#node.js-helpers) for Node.js handlers:

1. In the [dashboard](/dashboard), select your project and open [**Environment Variables**](/docs/environment-variables/managing-environment-variables#declare-an-environment-variable).
2. Set `NODEJS_HELPERS` to `0` for each environment where you want to disable helpers. Replace calls to helpers such as `response.send()` with native Node.js methods before deploying.
3. [Redeploy your project](/docs/deployments/managing-deployments#redeploy-a-project) and test the affected routes. Existing deployments keep their previous settings.

To use the development variables locally, run [`vercel env pull`](/docs/cli/env#exporting-development-environment-variables) from the project root:

```bash
vercel env pull
```

## Private npm modules for Node.js

To [install private npm packages](/docs/builds/build-features#private-npm-packages) during a build, add `NPM_TOKEN` to your project's **Environment Variables** with an npm access token that can read the packages. For other registries, use [`NPM_RC`](/docs/builds/build-features#use-other-package-registries) with your `.npmrc` configuration. If you set both variables, `NPM_RC` takes precedence.

Redeploy in each affected environment and check that dependency installation succeeds in the build logs.

## Custom build step for Node.js

To include a generated file in your function, use a CommonJS project with `package.json` and `build.js` at the project root:

1. Add a `vercel-build` script to `package.json`. Vercel uses the `package.json` closest to the function for installation and builds.

```json title="package.json"
{
  "scripts": {
    "vercel-build": "node ./build.js"
  }
}
```

2. Create `build.js` to write `built-time.js` in the project root:

```javascript title="build.js"
const fs = require('fs');
fs.writeFile('built-time.js', `module.exports = '${new Date()}'`, (err) => {
  if (err) throw err;
  console.log('Build time file created successfully!');
});
```

3. Create `api/index.js` to read the generated file:

```javascript title="api/index.js"
const BuiltTime = require('../built-time');
module.exports = (request, response) => {
  response.setHeader('content-type', 'text/plain');
  response.end(`
    This Vercel Function was built at ${new Date(BuiltTime)}.
    The current time is ${new Date()}
  `);
};
```

Deploy the project and open `/api` to check that the response includes both the build time and the current time.

## HTTP/2 for `fetch` on Node.js 26

On Node.js 26, the built-in `fetch` negotiates HTTP/2 with servers that support it. For HTTP/2 responses, `response.statusText` is empty. Use `response.status` to check the HTTP status code.

To keep HTTP/1.1 for the built-in `fetch` in Vercel Functions, set the [environment variable](/docs/environment-variables/managing-environment-variables) `VERCEL_FETCH_DISABLE_H2` to `1` for the relevant environments and redeploy. This setting applies to Vercel Functions on Node.js 26. It doesn't change `fetch` during builds. If you set a custom dispatcher with `setGlobalDispatcher` or pass a `dispatcher` to `fetch`, that dispatcher takes precedence.

## Experimental Node.js `require()` of ES module

By default, Vercel disables experimental support for [requiring ES Modules](https://nodejs.org/docs/latest-v24.x/api/modules.html#loading-ecmascript-modules-using-require). You can enable it by setting the following [environment variable](/docs/environment-variables/managing-environment-variables) in your project settings:

- `NODE_OPTIONS=--experimental-require-module`

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
````

</details>

<details>
<summary>Tool call 18 · WebFetch: https://vercel.com/docs/regions · 22:47:00</summary>

**url:** `https://vercel.com/docs/regions`

**prompt:**

```text
Find bom1 in the region list. Quote the exact entry for bom1 (city/country name), and quote any text about preview deployments or which regions are available on Hobby. Include exact short quotes.
```

</details>

<details>
<summary>Output of tool call 18 · 22:47:00</summary>

```text
Fetched https://vercel.com/docs/regions (HTTP 200 OK, text/markdown, 15996 characters).
<fetched-web-content>
---
title: Global network and regions
description: "View the list of regions supported by Vercel's CDN and learn about our global infrastructure."
url: "https://vercel.com/docs/regions"
docs_index: /llms.txt
lastUpdated: 2026-12-09
navTitle: "Global Network & Regions"
related:
  - /docs/pricing/regional-pricing
  - /docs/domains/working-with-domains/add-a-domain
  - /docs/frameworks/full-stack/nextjs
  - /docs/security/reverse-proxy
  - /docs/cli/dev
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

**Vercel's CDN** is a globally distributed platform that stores content and runs compute close to your users and data, reducing latency and improving performance. This page details the [supported regions](#region-list) and explains our global infrastructure.

![Our global CDN has 126 Points of Presence in 94 cities across 51 countries.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/front/docs/edge-network/cdn-pops-light.png)

Our global CDN has 126 Points of Presence in 94 cities across 51 countries.

## Global infrastructure

Vercel's CDN is built on a sophisticated global infrastructure designed to optimize performance and reliability:

- **Points of Presence (PoPs)**: We operate over 126 PoPs distributed across the globe. These PoPs serve as the first point of contact for incoming requests, ensuring low-latency access for users worldwide.
- **Vercel Regions**: Behind these PoPs, we maintain 19 compute-capable regions where your code can run close to your data.
- **Private Network**: Traffic flows from PoPs to the nearest region through private, low-latency connections, ensuring fast and efficient data transfer.

This architecture balances the benefits of widespread geographical distribution with the efficiency of concentrated caching and compute resources.

### Caching strategy

Our approach to caching is designed to maximize efficiency and performance:

- By maintaining fewer, dense regions, we increase cache hit probability. This means that popular content is more likely to be available in each region's cache.
- The extensive PoP network ensures that users can quickly access regional caches, minimizing latency.
- This concentrated caching strategy results in higher cache hit ratios, reducing the need for requests to go back to the origin server and significantly improving response times.

## Region list

| Region Code | Region Name    | Reference Location      |
| ----------- | -------------- | ----------------------- |
| arn1        | eu-north-1     | Stockholm, Sweden       |
| bom1        | ap-south-1     | Mumbai, India           |
| cdg1        | eu-west-3      | Paris, France           |
| cle1        | us-east-2      | Cleveland, USA          |
| cpt1        | af-south-1     | Cape Town, South Africa |
| dub1        | eu-west-1      | Dublin, Ireland         |
| fra1        | eu-central-1   | Frankfurt, Germany      |
| gru1        | sa-east-1      | São Paulo, Brazil       |
| hkg1        | ap-east-1      | Hong Kong               |
| hnd1        | ap-northeast-1 | Tokyo, Japan            |
| iad1        | us-east-1      | Washington, D.C., USA   |
| icn1        | ap-northeast-2 | Seoul, South Korea      |
| kix1        | ap-northeast-3 | Osaka, Japan            |
| lhr1        | eu-west-2      | London, United Kingdom  |
| pdx1        | us-west-2      | Portland, USA           |
| sfo1        | us-west-1      | San Francisco, USA      |
| sin1        | ap-southeast-1 | Singapore               |
| syd1        | ap-southeast-2 | Sydney, Australia       |
| yul1        | ca-central-1   | Montréal, Canada        |

For information on different resource pricing based on region, see the [regional pricing](/docs/pricing/regional-pricing) page.

### Points of Presence (PoPs)

In addition to our 19 compute-capable regions, Vercel's CDN includes 126 PoPs distributed across the globe. These PoPs serve several crucial functions:

1. TCP termination and routing: PoPs terminate TCP and route requests over a private network to the nearest Vercel region with single-digit millisecond latency.
2. DDoS protection: They provide a first line of defense against distributed denial-of-service attacks.
3. TLS termination: The Vercel region the request is routed to handles TLS encryption and decryption.

The extensive PoP network ensures that users worldwide can access your content with minimal latency, even if compute resources are concentrated in fewer regions.

## Access from mainland China

Vercel has no regions or Points of Presence in mainland China. Sites hosted on Vercel can load slowly or fail to load for visitors there, and Vercel can't guarantee availability or performance in mainland China.

Three factors limit access:

| Cause                               | What it means for your site                                                                                                                                                                                                                                                                                                                                                 |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| No infrastructure in mainland China | Requests from mainland China travel to Vercel infrastructure outside it, which adds latency                                                                                                                                                                                                                                                                                 |
| Network controls                    | China's network controls, often called the Great Firewall, can block or throttle traffic to domains hosted outside the country, including `.vercel.app` domains. Traffic that isn't blocked still passes through international gateways, which slows connections. Blocking applies per domain, can differ between internet service providers, and can change without notice |
| Licensing                           | Hosting a site in mainland China requires an Internet Content Provider (ICP) license. Vercel doesn't offer hosting in mainland China or support for ICP licensing                                                                                                                                                                                                           |

### Improve access for visitors in mainland China

A site hosted outside mainland China can't be made reliably reachable there, but these approaches reduce slow and blocked requests.

| Approach                                          | Infrastructure changes      | ICP license required                         | Trade-offs                                                                                               |
| ------------------------------------------------- | --------------------------- | -------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Use a custom domain                               | None                        | No                                           | Least effort, but the domain can still be blocked                                                        |
| Self-host third-party resources                   | Minimal                     | No                                           | Removes dependencies on services that are blocked in mainland China                                      |
| Deploy a static mirror outside mainland China     | A second deployment target  | No                                           | Routing can improve, but you maintain two builds                                                         |
| Deploy a separate version in mainland China       | Hosting in mainland China   | Yes                                          | Most reliable access, with the most compliance and maintenance work                                      |
| Use a managed delivery service for mainland China | A managed delivery provider | Depends on where the provider serves content | Can improve routing to your existing deployment. Reverse proxy support depends on your provider and plan |

- **Use a custom domain**: [Add a custom domain](/docs/domains/working-with-domains/add-a-domain) to your project and share that domain instead of the `.vercel.app` domain. A custom domain is less likely to be blocked than a `.vercel.app` domain.
- **Self-host third-party resources**: Fonts, analytics scripts, and other resources loaded from services that are blocked in mainland China can stall a page that is otherwise reachable. Serve those files from your own domain. In Next.js, [`next/font`](/docs/frameworks/full-stack/nextjs#font-optimization) downloads font files at build time and serves them with your deployment.
- **Deploy a static mirror outside mainland China**: Deploy a static copy of your site to infrastructure with more reliable routing into mainland China.
- **Deploy a separate version in mainland China**: Run a separate version of the site on hosting infrastructure in mainland China. This gives visitors there the most reliable access, but requires an ICP license and a second site to maintain.
- **Use a managed delivery service for mainland China**: When evaluating a service to improve routing to your existing Vercel deployment, ask the provider where it serves content and which ICP requirements apply. Vercel [doesn't recommend placing a reverse proxy](/docs/security/reverse-proxy) in front of your project because it can reduce visibility into incoming traffic. If the service forwards live requests to Vercel, follow the [Verified Proxy prerequisites](/docs/security/reverse-proxy#prerequisites) so Vercel can identify the original client IP. Vercel enables Verified Proxy automatically for [supported providers](/docs/security/reverse-proxy#supported-providers-verified-proxy-lite) on all plans and requires Enterprise onboarding for other providers.

Start with a custom domain and self-hosted resources, because neither needs new infrastructure. If you need to improve access further, compare a static mirror, a separate mainland deployment, and a managed delivery service based on routing, maintenance, and ICP requirements.

## Local development regions

When you use [the `vercel dev` CLI command to mimic your deployment environment locally](/docs/cli/dev), the region is assigned `dev1` to mimic the Vercel platform infrastructure.

| Region Code | Reference Location |
| ----------- | ------------------ |
| dev1        | localhost          |

## Compute defaults

- Vercel Functions default to running in the `iad1` (Washington, D.C., USA) region. Learn more about [changing function regions](/docs/functions/configuring-functions/region)

Functions should be executed in the same region as your database, or as close to it as possible, [for the lowest latency](/docs/functions/configuring-functions/region).

## Outage resiliency

Vercel's CDN is designed with high availability and fault tolerance in mind:

- In the event of regional downtime, application traffic is automatically rerouted to the next closest region. This ensures that your application remains available to users even during localized outages.
- Traffic will be rerouted to the next closest region in the following order:

| Region | Failover order                                                                                                                            |
| ------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| arn1   | arn1 → fra1 → bru1 → lhr1 → cdg1 → dub1 → yul1 → iad1 → cle1 → bom1 → pdx1 → cpt1 → sfo1 → sin1 → hkg1 → gru1 → hnd1 → icn1 → kix1 → syd1 |
| bom1   | bom1 → sin1 → hkg1 → cdg1 → lhr1 → bru1 → fra1 → dub1 → hnd1 → icn1 → kix1 → arn1 → syd1 → cpt1 → yul1 → iad1 → cle1 → pdx1 → sfo1 → gru1 |
| bru1   | fra1 → bru1 → cdg1 → lhr1 → dub1 → arn1 → iad1 → yul1 → cle1 → bom1 → pdx1 → cpt1 → sfo1 → sin1 → hkg1 → gru1 → hnd1 → icn1 → kix1 → syd1 |
| cdg1   | cdg1 → lhr1 → fra1 → bru1 → dub1 → arn1 → iad1 → yul1 → cle1 → bom1 → pdx1 → cpt1 → sfo1 → sin1 → hkg1 → gru1 → hnd1 → kix1 → icn1 → syd1 |
| cle1   | cle1 → iad1 → yul1 → pdx1 → sfo1 → dub1 → lhr1 → cdg1 → bru1 → fra1 → arn1 → gru1 → hnd1 → kix1 → icn1 → syd1 → hkg1 → sin1 → bom1 → cpt1 |
| cpt1   | cpt1 → cdg1 → lhr1 → fra1 → bru1 → dub1 → bom1 → arn1 → sin1 → yul1 → iad1 → cle1 → hkg1 → pdx1 → sfo1 → icn1 → hnd1 → kix1 → syd1 → gru1 |
| dub1   | dub1 → lhr1 → cdg1 → fra1 → bru1 → arn1 → iad1 → yul1 → cle1 → pdx1 → bom1 → sfo1 → cpt1 → sin1 → gru1 → hnd1 → kix1 → icn1 → syd1 → hkg1 |
| fra1   | fra1 → bru1 → cdg1 → lhr1 → dub1 → arn1 → iad1 → yul1 → cle1 → bom1 → pdx1 → cpt1 → sfo1 → sin1 → hkg1 → gru1 → hnd1 → icn1 → kix1 → syd1 |
| gru1   | gru1 → iad1 → cle1 → yul1 → pdx1 → sfo1 → dub1 → lhr1 → cdg1 → bru1 → fra1 → arn1 → hnd1 → kix1 → icn1 → bom1 → syd1 → hkg1 → sin1 → cpt1 |
| hkg1   | hkg1 → sin1 → icn1 → hnd1 → kix1 → bom1 → syd1 → pdx1 → sfo1 → fra1 → bru1 → cle1 → cdg1 → lhr1 → yul1 → iad1 → arn1 → cpt1 → dub1 → gru1 |
| hnd1   | hnd1 → kix1 → icn1 → hkg1 → sin1 → pdx1 → sfo1 → syd1 → bom1 → cle1 → iad1 → yul1 → dub1 → lhr1 → cdg1 → fra1 → bru1 → arn1 → gru1 → cpt1 |
| iad1   | iad1 → cle1 → yul1 → sfo1 → pdx1 → dub1 → lhr1 → cdg1 → fra1 → bru1 → arn1 → gru1 → hnd1 → kix1 → icn1 → bom1 → syd1 → hkg1 → sin1 → cpt1 |
| icn1   | icn1 → kix1 → hnd1 → hkg1 → sin1 → pdx1 → bom1 → sfo1 → syd1 → cle1 → yul1 → iad1 → fra1 → bru1 → dub1 → arn1 → lhr1 → cdg1 → cpt1 → gru1 |
| kix1   | kix1 → hnd1 → icn1 → hkg1 → sin1 → pdx1 → sfo1 → syd1 → bom1 → cle1 → yul1 → iad1 → dub1 → lhr1 → fra1 → bru1 → cdg1 → arn1 → gru1 → cpt1 |
| lhr1   | lhr1 → cdg1 → dub1 → fra1 → bru1 → arn1 → iad1 → yul1 → cle1 → bom1 → pdx1 → sfo1 → cpt1 → sin1 → gru1 → hkg1 → hnd1 → kix1 → icn1 → syd1 |
| pdx1   | pdx1 → sfo1 → cle1 → iad1 → yul1 → kix1 → hnd1 → dub1 → icn1 → lhr1 → cdg1 → syd1 → fra1 → bru1 → hkg1 → arn1 → sin1 → gru1 → bom1 → cpt1 |
| sfo1   | sfo1 → pdx1 → cle1 → iad1 → yul1 → hnd1 → kix1 → dub1 → icn1 → syd1 → cdg1 → lhr1 → fra1 → bru1 → hkg1 → sin1 → arn1 → gru1 → bom1 → cpt1 |
| sin1   | sin1 → hkg1 → bom1 → hnd1 → icn1 → kix1 → syd1 → fra1 → bru1 → pdx1 → cdg1 → lhr1 → dub1 → sfo1 → arn1 → cle1 → iad1 → yul1 → cpt1 → gru1 |
| syd1   | syd1 → sin1 → hnd1 → kix1 → hkg1 → sfo1 → pdx1 → icn1 → bom1 → cle1 → yul1 → iad1 → fra1 → bru1 → dub1 → lhr1 → arn1 → cdg1 → cpt1 → gru1 |
| yul1   | yul1 → iad1 → cle1 → pdx1 → dub1 → lhr1 → sfo1 → cdg1 → fra1 → bru1 → arn1 → gru1 → kix1 → hnd1 → icn1 → bom1 → syd1 → hkg1 → sin1 → cpt1 |

- For Enterprise customers, Vercel functions can automatically failover to a different region if the region they are running in becomes unavailable. Learn more about [Vercel Function failover](/docs/functions/configuring-functions/region#automatic-failover).

This multi-layered approach to resiliency, combining our extensive PoP network with intelligent routing and regional failover capabilities, ensures high availability and consistent performance for your applications.

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
```

</details>

<details>
<summary>Tool call 19 · WebFetch: https://vercel.com/docs/deployments/logs · 22:47:00</summary>

**url:** `https://vercel.com/docs/deployments/logs`

**prompt:**

```text
Quote exactly what this page says about how long runtime logs and build logs are retained, especially for the Hobby plan, and any link to a runtime logs page. Include exact short quotes.
```

</details>

<details>
<summary>Output of tool call 19 · 22:47:01</summary>

```text
Fetched https://vercel.com/docs/deployments/logs (HTTP 200 OK, text/markdown, 4589 characters).
<fetched-web-content>
---
title: Accessing Build Logs
description: "Learn how to use Vercel's build logs to monitor the progress of building or running your deployment, and check for possible errors or build failures."
url: "https://vercel.com/docs/deployments/logs"
docs_index: /llms.txt
lastUpdated: 2026-10-14
navTitle: "Accessing Build Logs"
related:
  - /docs/deployments
  - /docs/builds/configure-a-build
  - /docs/environment-variables/sensitive-environment-variables
  - /docs/activity-log
  - /docs/rbac/managing-team-members
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

When you deploy your website to Vercel, the platform generates build logs that show the deployment progress. The build logs contain information about:

- The version of the build tools
- Warnings or errors encountered during the build process
- Details about the files and dependencies that were installed, compiled, or built during the deployment

Build logs are particularly useful for debugging issues that may arise during deployment. If a deployment fails, these can help you identify the root cause of the issue.

To access build logs, click the **Build Logs** button from the production deployment tile in the projects overview page.

![View build logs for your Vercel deployments.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/deployments/logs/buttons-light.png)

View build logs for your Vercel deployments.

## How build logs work?

Build logs are generated at build time for all [Deployments](/docs/deployments). The logs are similar to your framework's [Build Command](/docs/builds/configure-a-build#build-command) output, with a few minor additions from the Vercel build system. Once a build is complete, no new logs will be recorded.

In addition to the list of build actions, you can also find errors or warnings. These are highlighted with different colors, such as yellow for warnings and red for errors. This color coding makes it flexible to investigate why your build failed and which part of your website is affected. Build logs are stored indefinitely for each deployment.

If your project's [Framework Preset](/docs/builds/configure-a-build#framework-preset) is **Other**, the deployment page labels the build logs section **Deploy Logs** instead of **Build Logs**. The logs and the ways you access them are the same.

If a [Secret environment variable](/docs/environment-variables/sensitive-environment-variables) value is 32 characters or longer and appears in build logs, Vercel replaces the value with `[REDACTED]`. Vercel always redacts the `VERCEL_AUTOMATION_BYPASS_SECRET` and `VERCEL_OIDC_TOKEN` system environment variables from build logs, regardless of value length. When Vercel redacts a Secret environment variable value, Vercel records an [Activity Log](/docs/activity-log) event for each masked environment variable key.

> **Note:**
>
> Build logs will automatically be truncated, if the total size reaches over
> 4MB.

### Link to build logs

If you click on the timestamp to the left of the log entry, you get a link to that log entry. This will highlight the selected log and append the line number to the URL as an anchor (`#L6`). You can then share this link with other team members to point them to a specific line in the log.

You can select multiple lines by holding the `Shift` key and clicking the timestamps. This will create a link for the content between the first and last lines (`#L6-L9`).

The log link is only accessible to [team members](/docs/rbac/managing-team-members). Anyone who is not a member or has a valid Vercel account cannot access this link.

![Create a link to a log entry.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/deployments/logs/log-link-light.png)

Create a link to a log entry.

> **Note:**
>
> The link to build logs feature works for logs that are up to 2000 lines long.

## Save logs

You can use [Drains](/docs/drains) to export, store, and analyze your build logs. You can configure Drains through the Vercel dashboard or through one of our [Logging integrations](/integrations#logging).

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
```

</details>

### Helper · 29 December 2026, 22:47:31 IST

All ten answers come from the Vercel docs pages below. Where a page doesn't say something, I say so.

**1. "Other" preset, no build script: is only `public` served?**
Partly. The output directory is `public` if it exists, otherwise the root. The configure-a-build page says: "This sets the output directory as `public` if it exists or `.` (root directory of the project) otherwise." It also says: "Only the contents of this **Output Directory** will be served statically by Vercel." With no build, "your content is served directly." So if a `public` folder exists, files outside it are not served as static files. `api/` functions are separate: the functions page says Vercel builds files in `api/` "as separate functions."
Source: https://vercel.com/docs/builds/configure-a-build

**2. Handler export forms in `.js` under `/api`, and `"type": "module"`**
Supported forms:
- Named method export: "Export `GET` to respond to `GET /api/hello`", with `export function GET(request)` in `api/hello.js`.
- Object with `fetch`: "export an object with a `fetch` method from `api/hello.ts` or `api/hello.js`", as `export default { fetch(request) {...} }`.
- Node-style `(request, response)` handlers appear in the examples, e.g. `module.exports = (request, response) => {...}`.

`"type": "module"` works. The Node.js page says: "use `.mjs` ... or set `"type": "module"` in the nearest `package.json`. Otherwise, Vercel compiles ES module syntax in `.js` files to CommonJS."
Sources: https://vercel.com/docs/functions/runtimes/node-js and https://vercel.com/docs/functions/functions-api-reference

**3. Files imported from elsewhere (e.g. `../public/js/x.js`): included automatically?**
The docs don't state this directly. The limitations page implies it: "Static assets traced into the function: Images, videos, or large JSON files that server code imports or reads are packaged with the function." It also warns that dynamic import paths "can make the bundler include every file in a directory." For explicit control, `includeFiles` is documented in the `functions` section of vercel.json: "A glob pattern to match files that should be included in your Vercel Function." The Node.js page also advises keeping shared modules "outside `api/` and import them from your function entry point." I'd verify with a deployment; the docs don't explicitly confirm `../public/...` tracing.
Sources: https://vercel.com/docs/project-configuration/vercel-json, https://vercel.com/docs/functions/limitations, https://vercel.com/docs/functions/runtimes/node-js

**4. vercel.json for Mumbai (`bom1`), and preview deployments**
- Property: `regions`, an array, for example `"regions": ["bom1"]`.
- The regions list says "bom1 ... Mumbai, India."
- Hobby: the regions page's table lists "Hobby | Single region."
- Preview deployments: none of the pages I read say whether `regions` applies to preview deployments.
- Per-function override: the `functions` entry accepts its own `regions`.

Sources: https://vercel.com/docs/project-configuration/vercel-json, https://vercel.com/docs/functions/configuring-functions/region, https://vercel.com/docs/regions

**5. `VERCEL_REGION` and `VERCEL_ENV`**
- `VERCEL_REGION`: "**Available at:** Runtime." It contains "The ID of the [Region] where the app is running." The example is `cdg1`. It is not set at build time.
- `VERCEL_ENV`: "**Available at:** Both build and runtime." Values: "`production`, `preview`, or `development`." The configure-a-build page adds that it "reports `preview` for custom environments."
- Both require the project setting "Enable access to System Environment Variables" to be on. The page says this setting enables them "to your deployments."

Source: https://vercel.com/docs/environment-variables/system-environment-variables, https://vercel.com/docs/builds/configure-a-build

**6. Environment variables: Preview-only, branch-scoped, "sensitive"**
- Preview-only and branch-scoped: yes. For Preview, "you can choose to apply to all non-production branches or you can select a specific branch." Branch-specific values override the general Preview value.
- Naming: the page now calls them **Config** or **Secret**. "Sensitive" is the legacy name. Legacy Sensitive variables are "treated as **Secret**."
- Environments: Secrets are allowed in every environment. The page says "Secrets are allowed in Development. This reverses the earlier rule that limited Sensitive environment variables to Production and Preview."
- Read-back: Config values stay readable: "Config values remain readable after saving for members with access." Secret values do not: "Secret values are write-only after saving." You also cannot convert a saved Secret to Config in place.

Sources: https://vercel.com/docs/environment-variables, https://vercel.com/docs/environment-variables/sensitive-environment-variables

**7. Hobby: are preview URLs login-protected by default for new projects?**
Yes, per the docs. The Vercel Authentication page says: "New projects start with Standard Protection and Vercel Authentication, unless your team or organization sets a different default." Standard Protection "protects all domains except production domains." Vercel Authentication is "available on [all plans]." The pages don't name Hobby specifically.
Sources: https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication, https://vercel.com/docs/deployment-protection

**8. GitHub: preview vs production, and Git Fork Protection**
- Non-production branches: the Git page says "Preview deployments for every push." The GitHub page says Vercel "will **deploy every push by default**."
- `main`: the production branch defaults to `main`. "A Production deployment will be created each time you merge to the **production branch**."
- Git Fork Protection: "If you receive a pull request from a fork of your repository, Vercel will require authorization from you or a Team Member to deploy the pull request." It protects "sensitive project information such as environment variables and the OIDC Token." You can disable it in the project's Security settings. The security-settings page warns: "Do not disable this setting until you review Environment Variables in your project as well as `vercel.json`."
- Your question's "outside pull requests on public repos" doesn't match the docs exactly. The docs apply this to fork-based PRs and cover private-repo commit authors separately.

Sources: https://vercel.com/docs/git, https://vercel.com/docs/git/vercel-for-github, https://vercel.com/docs/project-configuration/security-settings

**9. Instant Rollback on Hobby; deleting deployments and branches**
- Hobby rollback: "Hobby users can roll back to the immediately previous deployment." Pro and Enterprise can choose any eligible deployment. Eligible means "Deployments previously aliased to a production domain."
- Delete a deployment, dashboard: open **Deployments**, select the deployment, click "...", then **Delete**. The REST call is `DELETE https://api.vercel.com/v13/deployments/<deployment-id>`.
- Deleting "prevents you from using instant rollback on it and might break the links used in integrations, such as the ones in the pull requests."
- Deleting a Git branch and its preview deployment: not stated in the pages I read.

Sources: https://vercel.com/docs/instant-rollback, https://vercel.com/docs/deployments/managing-deployments

**10. Hobby function duration and runtime log retention**
- Duration: the limits table gives Hobby "300s (5 minutes)" as both default and maximum, with no extended maximum.
- Runtime log retention: not stated in the pages I read. The build-logs page says build logs "are stored indefinitely for each deployment," but that page covers build logs, not runtime logs. I did not fetch the runtime-logs page.

Sources: https://vercel.com/docs/functions/limitations, https://vercel.com/docs/deployments/logs

**Note on the vercel.json page:** the model-generated summary of its later section says `includeFiles` is absent. The verbatim part of the page does document it, so I've relied on the verbatim text. The summary's Hobby-region sentence in question 4 is also model-extracted, not verbatim.

**Pages read:**
- https://vercel.com/docs/builds/configure-a-build
- https://vercel.com/docs/functions/runtimes/node-js
- https://vercel.com/docs/functions/functions-api-reference
- https://vercel.com/docs/project-configuration/vercel-json
- https://vercel.com/docs/functions/configuring-functions/region
- https://vercel.com/docs/environment-variables/system-environment-variables
- https://vercel.com/docs/environment-variables
- https://vercel.com/docs/environment-variables/sensitive-environment-variables
- https://vercel.com/docs/deployment-protection
- https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication
- https://vercel.com/docs/git
- https://vercel.com/docs/git/vercel-for-github
- https://vercel.com/docs/project-configuration/security-settings
- https://vercel.com/docs/instant-rollback
- https://vercel.com/docs/deployments/managing-deployments
- https://vercel.com/docs/functions/limitations
- https://vercel.com/docs/functions/runtimes/node-js/advanced-node-configuration
- https://vercel.com/docs/regions
- https://vercel.com/docs/deployments/logs
