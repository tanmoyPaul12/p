// Fetches LeetCode solved counts for `tp01` and updates the `DSA` entry in portfolio.json.
// Run manually via `node scripts/update-leetcode.mjs` or on a schedule in .github/workflows/leetcode.yml.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'

const USERNAME = process.env.LEETCODE_USERNAME || 'tp01'
const PORTFOLIO_FILES = ['app/public/data/portfolio.json', 'data/portfolio.json']

const query = `
  query userProblemsSolved($username: String!) {
    matchedUser(username: $username) {
      submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
        }
      }
    }
  }
`

const res = await fetch('https://leetcode.com/graphql', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Referer: `https://leetcode.com/u/${USERNAME}/`,
  },
  body: JSON.stringify({ query, variables: { username: USERNAME } }),
})

if (!res.ok) {
  throw new Error(`LeetCode GraphQL returned ${res.status} ${res.statusText}`)
}

const payload = await res.json()
const stats = payload?.data?.matchedUser?.submitStatsGlobal?.acSubmissionNum
if (!Array.isArray(stats)) {
  throw new Error(`Unexpected LeetCode response for ${USERNAME}: ${JSON.stringify(payload)}`)
}

const byDiff = Object.fromEntries(stats.map(s => [s.difficulty, s.count]))
const total = byDiff.All ?? 0
const easy = byDiff.Easy ?? 0
const medium = byDiff.Medium ?? 0
const hard = byDiff.Hard ?? 0

const text = `Solved ${total} problems on LeetCode (@${USERNAME}) — ${easy} Easy · ${medium} Medium · ${hard} Hard.`

for (const file of PORTFOLIO_FILES) {
  if (!existsSync(file)) continue
  const data = JSON.parse(readFileSync(file, 'utf8'))
  if (!Array.isArray(data.now)) data.now = []
  const idx = data.now.findIndex(item => item.label === 'DSA')
  if (idx >= 0) {
    data.now[idx].text = text
  } else {
    data.now.push({ label: 'DSA', text })
  }
  writeFileSync(file, JSON.stringify(data, null, 2) + '\n')
  console.log(`Updated ${file}: ${text}`)
}
