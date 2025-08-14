// ANSI 颜色代码
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  dim: '\x1b[2m',

  // 前景色
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  white: '\x1b[37m',
  gray: '\x1b[90m',

  // 背景色
  bgRed: '\x1b[41m',
  bgGreen: '\x1b[42m',
  bgYellow: '\x1b[43m',
  bgBlue: '\x1b[44m',
  bgMagenta: '\x1b[45m',
  bgCyan: '\x1b[46m',
};

// 颜色工具函数
export const colorize = {
  error: (text: string) =>
    `${colors.red}${colors.bright}${text}${colors.reset}`,
  success: (text: string) =>
    `${colors.green}${colors.bright}${text}${colors.reset}`,
  warning: (text: string) =>
    `${colors.yellow}${colors.bright}${text}${colors.reset}`,
  info: (text: string) =>
    `${colors.blue}${colors.bright}${text}${colors.reset}`,
  tip: (text: string) => `${colors.cyan}${colors.bright}${text}${colors.reset}`,
  highlight: (text: string) =>
    `${colors.magenta}${colors.bright}${text}${colors.reset}`,
  dim: (text: string) => `${colors.gray}${text}${colors.reset}`,
  bold: (text: string) => `${colors.bright}${text}${colors.reset}`,
};
