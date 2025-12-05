import { Clock, Plus, Calendar, TrendingUp, PieChart as PieChartIcon } from 'lucide-react';
import { useState } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface TimeEntry {
  id: string;
  activity: string;
  category: string;
  hours: number;
  date: string;
  description?: string;
}

const categories = [
  'Work',
  'Learning',
  'Exercise',
  'Social',
  'Entertainment',
  'Sleep',
  'Meals',
  'Commute',
  'Other',
];

const categoryColors: { [key: string]: string } = {
  Work: '#3b82f6',
  Learning: '#8b5cf6',
  Exercise: '#10b981',
  Social: '#f59e0b',
  Entertainment: '#ec4899',
  Sleep: '#6366f1',
  Meals: '#14b8a6',
  Commute: '#ef4444',
  Other: '#6b7280',
};

// Mock data for demonstration
const initialEntries: TimeEntry[] = [
  {
    id: '1',
    activity: 'Frontend Development',
    category: 'Work',
    hours: 6,
    date: '2024-12-01',
    description: 'Building React components',
  },
  {
    id: '2',
    activity: 'React Tutorial',
    category: 'Learning',
    hours: 2,
    date: '2024-12-01',
    description: 'Advanced hooks patterns',
  },
  {
    id: '3',
    activity: 'Gym Workout',
    category: 'Exercise',
    hours: 1.5,
    date: '2024-12-01',
  },
  {
    id: '4',
    activity: 'Sleep',
    category: 'Sleep',
    hours: 8,
    date: '2024-12-01',
  },
  {
    id: '5',
    activity: 'Netflix',
    category: 'Entertainment',
    hours: 2,
    date: '2024-12-01',
  },
  {
    id: '6',
    activity: 'Meeting with Client',
    category: 'Work',
    hours: 2,
    date: '2024-12-02',
  },
  {
    id: '7',
    activity: 'TypeScript Course',
    category: 'Learning',
    hours: 3,
    date: '2024-12-02',
  },
  {
    id: '8',
    activity: 'Dinner with Friends',
    category: 'Social',
    hours: 3,
    date: '2024-12-02',
  },
];

export function TimeManagement() {
  const [entries, setEntries] = useState<TimeEntry[]>(initialEntries);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newEntry, setNewEntry] = useState<Partial<TimeEntry>>({
    activity: '',
    category: 'Work',
    hours: 0,
    date: new Date().toISOString().split('T')[0],
    description: '',
  });

  const handleAddEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (newEntry.activity && newEntry.hours && newEntry.hours > 0) {
      const entry: TimeEntry = {
        id: Date.now().toString(),
        activity: newEntry.activity,
        category: newEntry.category || 'Other',
        hours: newEntry.hours,
        date: newEntry.date || new Date().toISOString().split('T')[0],
        description: newEntry.description,
      };
      setEntries([entry, ...entries]);
      setNewEntry({
        activity: '',
        category: 'Work',
        hours: 0,
        date: new Date().toISOString().split('T')[0],
        description: '',
      });
      setShowAddForm(false);
    }
  };

  // Calculate statistics
  const categoryTotals = entries.reduce((acc, entry) => {
    acc[entry.category] = (acc[entry.category] || 0) + entry.hours;
    return acc;
  }, {} as { [key: string]: number });

  const pieData = Object.entries(categoryTotals).map(([name, value]) => ({
    name,
    value: parseFloat(value.toFixed(1)),
  }));

  const totalHours = entries.reduce((sum, entry) => sum + entry.hours, 0);

  // Daily breakdown for bar chart (last 7 days)
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - i);
    return date.toISOString().split('T')[0];
  }).reverse();

  const dailyData = last7Days.map((date) => {
    const dayEntries = entries.filter((entry) => entry.date === date);
    const categoryBreakdown = dayEntries.reduce((acc, entry) => {
      acc[entry.category] = (acc[entry.category] || 0) + entry.hours;
      return acc;
    }, {} as { [key: string]: number });

    return {
      date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      ...categoryBreakdown,
    };
  });

  const topCategories = Object.entries(categoryTotals)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg shadow-sm p-8">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-gray-900 mb-2">Time Management</h1>
            <p className="text-gray-600">
              Track and analyze how you spend your time to improve productivity and work-life balance.
            </p>
          </div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center gap-2 px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
          >
            <Plus size={20} />
            Add Entry
          </button>
        </div>
      </div>

      {/* Add Entry Form */}
      {showAddForm && (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-gray-900 mb-4">Add Time Entry</h2>
          <form onSubmit={handleAddEntry} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="activity" className="block text-gray-700 mb-2">
                  Activity
                </label>
                <input
                  type="text"
                  id="activity"
                  value={newEntry.activity}
                  onChange={(e) => setNewEntry({ ...newEntry, activity: e.target.value })}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="What did you do?"
                />
              </div>

              <div>
                <label htmlFor="category" className="block text-gray-700 mb-2">
                  Category
                </label>
                <select
                  id="category"
                  value={newEntry.category}
                  onChange={(e) => setNewEntry({ ...newEntry, category: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="hours" className="block text-gray-700 mb-2">
                  Hours
                </label>
                <input
                  type="number"
                  id="hours"
                  step="0.5"
                  min="0.5"
                  max="24"
                  value={newEntry.hours || ''}
                  onChange={(e) => setNewEntry({ ...newEntry, hours: parseFloat(e.target.value) })}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                />
              </div>

              <div>
                <label htmlFor="date" className="block text-gray-700 mb-2">
                  Date
                </label>
                <input
                  type="date"
                  id="date"
                  value={newEntry.date}
                  onChange={(e) => setNewEntry({ ...newEntry, date: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label htmlFor="description" className="block text-gray-700 mb-2">
                Description (Optional)
              </label>
              <input
                type="text"
                id="description"
                value={newEntry.description}
                onChange={(e) => setNewEntry({ ...newEntry, description: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Additional details..."
              />
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="px-6 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
              >
                Add Entry
              </button>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Statistics Overview */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Clock className="text-blue-600" size={24} />
            </div>
            <h3 className="text-gray-900">Total Hours Tracked</h3>
          </div>
          <p className="text-gray-900 ml-11">{totalHours.toFixed(1)} hours</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-green-100 rounded-lg">
              <TrendingUp className="text-green-600" size={24} />
            </div>
            <h3 className="text-gray-900">Total Entries</h3>
          </div>
          <p className="text-gray-900 ml-11">{entries.length} entries</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-purple-100 rounded-lg">
              <PieChartIcon className="text-purple-600" size={24} />
            </div>
            <h3 className="text-gray-900">Categories</h3>
          </div>
          <p className="text-gray-900 ml-11">{Object.keys(categoryTotals).length} active</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Pie Chart */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-gray-900 mb-4">Time Distribution by Category</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry) => (
                  <Cell key={`cell-${entry.name}`} fill={categoryColors[entry.name] || '#6b7280'} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Top Categories */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-gray-900 mb-4">Top 5 Categories</h2>
          <div className="space-y-4">
            {topCategories.map(([category, hours], index) => {
              const percentage = (hours / totalHours) * 100;
              return (
                <div key={category}>
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-700">{category}</span>
                    <span className="text-gray-900">
                      {hours.toFixed(1)}h ({percentage.toFixed(0)}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: categoryColors[category] || '#6b7280',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Daily Activity Chart */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-gray-900 mb-4">Daily Activity (Last 7 Days)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={dailyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis label={{ value: 'Hours', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Legend />
            {categories.map((category) => (
              <Bar
                key={category}
                dataKey={category}
                stackId="a"
                fill={categoryColors[category] || '#6b7280'}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Entries */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-gray-900 mb-4">Recent Entries</h2>
        <div className="space-y-3">
          {entries.slice(0, 10).map((entry) => (
            <div
              key={entry.id}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: categoryColors[entry.category] || '#6b7280' }}
                  />
                  <h4 className="text-gray-900">{entry.activity}</h4>
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-sm">
                    {entry.category}
                  </span>
                </div>
                {entry.description && (
                  <p className="text-gray-600 text-sm ml-6">{entry.description}</p>
                )}
              </div>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar size={16} />
                  <span>{new Date(entry.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-900">
                  <Clock size={16} />
                  <span>{entry.hours}h</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <p className="text-gray-700">
          💡 <span>Tip:</span> Track your time consistently to identify patterns and optimize your schedule. 
          Use Supabase to persist your time entries across devices and generate long-term insights.
        </p>
      </div>
    </div>
  );
}