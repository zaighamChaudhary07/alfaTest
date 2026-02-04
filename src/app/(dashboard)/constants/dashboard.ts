import { AlertTriangle, Plane } from "lucide-react";

export const cashflowChartData = [
  { month: "Jan", monthFull: "January", year: 2029, income: 5500, expense: -4500 },
  { month: "Feb", monthFull: "February", year: 2029, income: 4000, expense: -6000 },
  { month: "Mar", monthFull: "March", year: 2029, income: 4500, expense: -5000 },
  { month: "Apr", monthFull: "April", year: 2029, income: 7000, expense: -3500 },
  { month: "May", monthFull: "May", year: 2029, income: 4500, expense: -5000 },
  { month: "Jun", monthFull: "June", year: 2029, income: 6000, expense: -4000 },
  { month: "Jul", monthFull: "July", year: 2029, income: 4000, expense: -5500 },
  { month: "Aug", monthFull: "August", year: 2029, income: 4500, expense: -4500 },
  { month: "Sep", monthFull: "September", year: 2029, income: 7000, expense: -3000 },
  { month: "Oct", monthFull: "October", year: 2029, income: 5000, expense: -4000 },
  { month: "Nov", monthFull: "November", year: 2029, income: 4000, expense: -6000 },
  { month: "Dec", monthFull: "December", year: 2029, income: 4500, expense: -4000 },
];

export const savingPlans = [
  { name: "Emergency Fund", amount: 5000, target: 10000, icon: AlertTriangle },
  { name: "Vacation Fund", amount: 4200, target: 8000, icon: Plane },
];

export const recentTransactions = [
  { title: "Electricity Bill", description: "Payments", date: "2028-03-01", time: "04:28:48", amount: 295.81, note: "Payment for monthly electricity bill", status: "Failed" as const },
  { title: "Weekly Groceries", description: "Shopping", date: "2028-03-01", time: "12:15:32", amount: 204.07, note: "Groceries shopping at local supermarket", status: "Completed" as const },
  { title: "Movie Night", description: "Entertainment", date: "2028-02-29", time: "20:45:12", amount: 97.84, note: "Groceries shopping at local supermarket", status: "Pending" as const },
  { title: "Medical Check-up", description: "Healthcare", date: "2028-02-29", time: "09:20:00", amount: 323.33, note: "Groceries shopping at local supermarket", status: "Pending" as const },
  { title: "Dinner at Italian Restaurant", description: "Dining Out", date: "2028-03-01", time: "19:30:45", amount: 226.25, note: "Payment for monthly electricity bill", status: "Pending" as const },
];

export const recentActivities = [
  { user: "Jamie Smith", action: "updated account settings", time: "16:05" },
  { user: "Alex Johnson", action: "logged in", time: "13:05" },
];
