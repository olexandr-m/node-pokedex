import type { State } from "../state.js";

export async function commandMapb(state: State) {
  const locations = await state.pokeapi.fetchLocations(state.prevLocationsURL ?? undefined);

  state.nextLocationsURL = locations.next;
  state.prevLocationsURL = locations.previous;

  for (const loc of locations.results) {
    console.log(loc.name);
  }
}
