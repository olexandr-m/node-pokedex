import { createInterface, type Interface } from "readline";
import { getCommands } from "./commands/command.js";
import { PokeAPI, type Pokemon } from "./pokeapi/pokeapi.js";

export type State = {
  readline: Interface;
  commands: Record<string, CLICommand>;
  pokeapi: PokeAPI;
  nextLocationsURL: string | null;
  prevLocationsURL: string | null;
  pokedex: Record<string, Pokemon>;
};

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export function initState(cacheInterval: number = 300_000): State {
  const commands = getCommands();
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  return {
    readline: rl,
    commands,
    pokeapi: new PokeAPI(cacheInterval),
    nextLocationsURL: null,
    prevLocationsURL: null,
    pokedex: {},
  };
}
