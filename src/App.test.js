import { render, screen } from '@testing-library/react';
import App from './App';

test('renders site title', () => {
  render(<App />);
  const linkElement = screen.getByRole('heading', { name: '북한산 포럼', level: 1 });
  expect(linkElement).toBeInTheDocument();
});
