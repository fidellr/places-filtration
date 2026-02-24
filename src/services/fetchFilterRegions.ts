export async function loader() {
  const response = await fetch("/data/indonesia_regions.json");
  if (!response.ok) throw new Error("Failed to fetch region data");
  return response.json();
}
