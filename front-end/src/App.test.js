import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the Cloud Dictionary heading and search controls', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /cloud dictionary/i })).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/search for a term/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /search/i })).toBeInTheDocument();
});
