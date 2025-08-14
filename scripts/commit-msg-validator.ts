#!/usr/bin/env node

/**
 * Commit Message 校验器 - 自定义错误提示
 *
 * 当 commitlint 校验失败时，显示错误提示和修改建议
 */

import { execSync } from "child_process";
import { readFileSync } from "fs";
import process from "process";
import { colorize } from "./utils";
// 提交类型说明
const COMMIT_TYPES = {
  feat: "🚀 新增功能",
  fix: "🐛 修复缺陷",
  docs: "📚 文档变更",
  style: "🎨 代码格式（不影响功能）",
  refactor: "♻️ 代码重构",
  perf: "⚡️ 性能优化",
  test: "✅ 测试相关",
  build: "📦️ 构建流程、依赖变更",
  ci: "🎡 CI 配置修改",
  chore: "🔨 构建过程或辅助工具变更",
  revert: "⏪️ 回滚提交",
};

// 显示 commit 规范说明
function showCommitHelp() {
  console.log(`\n${colorize.info("📋 Commit Message 规范：")}`);
  console.log(colorize.dim("格式: <type>(<scope>): <subject>"));
  console.log("");
  console.log(colorize.tip("🔹 支持的类型 (type):"));
  Object.entries(COMMIT_TYPES).forEach(([type, desc]) => {
    console.log(`   ${colorize.highlight(type.padEnd(10))} - ${desc}`);
  });
  console.log("");
  console.log(
    colorize.tip("🔹 scope: 影响范围 (可选)，如: feat(auth): 添加登录功能"),
  );
  console.log(colorize.tip("🔹 subject: 简短描述，建议不超过72个字符"));
  console.log("");
  console.log(colorize.success("✅ 正确示例:"));
  console.log(colorize.dim("   feat: 添加用户登录功能"));
  console.log(colorize.dim("   fix(auth): 修复登录验证问题"));
  console.log(colorize.dim("   docs: 更新 README 文档"));
  console.log(colorize.dim("   style: 统一代码格式"));
  console.log("");
  console.log(colorize.error("❌ 错误示例:"));
  console.log(colorize.dim("   add login feature     (缺少类型)"));
  console.log(colorize.dim("   feat                  (缺少描述)"));
  console.log(colorize.dim("   FEAT: add feature     (类型应为小写)"));
}

function analyzeCommitError(commitMsg: string, errorOutput: string) {
  console.log(
    `${colorize.info("📝 您的提交信息:")} ${colorize.highlight(`"${commitMsg}"`)}`,
  );
  console.log(
    `${colorize.info("🔍 错误信息:")} ${colorize.dim(`"${errorOutput}"`)}`,
  );
  console.log("");
  const suggestions: string[] = [];

  if (!commitMsg.includes(":")) {
    suggestions.push(
      colorize.error("❌ 缺少冒号 (:)，格式应为 type: description"),
    );
  }

  const typeMatch = commitMsg.match(/^([a-zA-Z]+)/);
  if (typeMatch) {
    const type = typeMatch[1].toLowerCase();
    if (!Object.keys(COMMIT_TYPES).includes(type)) {
      suggestions.push(
        colorize.error(`❌ 未知的提交类型 "${typeMatch[1]}"，请使用支持的类型`),
      );
    } else if (typeMatch[1] !== type) {
      suggestions.push(
        colorize.error(`❌ 提交类型应为小写，建议改为 "${type}"`),
      );
    }
  } else {
    suggestions.push(
      colorize.error("❌ 缺少提交类型，应以类型开头，如: feat:, fix: 等"),
    );
  }

  if (commitMsg.endsWith(".")) {
    suggestions.push(colorize.error("❌ 提交描述不应以句号结尾"));
  }

  if (commitMsg.length > 100) {
    suggestions.push(
      colorize.error("❌ 提交信息过长，建议控制在100个字符以内"),
    );
  }

  const colonIndex = commitMsg.indexOf(":");
  if (colonIndex > 0) {
    const subject = commitMsg.substring(colonIndex + 1).trim();
    if (!subject) {
      suggestions.push(
        colorize.error("❌ 缺少提交描述，冒号后需要添加简短的变更说明"),
      );
    }
  }

  if (suggestions.length > 0) {
    console.log(colorize.warning("💡 修改建议:"));
    suggestions.forEach((suggestion) => {
      console.log(`   ${suggestion}`);
    });
    console.log("");
  }

  // 提供修改示例
  if (typeMatch) {
    const type = typeMatch[1].toLowerCase();
    if (Object.keys(COMMIT_TYPES).includes(type)) {
      console.log(colorize.success("✅ 修改示例:"));
      console.log(`   ${colorize.highlight(`${type}: 您的具体变更描述`)}`);
      console.log("");
    }
  }
}
async function main() {
  const commitMsgFile = process.argv[2];
  if (!commitMsgFile) {
    console.error(colorize.error("❌ 错误: 未提供 commit message 文件路径"));
    process.exit(1);
  }

  try {
    // 读取提交信息
    const commitMsg = readFileSync(commitMsgFile, "utf8").trim();

    if (!commitMsg) {
      console.log(colorize.error("❌ 提交信息为空"));
      showCommitHelp();
      process.exit(1);
    }

    // 运行 commitlint 校验
    try {
      execSync(`npx --no-install commitlint --edit "${commitMsgFile}"`, {
        stdio: "pipe",
        encoding: "utf8",
      });

      // 校验通过
      console.log(colorize.success("✅ Commit message 校验通过"));
      process.exit(0);
    } catch (error: any) {
      // 校验失败，展示错误信息
      console.log("");
      console.log(colorize.error("🚨 Commit Message 校验失败"));
      console.log(colorize.dim("".padEnd(50, "=")));
      console.log(colorize.info("🔍 正在分析提交信息..."));
      analyzeCommitError(commitMsg, error.stdout || error.stderr);
      showCommitHelp();

      console.log("");
      console.log(
        colorize.tip("💡 提示: 您可以使用 git commit --amend 来修改提交信息"),
      );
      console.log(colorize.dim("".padEnd(50, "=")));

      process.exit(1);
    }
  } catch (error: any) {
    console.error(colorize.error("❌ 读取提交信息失败:"), error.message);
    process.exit(1);
  }
}

main().catch((error) => {
  console.error(colorize.error("❌ 程序执行失败:"), error.message);
  process.exit(1);
});
