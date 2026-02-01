"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { User, LogOut, Calendar, Ticket } from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const userData = localStorage.getItem("meraz_user");
    if (!userData) {
      router.push("/auth");
    } else {
      setUser(JSON.parse(userData));
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("meraz_user");
    router.push("/");
  };

  if (!user) return null;

  const registeredEvents = [
    { id: "robowars", name: "RoboWars", date: "2025-03-16", status: "confirmed" },
    { id: "ai-hackathon", name: "Code Forge: AI Edition", date: "2025-03-14", status: "confirmed" },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-morphism rounded-2xl p-8 border border-cyber-500/20 mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-molten-500 to-cyber-500 rounded-full flex items-center justify-center">
                <User className="w-8 h-8" />
              </div>
              <div>
                <h1 className="font-orbitron text-3xl font-bold">{user.name}</h1>
                <p className="text-gray-400">{user.email}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-steel-700 hover:bg-steel-600 rounded-lg"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <StatCard icon={<Ticket />} value="2" label="Events Registered" />
            <StatCard icon={<Calendar />} value="3" label="Days to Go" />
            <StatCard icon={<User />} value="Elite" label="Member Tier" />
          </div>
        </motion.div>

        <h2 className="font-orbitron text-3xl font-bold mb-6 molten-text">Registered Events</h2>
        <div className="space-y-4">
          {registeredEvents.map((event) => (
            <motion.div
              key={event.id}
              whileHover={{ x: 10 }}
              className="glass-morphism rounded-xl p-6 border border-cyber-500/20 hover:border-molten-500 transition-all"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-orbitron text-xl font-bold mb-1">{event.name}</h3>
                  <p className="text-gray-400 text-sm">
                    {new Date(event.date).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <div className="bg-green-500/20 px-4 py-2 rounded-full">
                  <span className="text-green-500 text-sm font-semibold uppercase">{event.status}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="glass-morphism rounded-lg p-4 border border-cyber-500/20 text-center">
      <div className="text-molten-500 mb-2 flex justify-center">{icon}</div>
      <div className="font-orbitron text-2xl font-bold mb-1">{value}</div>
      <div className="text-sm text-gray-400 uppercase">{label}</div>
    </div>
  );
}
