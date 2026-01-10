import { FC } from 'react';
import PayrollStatCard from './PayrollStatCard';
import { DollarSign, Landmark, Receipt } from 'lucide-react';

const PayrollSummary: FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      <PayrollStatCard title="Total Payroll" value="$125,430" icon={DollarSign} />
      <PayrollStatCard title="Taxes" value="$25,086" icon={Receipt} />
      <PayrollStatCard title="Net Pay" value="$100,344" icon={Landmark} />
    </div>
  );
};

export default PayrollSummary;
