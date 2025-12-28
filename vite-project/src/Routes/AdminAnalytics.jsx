import React, { useMemo } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#FFB200", "#007BFF", "#2ECC71"]; 
// Pending, In Progress, Resolved colors

const AdminAnalytics = ({ issues }) => {
  
  // 📊 Count stage data
  const issueStats = useMemo(() => {
    const stats = {
      Pending: 0,
      "In Progress": 0,
      Resolved: 0
    };

    issues.forEach((item) => {
      if (stats[item.stage] !== undefined) {
        stats[item.stage]++;
      }
    });

    return [
      { name: "Pending", value: stats.Pending },
      { name: "In Progress", value: stats["In Progress"] },
      { name: "Resolved", value: stats.Resolved }
    ];
  }, [issues]);


  return (
    <div className="chart-card">
      <h4>Issue Status Distribution</h4>
      
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={issueStats}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={90}
            label
          >
            {issueStats.map((entry, index) => (
              <Cell key={index} fill={COLORS[index]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AdminAnalytics;
