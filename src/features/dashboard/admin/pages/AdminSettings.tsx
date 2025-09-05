import React from 'react';
import { Layout } from '@/components/layout';
import { StatCard } from '@/components/common';
import { Settings, Users, DollarSign, Activity } from 'lucide-react';

const AdminSettings: React.FC = () => {
  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Admin Settings</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard 
            title="Total Users"
            value="1,234"
            change="+12% from last month"
            changeType="positive"
            icon={Users}
          />
          <StatCard 
            title="Revenue"
            value="$50,234"
            change="+8% from last month"
            changeType="positive"
            icon={DollarSign}
          />
          <StatCard 
            title="Active Sessions"
            value="456"
            change="-3% from last hour"
            changeType="negative"
            icon={Activity}
          />
          <StatCard 
            title="System Status"
            value="Healthy"
            icon={Settings}
          />
        </div>
      </div>
    </Layout>
  );
};

export default AdminSettings;
