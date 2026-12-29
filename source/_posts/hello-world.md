---
title: 你好，世界！
date: 2026-12-30 00:33:00
summary: &intro 你好，我是 Andi Lü，还在读高中。这是我的第一篇博客，文末留了一份 Hexo 写作备忘。
description: *intro
desc: *intro
categories: 写作
tags:
  - Hexo
---

这篇文章原本是一份 Hexo 写作指南。它教我怎么写博客，最后还很贴心地提醒我，等写好自己的第一篇文章，就可以把它删了。

我就地改写了它，留下了文件名 `hello-world.md`。第一次和你打招呼，正合适。

你好，我是 Andi Lü，还在读高中。

<!-- more -->

---

<details style="margin-bottom: 1.5em">
<summary style="cursor: pointer">留给下次写博客的我 · Hexo 写作备忘</summary>

在博客根目录打开终端，运行下面的命令新建文章。

```bash
npx.cmd hexo new "first-note"
```

打开 `source/_posts/first-note.md`，把顶部的 `title` 改成文章标题，保留自动生成的日期。正文从第二条 `---` 下面开始写。

双击博客目录里的 **启动预览.cmd**，或者在终端里运行下面的命令。保存文章后，刷新浏览器就能看到修改。

```bash
npm.cmd start
```

写完后，在另一个终端里生成静态网页。

```bash
npm.cmd run build
```

生成的网页在 `public` 里，原稿在 `source/_posts` 里。以后改文章，记得改原稿。

</details>
