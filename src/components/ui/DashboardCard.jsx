import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const DashboardCard = ({ titulo, children, className = "" }) => {
  return (
    <Card className={`border border-gray-200 shadow-sm ${className}`}>
      <CardHeader className="bg-gray-100 border-b border-gray-200">
        <CardTitle className="text-lg">{titulo}</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="p-4">
          {children}
        </div>
      </CardContent>
    </Card>
  );
};

export default DashboardCard;