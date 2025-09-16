import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, Search } from 'lucide-react';

const SearchInput = ({ 
  label, 
  placeholder, 
  onSearch, 
  loading = false,
  type = "text",
  className = "" 
}) => {
  const [value, setValue] = useState('');

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      onSearch(value);
    }
  };

  return (
    <div className={`flex gap-2 items-end ${className}`}>
      <div className="flex-1">
        {label && <Label htmlFor="search-input" className="text-gray-700">{label}</Label>}
        <Input
          id="search-input"
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          className="mt-1"
        />
      </div>
      <Button 
        onClick={() => onSearch(value)}
        disabled={loading}
        className="h-10"
        type="button"
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Search className="h-4 w-4" />
        )}
      </Button>
    </div>
  );
};

export default SearchInput;