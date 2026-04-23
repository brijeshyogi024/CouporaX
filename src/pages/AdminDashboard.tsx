import Layout from "@/components/Layout";
import { useEffect, useState } from "react";
import { getClickStats } from "@/lib/tracking";
import { motion } from "framer-motion";
import { BarChart3, TrendingUp, MousePointerClick, Calendar, ArrowUpRight } from "lucide-react";
import Seo from "@/components/Seo";

interface ClickStats {
  totalClicks: number;
  topDeals: { name: string; clicks: number }[];
  records: { dealName: string; timestamp: string }[];
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<ClickStats | null>(null);

  useEffect(() => {
    setStats(getClickStats());
  }, []);

  if (!stats) return null;

  return (
    <Layout>
      <Seo title="Admin Dashboard — Affiliate Tracking" description="Monitor your affiliate deal performance and traffic growth." />
      
      <div className="container mx-auto px-4 py-12">
        <header className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div>
              <h1 className="text-4xl font-bold font-heading mb-2">Affiliate Dashboard</h1>
              <p className="text-muted-foreground text-lg">Performance insights for your travel deals</p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-primary/5 border border-primary/10 rounded-full text-primary font-medium text-sm">
              <Calendar className="w-4 h-4" />
              Real-time Tracking Active
            </div>
          </motion.div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-card border border-border p-8 rounded-3xl shadow-sm flex items-center gap-6"
          >
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center">
              <MousePointerClick className="w-8 h-8 text-emerald-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Total Clicks</p>
              <h2 className="text-4xl font-bold">{stats.totalClicks}</h2>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-card border border-border p-8 rounded-3xl shadow-sm flex items-center gap-6"
          >
            <div className="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center">
              <TrendingUp className="w-8 h-8 text-blue-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Active Deals</p>
              <h2 className="text-4xl font-bold">{stats.topDeals.length}</h2>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-card border border-border p-8 rounded-3xl shadow-sm flex items-center gap-6"
          >
            <div className="w-16 h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center">
              <BarChart3 className="w-8 h-8 text-purple-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Top Perfomer</p>
              <h2 className="text-xl font-bold truncate max-w-[150px]">
                {stats.topDeals[0]?.name || "N/A"}
              </h2>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Performing Deals */}
          <motion.section
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm"
          >
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h3 className="text-xl font-bold">Top Performing Deals</h3>
              <ArrowUpRight className="w-5 h-5 text-muted-foreground" />
            </div>
            <div className="p-6">
              {stats.topDeals.length > 0 ? (
                <div className="space-y-6">
                  {stats.topDeals.map((deal, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center font-bold text-sm">
                        #{i + 1}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold">{deal.name}</p>
                        <div className="w-full h-2 bg-secondary rounded-full mt-2 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${(deal.clicks / stats.totalClicks) * 100}%` }}
                            className="h-full bg-primary"
                          />
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">{deal.clicks}</p>
                        <p className="text-xs text-muted-foreground">Clicks</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-10">No data available yet.</p>
              )}
            </div>
          </motion.section>

          {/* Recent Clicks */}
          <motion.section
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm"
          >
            <div className="p-6 border-b border-border">
              <h3 className="text-xl font-bold">Recent Activity</h3>
            </div>
            <div className="divide-y divide-border overflow-x-auto">
              {stats.records.length > 0 ? (
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-muted/50 text-xs font-bold uppercase tracking-wider">
                      <th className="px-6 py-4">Deal</th>
                      <th className="px-6 py-4">Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.records.map((record, i) => (
                      <tr key={i} className="hover:bg-muted/30 transition-colors">
                        <td className="px-6 py-4">
                          <p className="font-medium text-sm">{record.dealName}</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-xs text-muted-foreground">
                            {new Date(record.timestamp).toLocaleString()}
                          </p>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="text-center text-muted-foreground py-20">Waiting for first click...</p>
              )}
            </div>
          </motion.section>
        </div>
      </div>
    </Layout>
  );
}
