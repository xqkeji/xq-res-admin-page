# xq-res-admin-page
新齐通用后台管理页面系统的普通页面的js、css等前端程序的composer包。

> ⚠️ 注意：本项目依赖的 `php-xqkeji` 扩展（源码仓库：https://github.com/xqkeji/php-xqkeji）为**闭源软件**。本仓库采用 AGPL-3.0-only 协议仅适用于本仓库内的代码，不涉及、不涵盖 `php-xqkeji`。

## 产物来源

`src/` 是 npm 包 [`xq-admin-page`](https://www.npmjs.com/package/xq-admin-page) 的 `dist/` 浏览器产物镜像（js + css，逐字节一致），
由 `xq-admin-page` 仓库的 `.githooks/pre-push` 在推 `v*` 标签时自动同步、提交并推到本仓库 `main`，随后在本仓库打一个与 npm 同名的 annotated 标签并推送，
所以发 npm 版时既不需要手工拷贝、也不需要人工 `git tag` 开闸（Packagist 认 tag 出新版，标签推上去即出对应版本；产物没变则不留空提交）。

