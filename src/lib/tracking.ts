/**
 * Affiliate Tracking System (Simulated Backend)
 * Stores click data in localStorage
 */

export interface ClickRecord {
  dealId: string;
  dealName: string;
  timestamp: string;
  url: string;
}

const STORAGE_KEY = 'affiliate_clicks';

export const trackClick = (dealId: string, dealName: string, url: string) => {
  try {
    const records: ClickRecord[] = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    const newRecord: ClickRecord = {
      dealId,
      dealName,
      timestamp: new Date().toISOString(),
      url,
    };
    records.push(newRecord);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    console.log(`[Affiliate Track] Click recorded for: ${dealName}`, newRecord);
  } catch (error) {
    console.error('Failed to track click:', error);
  }
};

export const getClickStats = () => {
  try {
    const records: ClickRecord[] = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    const totalClicks = records.length;
    
    const dealPerformance: Record<string, number> = {};
    records.forEach(r => {
      dealPerformance[r.dealName] = (dealPerformance[r.dealName] || 0) + 1;
    });

    const topDeals = Object.entries(dealPerformance)
      .map(([name, clicks]) => ({ name, clicks }))
      .sort((a, b) => b.clicks - a.clicks);

    return {
      totalClicks,
      topDeals,
      records: records.slice(-50).reverse() // Last 50 records
    };
  } catch (error) {
    return { totalClicks: 0, topDeals: [], records: [] };
  }
};
