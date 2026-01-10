import { FC, ReactNode } from 'react';

interface TableColumn<T> {
  header: string;
  accessor: keyof T;
  cell?: (value: T[keyof T]) => ReactNode;
}

interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  title?: string;
}

const Table: FC<TableProps<any>> = ({ columns, data, title }) => {
  return (
    <div className="bg-white rounded-lg shadow-md">
      {title && <h3 className="text-xl font-bold text-gray-900 p-6 pb-0">{title}</h3>}
      <div className="p-6">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              {columns.map((column, index) => (
                <th key={index} className="text-left py-3 px-4 text-gray-800">
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, rowIndex) => (
              <tr key={rowIndex} className="border-b last:border-0 hover:bg-gray-50">
                {columns.map((column, colIndex) => (
                  <td key={colIndex} className="py-3 px-4 text-gray-800">
                    {column.cell ? column.cell(row[column.accessor]) : row[column.accessor]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;
