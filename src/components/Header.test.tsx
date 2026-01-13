import { render, screen, cleanup } from '@testing-library/react';
import { usePathname } from 'next/navigation';
import Header from './Header';

jest.mock('next/navigation', () => ({
  usePathname: jest.fn(),
  useRouter: jest.fn(),
  useSearchParams: jest.fn(),
}));

jest.mock('next/link', () => {
  const MockLink = ({ children, href, className, ...props }: { 
    children: React.ReactNode; 
    href: string;
    className?: string;
    [key: string]: unknown;
  }) => {
    return <a href={href} className={className} {...props}>{children}</a>;
  };
  MockLink.displayName = 'MockLink';
  return MockLink;
});

describe('Header', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  it('renderiza el logo MyPortfolio', () => {
    (usePathname as jest.Mock).mockReturnValue('/');
    render(<Header />);
    
    expect(screen.getByText('MyPortfolio')).toBeInTheDocument();
  });

  it('renderiza todos los links de navegación', () => {
    (usePathname as jest.Mock).mockReturnValue('/');
    render(<Header />);
    
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByText('Blog')).toBeInTheDocument();
  });

  it('marca como activo el link Home cuando pathname es "/"', () => {
    (usePathname as jest.Mock).mockReturnValue('/');
    render(<Header />);
    
    const homeLink = screen.getByText('Home');
    expect(homeLink).toHaveClass('text-blue-600', 'font-semibold');
  });

  it('marca como activo el link About cuando pathname es "/about"', () => {
    (usePathname as jest.Mock).mockReturnValue('/about');
    render(<Header />);
    
    const aboutLink = screen.getByText('About');
    expect(aboutLink).toHaveClass('text-blue-600', 'font-semibold');
  });

  it('marca como activo el link Blog cuando pathname es "/blog"', () => {
    (usePathname as jest.Mock).mockReturnValue('/blog');
    render(<Header />);
    
    const blogLink = screen.getByText('Blog');
    expect(blogLink).toHaveClass('text-blue-600', 'font-semibold');
  });

  it('marca como activo el link Blog cuando pathname es una subruta de blog', () => {
    (usePathname as jest.Mock).mockReturnValue('/blog/1');
    render(<Header />);
    
    const blogLink = screen.getByText('Blog');
    expect(blogLink).toHaveClass('text-blue-600', 'font-semibold');
  });

  it('no marca como activo el link Home cuando pathname no es "/"', () => {
    (usePathname as jest.Mock).mockReturnValue('/about');
    render(<Header />);
    
    const homeLink = screen.getByText('Home');
    expect(homeLink).not.toHaveClass('text-blue-600');
    expect(homeLink).toHaveClass('text-gray-700');
  });

  it('aplica las clases de transición correctamente', () => {
    (usePathname as jest.Mock).mockReturnValue('/');
    render(<Header />);
    
    const homeLink = screen.getByText('Home');
    expect(homeLink).toHaveClass('transition-colors');
  });

  it('los links tienen los href correctos', () => {
    (usePathname as jest.Mock).mockReturnValue('/');
    render(<Header />);
    
    const homeLink = screen.getByText('Home').closest('a');
    const aboutLink = screen.getByText('About').closest('a');
    const blogLink = screen.getByText('Blog').closest('a');
    
    expect(homeLink).not.toBeNull();
    expect(aboutLink).not.toBeNull();
    expect(blogLink).not.toBeNull();
    
    expect(homeLink).toHaveAttribute('href', '/');
    expect(aboutLink).toHaveAttribute('href', '/about');
    expect(blogLink).toHaveAttribute('href', '/blog');
  });
});
