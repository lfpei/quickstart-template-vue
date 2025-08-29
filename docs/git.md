# git相关规范

## 分支

| 场景       | 分支名                                      |
| ---------- | ------------------------------------------- |
| 新需求     | feature/功能名称 (如: feature/user-login)   |
| 修复BUG    | bugfix/bug描述 (如: bugfix/login-error)     |
| 紧急修复   | hotfix/紧急修复 (如: hotfix/security-patch) |
| 修改版本号 | release/版本号 (如: release/v1.2.0)         |

## commitlint

```javascript
const COMMIT_TYPES = {
  feat: '新增功能',
  fix: '修复缺陷',
  docs: '文档变更',
  style: '对代码的格式化改动，代码逻辑并未产生任何变化(例如代码缩进，分号的移除和添加)',
  refactor: '重构代码',
  perf: '性能优化',
  test: '测试相关',
  build: '构建流程、依赖变更',
  ci: 'CI 配置修改, 流水线相关脚本的改动',
  chore: '项目工程方面的改动，代码逻辑并未产生任何变化',
  revert: '回滚提交',
};
```

```shell
# git 提交
# feat 对应上面的 COMMIT_TYPES, scope为可选，比如修复UI BUG, fix(UI): 修复XX功能UI
git commit -m "feat(scope): 描述信息"
# 代码中内置了git-cz， 建议使用下面的方式提交代码，可进行交互式提交
# 仅进行commit操作
pnpm commit
# git add . 和 commit 合并操作
pnpm acm
```

![pnpm commit](./images/image-commit.png)
