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
    fileUrl: '/dashboards/samsung-supply-chain-dashboard.pbix',
    fileLabel: 'Download .pbix',
    screenshots: [
      { label: 'Overview', src: '/dashboards/images/samsung-overview.png' },
      { label: 'Sales & Inventory', src: '/dashboards/images/samsung-sales-inventory.png' },
    ],
  },
  {
    id: 'spotify-music-trends',
    title: 'Spotify Music Trends & Song Analysis',
    description: 'Streaming trends, top artists and songs, and explicit-content breakdowns with a live artist search filter.',
    tool: 'Power BI',
    fileUrl: '/dashboards/spotify-music-dashboard.pbix',
    fileLabel: 'Download .pbix',
    screenshots: [
      { label: 'Cover', src: '/dashboards/images/spotify-cover.png' },
      { label: 'Overview', src: '/dashboards/images/spotify-overview.png' },
      { label: 'Song Analysis', src: '/dashboards/images/spotify-song-analysis.png' },
    ],
  },
  {
    id: 'zomato-analytics',
    title: 'Zomato Sales & Restaurant Analytics',
    description: 'Sales performance, restaurant and cuisine ratings, and a geographic map view across cities — with city, year, and cuisine filters.',
    tool: 'Power BI',
    fileUrl: '/dashboards/zomato-analytics-dashboard.pbix',
    fileLabel: 'Download .pbix',
    screenshots: [
      { label: 'Cover', src: '/dashboards/images/zomato-cover.png' },
      { label: 'Sales Analysis', src: '/dashboards/images/zomato-sales-analysis.png' },
      { label: 'User & Restaurant Insights', src: '/dashboards/images/zomato-user-restaurant-insights.png' },
      { label: 'Map View', src: '/dashboards/images/zomato-map-view.png' },
    ],
  },
]
