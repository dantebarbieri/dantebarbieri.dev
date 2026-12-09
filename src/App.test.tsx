import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import App from './App';

const renderAt = (path: string) => {
  window.history.pushState({}, '', path);
  return render(<App />);
};

describe('App routes', () => {
  afterEach(() => {
    cleanup();
    window.history.pushState({}, '', '/');
  });

  it('renders the home page without the navbar', () => {
    renderAt('/');
    expect(screen.getByRole('heading', { name: 'Dante Barbieri' })).toBeInTheDocument();
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
  });

  it('renders the about page with the navbar', () => {
    renderAt('/about');
    expect(screen.getByRole('heading', { name: 'About Me' })).toBeInTheDocument();
    expect(screen.getByRole('navigation')).toBeInTheDocument();
  });

  it('renders the work page', () => {
    renderAt('/work');
    expect(screen.getByRole('heading', { name: 'Explore My Work' })).toBeInTheDocument();
  });

  it('redirects unknown paths to the home page', () => {
    renderAt('/does/not/exist');
    expect(window.location.pathname).toBe('/');
    expect(screen.getByRole('heading', { name: 'Dante Barbieri' })).toBeInTheDocument();
  });
});
