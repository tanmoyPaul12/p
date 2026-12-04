import { readFileSync } from 'node:fs'
import { loadPortfolioData, type PortfolioData } from '../../app/src/data/content'
import { refreshSiteDocs } from '../../app/src/data/corpus'

const data = JSON.parse(readFileSync('app/public/data/portfolio.json', 'utf8')) as PortfolioData
await loadPortfolioData(data)
refreshSiteDocs()
