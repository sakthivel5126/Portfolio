export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  try {
    const response = await fetch('https://leetcode.com/graphql/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ query: 'query PortfolioStats($username: String!) { matchedUser(username: $username) { submitStatsGlobal { acSubmissionNum { difficulty count } } } }', variables: { username: 'Sakthivel_5' } }),
      signal: AbortSignal.timeout(7000),
    });
    if (!response.ok) throw new Error('Unavailable');
    const data = await response.json();
    const counts = data?.data?.matchedUser?.submitStatsGlobal?.acSubmissionNum;
    const solved = counts?.find(item => item.difficulty === 'All')?.count;
    const medium = counts?.find(item => item.difficulty === 'Medium')?.count;
    if (!Number.isFinite(solved) || !Number.isFinite(medium)) throw new Error('Missing statistics');
    res.setHeader('Cache-Control', 's-maxage=900, stale-while-revalidate=3600');
    return res.status(200).json({solved, medium});
  } catch {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(503).json({error:'Profile statistics temporarily unavailable'});
  }
}
