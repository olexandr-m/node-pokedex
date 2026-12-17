import { createInterface } from "node:readline";
import { getCommands } from "./command.js";

export function cleanInput(input: string): string[] {
  return input
    .toLowerCase()
    .trim()
    .split(" ")
    .filter((word) => word !== "");
}

export function startREPL() {
  const commands = getCommands();
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "> ",
  });

  rl.prompt();

  rl.on("line", (line: string) => {
    const words = cleanInput(line);
    if (words.length === 0) {
      rl.prompt();
      return;
    }

    const commandName = words[0];
    const cmd = commands[commandName];

    if (!cmd) {
      console.log(`Unknown command: "${commandName}"`);
      rl.prompt();
      return;
    }

    try {
      cmd.callback(commands);
    } catch (err) {
      console.log(err);
    }

    rl.prompt();
  });
}
