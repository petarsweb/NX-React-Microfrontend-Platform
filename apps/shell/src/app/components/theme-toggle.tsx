import { Button } from '@platform/ui';
import { useTheme } from '../providers/theme-provider';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <Button onClick={toggleTheme} variant="ghost" size="sm">
      {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
    </Button>
  );
} 