import { BalldontlieAPI } from "@balldontlie/sdk";

const api = new BalldontlieAPI({ apiKey: "b29920c1-353e-4c0c-85bc-dd5e21cb128c" });

// Using async/await
async function getTeams() {
  try {
    const teams = await api.nba.getTeams();
    console.log(teams.data);
  } catch (error) {
    console.error(error);
  }
}

// Using promises
api.nba
  .getPlayers({ search: "wembanyama" })
  .then((response) => console.log(response.data))
  .catch((error) => console.error(error));