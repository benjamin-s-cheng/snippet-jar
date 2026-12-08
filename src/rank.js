const STOP = new Set(["the", "a", "an", "to", "of", "and", "in", "on", "for", "when", "did", "i"]);

export function tokens(text) {
  return (String(text || "").toLowerCase().match(/[a-z0-9']+/g) || []).filter((word) => !STOP.has(word));
}

export function chunkMarkdown(text, source) {
  const chunks = [];
  let heading = "(top)";
  let buf = [];
  const flush = () => {
    const body = buf.join("\n").trim();
    if (!body) return;
    chunks.push({ id: `${source}#${chunks.length}`, source, heading, body });
  };
  for (const line of String(text || "").split(/\r?\n/)) {
    if (line.startsWith("#")) {
      flush();
      buf = [];
      heading = line.replace(/^#+\s*/, "") || "(heading)";
    } else {
      buf.push(line);
    }
  }
  flush();
  return chunks;
}

export function rank(query, chunks, k = 3) {
  const wanted = new Set(tokens(query));
  if (!wanted.size) return [];
  return chunks
    .map((chunk) => {
      const have = new Set(tokens(`${chunk.heading} ${chunk.body}`));
      let overlap = 0;
      for (const word of wanted) if (have.has(word)) overlap += 1;
      return { ...chunk, score: overlap / wanted.size };
    })
    .filter((chunk) => chunk.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
}

export function answer(query, chunks) {
  const hits = rank(query, chunks);
  if (!hits.length) return { answer: "I don't have a note for that.", sources: [] };
  const sentence = hits[0].body.split(/(?<=[.!?])\s+/)[0];
  return { answer: sentence, sources: hits.map((hit) => hit.source) };
}
