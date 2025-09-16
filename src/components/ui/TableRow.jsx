import { TableCell, TableRow } from '@/components/ui/table';

const ZebraTableRow = ({ data, index, className = "" }) => {
  return (
    <TableRow className={`${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} ${className}`}>
      {data.map((cell, cellIndex) => (
        <TableCell key={cellIndex} className="border border-gray-200">
          {cell}
        </TableCell>
      ))}
    </TableRow>
  );
};

export default ZebraTableRow;