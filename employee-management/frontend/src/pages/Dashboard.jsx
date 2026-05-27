import { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, Briefcase, TrendingUp } from 'lucide-react';
import EmployeeList from '../components/EmployeeList';
import EmployeeForm from '../components/EmployeeForm';

export default function Dashboard({ token }) {
  const [employees, setEmployees] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Dashboard stats
  const totalEmployees = employees.length;
  const departments = [...new Set(employees.map(e => e.department))].length;
  const avgSalary = employees.length 
    ? Math.round(employees.reduce((acc, curr) => acc + curr.salary, 0) / employees.length) 
    : 0;

  const fetchEmployees = async () => {
    try {
      const res = await axios.get('http://localhost:5050/api/employees', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setEmployees(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, [token]);

  const handleEdit = (employee) => {
    setEditingEmployee(employee);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setEditingEmployee(null);
    setIsFormOpen(false);
  };

  const StatCard = ({ title, value, icon: Icon, color }) => (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center space-x-4 transition-colors">
      <div className={`p-4 rounded-xl ${color}`}>
        <Icon className="w-8 h-8 text-white" />
      </div>
      <div>
        <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">{title}</h3>
        <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
      </div>
    </div>
  );

  return (
    <div className="py-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
          <p className="text-gray-500 dark:text-gray-400">Manage your employees efficiently</p>
        </div>
        <button
          onClick={() => setIsFormOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors shadow-sm flex items-center"
        >
          <Users className="w-5 h-5 mr-2" />
          Add Employee
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Employees" value={totalEmployees} icon={Users} color="bg-blue-500" />
        <StatCard title="Departments" value={departments} icon={Briefcase} color="bg-purple-500" />
        <StatCard title="Average Salary" value={`$${avgSalary.toLocaleString()}`} icon={TrendingUp} color="bg-green-500" />
      </div>

      {isFormOpen && (
        <EmployeeForm 
          token={token} 
          onClose={handleCloseForm} 
          refreshData={fetchEmployees}
          employeeToEdit={editingEmployee}
        />
      )}

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden transition-colors">
        {loading ? (
          <div className="p-8 text-center text-gray-500 dark:text-gray-400">Loading...</div>
        ) : (
          <EmployeeList 
            employees={employees} 
            token={token} 
            refreshData={fetchEmployees}
            onEdit={handleEdit}
          />
        )}
      </div>
    </div>
  );
}
