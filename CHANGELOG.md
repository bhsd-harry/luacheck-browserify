<!-- markdownlint-disable first-line-h1 line-length -->
## v1.3.0

*2026-12-07*

**Added**

- [`mw.date`](https://www.mediawiki.org/wiki/Extension:Scribunto/Lua_reference_manual#Date_library) in a MediaWiki environment

## v1.2.1

*2026-11-15*

**Fixed**

- The error message for code [`214`](https://luacheck.readthedocs.io/en/stable/warnings.html#list-of-warnings) is corrected

## v1.2.0

*2026-10-03*

**Removed**

- JavaScript polyfill for [`Promise#finally`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/finally)
- Unused Luacheck source code, including `luacheck.check_files` and CLI-related code

## v1.1.1

*2026-08-31*

**Fixed**

- `arg` in a MediaWiki environment for [Lua 5.0 vararg functions](https://www.lua.org/manual/5.0/manual.html#2.5.8)

## v1.1.0

*2026-08-01*

**Added**

- [`mw.site.interwikiMap`](https://www.mediawiki.org/wiki/Extension:Scribunto/Lua_reference_manual#mw.site.interwikiMap) in a MediaWiki environment

## v1.0.0

*2026-06-13*

**Changed**

- Luacheck source code is now minified using [lua-format](https://www.npmjs.com/package/lua-format) instead of unmaintained [luamin](https://www.npmjs.com/package/luamin)

## v0.11.1

*2026-05-20*

**Changed**

- Upgrade dev dependencies to resolve version conflicts

## v0.11.0

*2026-04-29*

**Added**

- New method `luacheck#setConfig`

## v0.10.1

*2026-03-13*

**Added**

- [`mw.site.wikiId`](https://www.mediawiki.org/wiki/Extension:Scribunto/Lua_reference_manual#mw.site.wikiId) in a MediaWiki environment

## v0.10.0

*2026-01-16*

**Added**

- New standard globals option `mediawiki` for MediaWiki-specific globals implemented in the [Scribunto extension](https://www.mediawiki.org/wiki/Extension:Scribunto/Lua_reference_manual)
- `mw.getLanguage` and `mw.getContentLanguage` in a MediaWiki environment

## v0.9.2

*2026-01-15*

**Added**

- [`mw.wikibase`](https://www.mediawiki.org/wiki/Extension:Scribunto/Lua_reference_manual#mw.wikibase) library in a MediaWiki environment

## v0.9.1

*2025-11-24*

**Added**

- [`mw.language.FALLBACK_MESSAGES` and `mw.language.FALLBACK_STRICT`](https://www.mediawiki.org/wiki/Extension:Scribunto/Lua_reference_manual#mw.language.getFallbacksFor) in a MediaWiki environment

## v0.9.0

*2025-11-04*

**Added**

- Support for [custom sets of globals](https://luacheck.readthedocs.io/en/stable/config.html#custom-sets-of-globals) and other Luacheck [configuration options](https://luacheck.readthedocs.io/en/stable/config.html#config-options)

**Fixed**

- Some globals are now read-only in a MediaWiki environment

## v0.8.2

*2025-10-16*

**Added**

- [`mw.svg.new`](https://www.mediawiki.org/wiki/Extension:Scribunto/Lua_reference_manual#mw.svg.new) in a MediaWiki environment

**Fixed**

- [`package.loaded`](https://www.mediawiki.org/wiki/Extension:Scribunto/Lua_reference_manual#package.loaded), [`package.loaders`](https://www.mediawiki.org/wiki/Extension:Scribunto/Lua_reference_manual#package.loaders) and [`package.preload`](https://www.mediawiki.org/wiki/Extension:Scribunto/Lua_reference_manual#package.preload) are read-only in a MediaWiki environment

## v0.8.1

*2025-09-24*

**Added**

- [`mw.title.newBatch`](https://www.mediawiki.org/wiki/Extension:Scribunto/Lua_reference_manual#mw.title.newBatch) in a MediaWiki environment

## v0.8.0

*2025-08-09*

**Added**

- New options of [standard globals](https://luacheck.readthedocs.io/en/stable/cli.html#command-line-options): `lua55` and `lua55c`

## v0.7.1

*2025-06-21*

**Removed**

- The copy of the [wasmoon](https://www.npmjs.com/package/wasmoon) library's Wasm file

## v0.6.2

*2025-06-21*

**Added**

- New property `code` added to the `Diagnostic` interface

## v0.5.2

*2025-06-16*

**Fixed**

- [`package.loaded`](https://www.mediawiki.org/wiki/Extension:Scribunto/Lua_reference_manual#package.loaded), [`package.loaders`](https://www.mediawiki.org/wiki/Extension:Scribunto/Lua_reference_manual#package.loaders) and [`package.preload`](https://www.mediawiki.org/wiki/Extension:Scribunto/Lua_reference_manual#package.preload) in a MediaWiki environment

## v0.5.1

*2025-06-15*

**Fixed**

- [`mw.language`](https://www.mediawiki.org/wiki/Extension:Scribunto/Lua_reference_manual#Language_library) library in a MediaWiki environment

## v0.5.0

*2025-05-26*

**Added**

- A copy of the [wasmoon](https://www.npmjs.com/package/wasmoon) library's Wasm file is now included

## v0.4.0

*2025-03-28*

**Added**

- New static method `luacheck.check`

## v0.3.0

*2025-02-23*

**Changed**

- Upgrade to `Luacheck` v1.2.0

## v0.2.0

*2024-12-01*

**Changed**

- Minor warnings are now reported as `severity: 0`

## v0.1.1

*2024-11-30*

**Added**

- Exported interface `Diagnostic`

## v0.1.0

*2024-11-21*

**Changed**

- The signature of the global variable `luacheck` has been changed
