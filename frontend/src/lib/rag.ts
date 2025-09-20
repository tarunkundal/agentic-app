export async function fetchSnippets(query: string) {
    const res = await fetch("http://localhost:3001/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
    });
    const data = await res.json();
    return data.snippets; // array of strings
}
