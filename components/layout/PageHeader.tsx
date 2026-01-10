import { FC } from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

const PageHeader: FC<PageHeaderProps> = ({ title, subtitle, children }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6 flex justify-between items-center">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
        {subtitle && <p className="text-gray-600">{subtitle}</p>}
      </div>
      <div>
        {children}
      </div>
    </div>
  );
};

export default PageHeader;
