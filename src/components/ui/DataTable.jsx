import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';

const DataTable = ({ headers, children, className = "" }) => {
  return (
    <Table className={`border border-gray-200 ${className}`}>
      <TableHeader>
        <TableRow className="bg-gray-50 hover:bg-gray-50">
          {headers.map((header, index) => (
            <TableHead key={index} className="border border-gray-200 font-medium">
              {header}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {children}
      </TableBody>
    </Table>
  );
};

export default DataTable;