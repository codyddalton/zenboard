export function createNote(content = "", tags = [], order = Date.now()) {
  return {
    id: crypto.randomUUID(),
    content,
    tags,
    createdAt: Date.now(),
    order,
    pinned: false,
  };
}
