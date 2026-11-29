const pullRequestsFor = (timeline: any[], eventType: string) =>
  timeline
    .filter((event: any) => event?.event === eventType)
    .filter((event: any) => event?.source?.issue?.pull_request)
    .map((event: any) => event.source.issue)

const dedupeByUrl = (prs: any[]) => {
  const seen = new Set<string>()
  return prs.filter((pr: any) => {
    const key = pr?.html_url || pr?.pull_request?.html_url || String(pr?.id)
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

/**
 * PRs linked to an issue, from its GitHub timeline.
 *
 * Connected PRs (sidebar link / closing keyword) win; otherwise fall back to PRs that
 * mention the issue ("solves #1", "fixes #1", plain "#1"), which show up as
 * `cross-referenced` events. Shared by every bounty flow so they agree on what
 * "the PR that solved this issue" is.
 */
export const extractLinkedPullRequests = (timeline: any[] | null | undefined): any[] => {
  const events = Array.isArray(timeline) ? timeline : []
  const connected = pullRequestsFor(events, 'connected')
  return dedupeByUrl(connected.length > 0 ? connected : pullRequestsFor(events, 'cross-referenced'))
}
