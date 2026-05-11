#!/usr/bin/env node
/* @duabalabs/sellub-cli — minimal v0.1 surface. */

const COMMANDS = ["help", "version", "channels", "catalog", "subscriptions"];

function help(): void {
  console.log(`
sellub — Sellub commerce CLI

Usage:
  sellub <command> [args]

Commands:
  help                       Show this message
  version                    Print version
  channels list              List Vendure channels for the configured tenant
  catalog import <file.csv>  Bulk-import products from a CSV
  subscriptions check <email> --app <appId>
                             Check subscription status via dps_subscriptions_check

This v0.1 release ships the CLI shell. Subcommands will be wired to the
Sellub Admin API + DPS subscriptions API in subsequent releases.
`);
}

function main(argv: string[]): void {
  const [cmd] = argv;
  if (!cmd || cmd === "help" || cmd === "--help" || cmd === "-h") return help();
  if (cmd === "version" || cmd === "--version" || cmd === "-v") {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const pkg = require("../package.json");
    console.log(pkg.version);
    return;
  }
  if (!COMMANDS.includes(cmd)) {
    console.error(`unknown command: ${cmd}`);
    process.exit(2);
  }
  console.log(`(stub) command "${cmd}" not yet implemented in v0.1`);
}

main(process.argv.slice(2));
