# DailyShelf

A catalog of useful tools that make everyday life and work simpler.

## Structure

```text
dailyshelf/
├── index.html
└── apps/
    ├── common/
    │   └── v1/
    │       ├── storage-provider.js
    │       ├── local-storage-provider.js
    │       └── form-renderer.js
    └── crit-prompt-builder/
        ├── index.html
        ├── common-runtime-v1.js
        ├── app-definition.js
        ├── built-in-templates.js
        ├── prompt-template-renderer.js
        ├── runtime-check.js
        └── app.js
```

`apps/common/v1` is the canonical shared runtime source.

For direct double-click (`file://`) compatibility, each app may contain a packaged local copy of the common runtime it uses, such as `common-runtime-v1.js`. This avoids browser local-file security restrictions on loading scripts from parent or sibling directories. The app still declares `runtimeVersion: 1`; shared runtime changes are made in `apps/common/v1` and then propagated to the packaged app runtime.
