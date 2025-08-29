# 介绍

## 项目介绍

## 环境依赖

> node >= 22.11.0 <br>
> typescript >= 5 <br>
> eslint >= 9 <br>

# 快速开始

> pnpm i

## 依赖安装方式

| 依赖包使用范围            | 命令                                       |
| ------------------------- | ------------------------------------------ |
| 所有项目/包(安装在根目录) | pnpm add pkg -W                            |
| 单个项目/包               | pnpm add pkg --filter authorApp            |
| 部分项目/包               | pnpm add pkg --filter "通配符"             |
| 安装工作区中的包          | pnpm add package@workspace:\* -F authorApp |

[filter详细规则](https://pnpm.io/zh/filtering)

# Document

[git规范](./docs/git.md)

# 注意事项

代码未自动进行格式化时，关注下方格式化是否有相关报错<br>
![alt text](./docs/images/image-lint.png) <br>
在执行git commit时也会自动进行修复，如果代码规范未通过则会commit失败
