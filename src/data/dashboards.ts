export interface Dashboard {
  id: string
  title: string
  description: string
  tool: 'Power BI' | 'Excel'
  fileUrl?: string       // omit if no source file is available yet — Download button is hidden
  fileLabel?: string
  screenshots: { label: string; src: string }[]
}

// Add a 3rd entry here when the next dashboard is ready — same shape as the ones below.
export const dashboards: Dashboard[] = [
  {
    id: 'samsung-supply-chain',
    title: 'Samsung Supply Chain Dashboard',
    description: 'Revenue, profit, and inventory tracking across categories and quarters — built with interactive filters and drill-downs.',
    tool: 'Power BI',
    fileUrl: `${import.meta.env.BASE_URL}dashboards/samsung-supply-chain-dashboard.pbix`,
    fileLabel: 'Download .pbix`,
    screenshots: [
      { label: 'Overview', src: `${import.meta.env.BASE_URL}dashboards/images/samsung-overview.png` },
      { label: 'Sales & Inventory', src: `${import.meta.env.BASE_URL}dashboards/images/samsung-sales-inventory.png` },
    ],
  },
  {
    id: 'spotify-music-trends',
    title: 'Spotify Music Trends & Song Analysis',
    description: 'Streaming trends, top artists and songs, and explicit-content breakdowns with a live artist search filter.',
    tool: 'Power BI',
    fileUrl: `${import.meta.env.BASE_URL}dashboards/spotify-music-dashboard.pbix`,
    fileLabel: 'Download .pbix`,
    screenshots: [
      { label: 'Cover', src: `${import.meta.env.BASE_URL}dashboards/images/spotify-cover.png` },
      { label: 'Overview', src: `${import.meta.env.BASE_URL}dashboards/images/spotify-overview.png` },
      { label: 'Song Analysis', src: `${import.meta.env.BASE_URL}dashboards/images/spotify-song-analysis.png` },
    ],
  },
]
