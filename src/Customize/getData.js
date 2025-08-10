export async function getData() {
  const response = await fetch("https://static.morisrealm.rip/data.json");
  return (await response.json()).data;
}
