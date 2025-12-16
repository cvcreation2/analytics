import React from 'react';
import { Transaction } from '../types';
import { CheckCircle2, Clock, AlertCircle } from 'lucide-react';

interface TransactionTableProps {
  transactions: Transaction[];
}

const StatusIcon = ({ status }: { status: string }) => {
  switch (status) {
    case 'completed':
      return <CheckCircle2 size={16} className="text-emerald-400" />;
    case 'pending':
      return <Clock size={16} className="text-amber-400" />;
    case 'failed':
      return <AlertCircle size={16} className="text-red-400" />;
    default:
      return null;
  }
};

export const TransactionTable: React.FC<TransactionTableProps> = ({ transactions }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm text-slate-400">
        <thead className="bg-slate-800/50 text-slate-200 uppercase tracking-wider text-xs font-semibold">
          <tr>
            <th className="px-6 py-4 rounded-tl-lg">ID</th>
            <th className="px-6 py-4">Product</th>
            <th className="px-6 py-4">Category</th>
            <th className="px-6 py-4">Date</th>
            <th className="px-6 py-4">Amount</th>
            <th className="px-6 py-4 rounded-tr-lg">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {transactions.map((trx) => (
            <tr key={trx.id} className="hover:bg-slate-800/30 transition-colors">
              <td className="px-6 py-4 font-medium text-slate-300">{trx.id}</td>
              <td className="px-6 py-4 text-slate-100">{trx.product}</td>
              <td className="px-6 py-4">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700">
                  {trx.category}
                </span>
              </td>
              <td className="px-6 py-4">{trx.date}</td>
              <td className="px-6 py-4 text-emerald-400 font-medium">
                ${trx.amount.toFixed(2)}
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-2">
                  <StatusIcon status={trx.status} />
                  <span className="capitalize">{trx.status}</span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};