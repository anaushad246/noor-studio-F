export function getPublishHistoryList(publish, createdAt, updatedAt) {
  if (!publish) return [];

  return [
    { label: "Created At", value: createdAt ? new Date(createdAt).toLocaleString() : null },
    { label: "Updated At", value: updatedAt ? new Date(updatedAt).toLocaleString() : null },
    { label: "Published At", value: publish.publishedAt ? new Date(publish.publishedAt).toLocaleString() : null },
    { label: "Last Attempt At", value: publish.lastAttemptAt ? new Date(publish.lastAttemptAt).toLocaleString() : null },
    { label: "Publisher Node", value: publish.provider ? publish.provider.toUpperCase() : null },
    { label: "Attempts Count", value: publish.attempts > 0 ? publish.attempts : null },
    { label: "Provider Post ID", value: publish.providerPostId || null },
  ].filter(log => log.value !== null && log.value !== undefined && log.value !== "");
}
