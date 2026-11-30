# [1.5.0](https://github.com/infiniteuny/infinity-frontend/compare/v1.4.4...v1.5.0) (2026-11-30)


### Bug Fixes

* **component:** Filter dashboard from app drawer on dashboard ([0b01a18](https://github.com/infiniteuny/infinity-frontend/commit/0b01a18890d74c54c1b2d2533377d15dd6d1bc18))
* **component:** Remove extraordinary chip from leaderboard ([6715c6c](https://github.com/infiniteuny/infinity-frontend/commit/6715c6cb87aca3b868218d127d131c1efd43abe2))


### Features

* **app:** Add sitemap ([30a710e](https://github.com/infiniteuny/infinity-frontend/commit/30a710ead58a4a8cef3a7a4d008e16437740f53c))
* **component:** Add single competition page ([5d6048b](https://github.com/infiniteuny/infinity-frontend/commit/5d6048b0fab0ac93a7e701c32b58f85633c5c2db))
* **component:** Add verify membership page ([ef55111](https://github.com/infiniteuny/infinity-frontend/commit/ef5511101e04c88ee1684e10643fefb8773af01d))



# 1.5.0-beta.6 (2026-11-29)


### Bug Fixes

* **component:** Use membership ID for update operation ([ed24773](https://github.com/infiniteuny/infinity-frontend/commit/ed24773494d5ee5b8ff66f7e720a2042300c0e75))
* **datasource:** Add offline_access auth scope ([e81ccbf](https://github.com/infiniteuny/infinity-frontend/commit/e81ccbf6104ef608b836130bc9aaefbc739293a1))
* **deps:** update non-major dependencies ([#737](https://github.com/infiniteuny/infinity-frontend/issues/737)) ([9e7b743](https://github.com/infiniteuny/infinity-frontend/commit/9e7b7432552ea2b57b5fa307eba566d9e6d94a9c))
* **workflow:** Add authentik API env variable ([fdb833d](https://github.com/infiniteuny/infinity-frontend/commit/fdb833dadbacc39975f48b77d95a59ba85ad0f2d))


### Features

* **component:** Add apps drawer ([3445bd1](https://github.com/infiniteuny/infinity-frontend/commit/3445bd1f9db3a483b37dddbcf523f38e11639c17))
* **repository:** Add authentik application repo ([d27138c](https://github.com/infiniteuny/infinity-frontend/commit/d27138c20a34c8cdf62d3c4c56cb99c727a59350))
* **usecase:** Add get apps use case ([e5a6522](https://github.com/infiniteuny/infinity-frontend/commit/e5a65228dab27d9ed1187b7149e39e7681041307))



# 1.5.0-beta.5 (2026-11-22)


### Bug Fixes

* **application:** Support relative callbackUrl and preserve query delimiter in Login use case ([98b950e](https://github.com/infiniteuny/infinity-frontend/commit/98b950ef2f68bc7a6c12512d8785cf770645748e))
* **component:** Abort stale major fetches and prevent redundant filter searches ([3dfc0dc](https://github.com/infiniteuny/infinity-frontend/commit/3dfc0dcf6f5d335bd9fe8aed6fd7f96fd94cbb45))
* **component:** Fix file-clear validation, explicit form defaults, and dirty cancel guard ([483e282](https://github.com/infiniteuny/infinity-frontend/commit/483e2820191b3969ad7fe5d5ad90c09a6e3f3ac4))
* **component:** Forward AbortSignal across remaining DataGrid lists ([acf2e61](https://github.com/infiniteuny/infinity-frontend/commit/acf2e617d42aacb77450b078dd77714ef489687e))
* **component:** Pin internal header with fixed positioning to prevent macOS overscroll shift ([ad569ca](https://github.com/infiniteuny/infinity-frontend/commit/ad569caf0d94f8279b9d3c03fd8c1b4cfce98f7e))
* **component:** Prepopulate member name autocomplete on edit forms ([7f3e8cd](https://github.com/infiniteuny/infinity-frontend/commit/7f3e8cd229e2d12b611a25cc87ba05f3807e0eaf))
* **component:** Reorder achievements list field ([06141c7](https://github.com/infiniteuny/infinity-frontend/commit/06141c738aac84f4a3fa4d53ee3e1470bee5a71f))
* **dashboard:** Add missing accessible labels and ARIA target IDs across shared UI and settings ([68bf77e](https://github.com/infiniteuny/infinity-frontend/commit/68bf77ea82b740a614ded3cf5a3c00d0a7a1bd9c))
* **dashboard:** Align RBAC/ownership guards with backend policies and fix form/grid bugs ([3dbf231](https://github.com/infiniteuny/infinity-frontend/commit/3dbf2311cf2d8c2a4adb12abe65a368b3c428681))
* **dashboard:** Cache AuthController handlers and fix shared HTML/ARIA defects ([936d70a](https://github.com/infiniteuny/infinity-frontend/commit/936d70a6fbff005284a5f0f3df29be5aef46f955))
* **dashboard:** Exclude individual team type from create team form ([b60da6c](https://github.com/infiniteuny/infinity-frontend/commit/b60da6c5171c2f93f76e41e645b8b7384e62e2fe))
* **dashboard:** Import reflect-metadata and bind GetUser in client DI container ([53c904d](https://github.com/infiniteuny/infinity-frontend/commit/53c904d4fedb544a034d724c8b425da241c21b9c))
* **dashboard:** Memoize DataGrid props and lazy-initialize DTOs across all 33 list components ([d88f53b](https://github.com/infiniteuny/infinity-frontend/commit/d88f53b58deb5e37bb79ff3d88571f8c24030bb4))
* **dashboard:** Prevent local-timezone SSR hydration mismatches in date views and re-registration ([44e06be](https://github.com/infiniteuny/infinity-frontend/commit/44e06bea2041dbee5e68b0a3a5571ddf9d335e16))
* **dashboard:** Remove image column from achievements list ([baffab5](https://github.com/infiniteuny/infinity-frontend/commit/baffab5eeda3ac69e8090a3e9bddc8e64a52db8a))
* **dashboard:** Replace unstable Zustand permission selectors with useUserPermissions hook ([9c97fb6](https://github.com/infiniteuny/infinity-frontend/commit/9c97fb6175d01740a0726e333727048b9d415526))
* **dashboard:** Route unmatched paths to dashboard 404 page ([33b65af](https://github.com/infiniteuny/infinity-frontend/commit/33b65af00b4cbe764e5909e353e9ab1fd722bdb6))
* **dashboard:** Sanitize callback_url to prevent open redirects ([0fb34a3](https://github.com/infiniteuny/infinity-frontend/commit/0fb34a37ef764ab2032ee02a32eda0d078f32473))
* **dashboard:** Scope AuthDataSource binding to singleton in server DI container ([60f39c5](https://github.com/infiniteuny/infinity-frontend/commit/60f39c5ee9e4160edac96a4508b2beb1b4e14269))
* **dashboard:** Style global error boundary and mask production error details ([34069b7](https://github.com/infiniteuny/infinity-frontend/commit/34069b7674b5dac42964644ab02879731ab0fa62))
* **dashboard:** Sync session updates in InternalStoreProvider and extract useSidebarExtended hook ([3a03cc3](https://github.com/infiniteuny/infinity-frontend/commit/3a03cc3f6dcef8522735d6852ccc1ecf3000313c))
* **dashboard:** Use selectedName directly from useCursorDataGrid ([e3fc8e0](https://github.com/infiniteuny/infinity-frontend/commit/e3fc8e00ad1a64c81f63e33dd8ee0df239c6bd59))
* **dashboard:** Wire loading guard and error styling to all list delete AlertDialogs ([3386a0e](https://github.com/infiniteuny/infinity-frontend/commit/3386a0edd801e57dc99ca14f95c38668ff5bb6ec))
* **datasource:** Redirect dashboard logout to SSO discovery end-session URL and preserve ID token ([cbe4e19](https://github.com/infiniteuny/infinity-frontend/commit/cbe4e197bd16ff929e80cf53f371d64d7eea4370))
* **deps:** update non-major dependencies to v1.7.26 ([#734](https://github.com/infiniteuny/infinity-frontend/issues/734)) ([f8393df](https://github.com/infiniteuny/infinity-frontend/commit/f8393dfe63d8c6c596b17a104bcb267aa42c11ee))
* **docker:** Align builder/runner to Debian glibc, fix HOSTNAME, and add healthcheck ([4037078](https://github.com/infiniteuny/infinity-frontend/commit/4037078da7cfc7ca22547024e2258d6a2d314894))
* **landing:** Cache AuthController handlers as a singleton ([0ae4253](https://github.com/infiniteuny/infinity-frontend/commit/0ae4253700b767ef55f904f1598aa94c8ef124e8))
* **utils:** Safely handle nullable response payloads in handleAxiosError ([186c261](https://github.com/infiniteuny/infinity-frontend/commit/186c26118a9f94356bd205d0b7c144972defef79))


### Features

* **component:** Add INFINITE logo and widen login card ([b1e954f](https://github.com/infiniteuny/infinity-frontend/commit/b1e954f1cb17cb0078f832a4c401ddbfd5dbd5b2))
* **component:** Add TipTap WYSIWYG editor for competition descriptions ([962cab2](https://github.com/infiniteuny/infinity-frontend/commit/962cab2fc83269e2e184dbdeedcd197bd9a26c48))
* **component:** Attempt silent SSO login on dashboard login page ([829f443](https://github.com/infiniteuny/infinity-frontend/commit/829f443a7561293a0eed1eea0ad5659aa508786d))
* **component:** Render status with M3 StatusChip on lists and detail headers ([dd6ad47](https://github.com/infiniteuny/infinity-frontend/commit/dd6ad47d02c6a11d8a73f800c79b5836954aa7e4))
* **dashboard:** Add M3 toast notifications, 422 field error mapping, and auth loading states ([90749cc](https://github.com/infiniteuny/infinity-frontend/commit/90749cc42bdb18bbccd8933bbcf24eea10328294))
* **dashboard:** Add permission-gated delete button to all single-entity detail toolbars ([8339d38](https://github.com/infiniteuny/infinity-frontend/commit/8339d38fdfa06f9051a9c26c6ccba2c3e82b1126))



# 1.5.0-beta.4 (2026-11-19)


### Bug Fixes

* **component:** Correct single team type link ([5d5c6fc](https://github.com/infiniteuny/infinity-frontend/commit/5d5c6fc3c9aec42950d541a258d6a1db790d4959))
* **component:** Filter out individual team from team page ([dc23f25](https://github.com/infiniteuny/infinity-frontend/commit/dc23f2514c38b8e887c41a05a733bd619b83e4f7))
* **entity:** Remove dropped and add missing properties ([47e34ba](https://github.com/infiniteuny/infinity-frontend/commit/47e34ba1e28b4ee4d1eec44f27d67c02cf9ce061))



# 1.5.0-beta.3 (2026-11-18)


### Features

* **dashboard:** Add GA4 integration ([8213aef](https://github.com/infiniteuny/infinity-frontend/commit/8213aef8ed9b394b454f30ba198a4147882badc3))
* **landing:** Add GA4 integration ([f6fdbeb](https://github.com/infiniteuny/infinity-frontend/commit/f6fdbeb3520fb9c14e783e558bc08e64cb16c5c6))



# 1.5.0-beta.2 (2026-11-18)


### Bug Fixes

* **component:** Add system theme mode ([872eca7](https://github.com/infiniteuny/infinity-frontend/commit/872eca7e777ce29fcd2ab14c05f59e26b4687c08))
* **component:** Higher mobile header breakpoint to lg ([56aab2f](https://github.com/infiniteuny/infinity-frontend/commit/56aab2fdde3b602fce859a5d2c7157e73ce1156c))
* **component:** Reorder competition branch column on achievements list ([c27e455](https://github.com/infiniteuny/infinity-frontend/commit/c27e45550b5727d1128f12ee59af506cd1387515))
* **component:** Update profile video link ([6be08dd](https://github.com/infiniteuny/infinity-frontend/commit/6be08dd85120b622e0b89e6a9e0ee884b275dddb))
* **dashboard:** Update competition routes ([0a938b9](https://github.com/infiniteuny/infinity-frontend/commit/0a938b9cbe2b617928f72e4bcaf0c52ba3006151))
* **deps:** update dependency next to v16.4.5 [security] ([2e415f3](https://github.com/infiniteuny/infinity-frontend/commit/2e415f36a893aeb84d5a641ab56ee6361f50d25f))
* **deps:** update non-major dependencies ([aae6483](https://github.com/infiniteuny/infinity-frontend/commit/aae64835669c601b644eb9ef449844796783864e))
* **landing:** Update page title for core team and CG admins ([1b73c97](https://github.com/infiniteuny/infinity-frontend/commit/1b73c97bc7fba8bcc1a2b01ad26d4132d2ed2dca))
* **workflow:** Add minimal workflow-level permissions ([d9c6304](https://github.com/infiniteuny/infinity-frontend/commit/d9c63043a1a0915020debad1b9bb194e5236b5a7))


### Features

* **asset:** Add achievement illustration image ([f7212f2](https://github.com/infiniteuny/infinity-frontend/commit/f7212f25261b842c57b122266dfb158b002543b0))
* **component:** Add competition page to landing ([15307ef](https://github.com/infiniteuny/infinity-frontend/commit/15307eff2cdbe4c881476653d7698be48405a9cb))
* **component:** Add leaderboard page to landing ([6f5e265](https://github.com/infiniteuny/infinity-frontend/commit/6f5e2650af85c8dd143b51eec38e6923cd95e06f))
* **component:** Add theme switcher to dashboard ([6d51301](https://github.com/infiniteuny/infinity-frontend/commit/6d51301585abd7661b7b82b2bada0a4f34d377f0))



# 1.5.0-beta.1 (2026-11-14)


### Bug Fixes

* **deps:** update non-major dependencies ([864a88a](https://github.com/infiniteuny/infinity-frontend/commit/864a88ab7ded10adcc63a45f288f657eb472cbcb))
* **dockerfile:** Update dockerfile for monorepo ([1aaa968](https://github.com/infiniteuny/infinity-frontend/commit/1aaa968752d6314d47d661ea963f6e0169a7d8ad))
* Update readme ([9fec6b8](https://github.com/infiniteuny/infinity-frontend/commit/9fec6b81bdae8cab8a8ef25dca1d9e296a29dc55))


### Features

* **agent:** Add Nx agent configs ([16fc6cd](https://github.com/infiniteuny/infinity-frontend/commit/16fc6cd6b04c6f9d6b2968056267c048e6ff2838))
* **app:** Add initial landing page app ([f5a4b30](https://github.com/infiniteuny/infinity-frontend/commit/f5a4b303b85d0eb2ceed936ee286ef3173965a6c))
* **component:** Add 3d INFINITE logo for landing hero ([0767a74](https://github.com/infiniteuny/infinity-frontend/commit/0767a741cdf0c1222d8f3966da6acc9a4ffca8cd))
* **component:** Add core teams and CG admins pages ([40da694](https://github.com/infiniteuny/infinity-frontend/commit/40da694ccf2011f86c1dd97c5814c344c9809bff))
* Refactor to monorepo ([4101e10](https://github.com/infiniteuny/infinity-frontend/commit/4101e1012ee5c91be57905649d9bfd4b864dcc7c))
* Switch to trunk-based development ([3f85677](https://github.com/infiniteuny/infinity-frontend/commit/3f856771a4c78858fa71e90564f198fdc147280e))



## [1.4.4](https://github.com/infiniteuny/infinity-frontend/compare/v1.4.3...v1.4.4) (2026-10-18)


### Bug Fixes

* **hooks:** Break circular store context imports ([530c262](https://github.com/infiniteuny/infinity-frontend/commit/530c262d9a46796d25ab4086db287dbbab305d4f))



## [1.4.3](https://github.com/infiniteuny/infinity-frontend/compare/v1.4.2...v1.4.3) (2026-10-18)


### Bug Fixes

* **datasource:** Align SSO integration with Better Auth 1.7 ([e08e5c4](https://github.com/infiniteuny/infinity-frontend/commit/e08e5c4bd1e869854f530b912455273490a4e703))



## [1.4.2](https://github.com/infiniteuny/infinity-frontend/compare/v1.4.1...v1.4.2) (2026-10-18)


### Bug Fixes

* **datasource:** Specify openid, email profile as oauth2 scope ([6fd538e](https://github.com/infiniteuny/infinity-frontend/commit/6fd538e15b27b06ad48e2b965f7da3e3911c7319))



## [1.4.1](https://github.com/infiniteuny/infinity-frontend/compare/v1.4.0...v1.4.1) (2026-10-18)


### Bug Fixes

* **datasource:** Get email from ID token instead of access token ([c7ba07b](https://github.com/infiniteuny/infinity-frontend/commit/c7ba07b04ef414a8f119d27f0fbc6d0136ed3eb9))



