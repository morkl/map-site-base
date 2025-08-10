export async function getData() {
  const response = await fetch("https://morisrealm.rip/data.json");
  return (await response.json()).data;
}
