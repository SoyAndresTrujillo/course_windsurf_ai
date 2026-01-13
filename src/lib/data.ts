import { BlogPost, Project, Talk, RelatedPost } from "@/types";

export const mockPosts: BlogPost[] = [
  {
    id: 1,
    title: "Getting Started with Next.js 15",
    summary:
      "Learn the basics of Next.js 15 and its new features for building modern web applications.",
    thumbnail: "/placeholder-1.jpg",
  },
  {
    id: 2,
    title: "TypeScript Best Practices",
    summary:
      "Discover essential TypeScript patterns and practices for scalable applications.",
    thumbnail: "/placeholder-2.jpg",
  },
  {
    id: 3,
    title: "Tailwind CSS Tips & Tricks",
    summary:
      "Master Tailwind CSS with these practical tips for efficient styling.",
    thumbnail: "/placeholder-3.jpg",
  },
  {
    id: 4,
    title: "React Performance Optimization",
    summary:
      "Improve your React app performance with these proven optimization techniques.",
    thumbnail: "/placeholder-4.jpg",
  },
  {
    id: 5,
    title: "Building Scalable APIs",
    summary: "Best practices for designing and building scalable REST APIs.",
    thumbnail: "/placeholder-5.jpg",
  },
  {
    id: 6,
    title: "Modern CSS Layout Techniques",
    summary: "Explore modern CSS layout methods including Grid and Flexbox.",
    thumbnail: "/placeholder-6.jpg",
  },
];

export const mockProjects: Project[] = [
  {
    id: 1,
    title: "E-commerce Platform",
    image: "/project-1.jpg",
  },
  {
    id: 2,
    title: "Task Management App",
    image: "/project-2.jpg",
  },
  {
    id: 3,
    title: "Social Media Dashboard",
    image: "/project-3.jpg",
  },
  {
    id: 4,
    title: "Weather Forecast App",
    image: "/project-4.jpg",
  },
];

export const mockTalks: Talk[] = [
  {
    id: 1,
    title: "Building Scalable Web Applications",
    summary:
      "Learn best practices for creating web applications that scale efficiently and maintain performance under heavy load.",
    thumbnail: "/talk-1.jpg",
    link: "#",
  },
  {
    id: 2,
    title: "Modern Frontend Architecture",
    summary:
      "Explore contemporary patterns and approaches for structuring frontend applications with React and Next.js.",
    thumbnail: "/talk-2.jpg",
    link: "#",
  },
];

export const relatedPosts: RelatedPost[] = [
  {
    id: 1,
    title: "Getting Started with Next.js 15",
    summary:
      "Learn the basics of Next.js 15 and its new features for building modern web applications.",
    thumbnail: "/placeholder-1.jpg",
    date: "January 5, 2026",
    readTime: "8 min read",
    content: [
      "Next.js 15 introduces groundbreaking features that revolutionize how we build web applications. The new App Router provides enhanced routing capabilities with improved performance and developer experience.",
      "Server Components are now the default, allowing you to build faster applications by reducing the amount of JavaScript sent to the client. This architectural shift enables better code splitting and lazy loading.",
      "The Turbopack bundler, now stable in Next.js 15, offers significantly faster build times compared to Webpack. Development servers start up to 700% faster, making the development experience smoother.",
      "Improved caching strategies and automatic static optimization ensure your applications load faster. The framework intelligently determines which pages can be statically generated at build time.",
      "With enhanced TypeScript support and better error messages, debugging becomes more intuitive. The developer experience has been refined based on community feedback and real-world usage patterns.",
    ],
  },
  {
    id: 2,
    title: "TypeScript Best Practices",
    summary:
      "Discover essential TypeScript patterns and practices for scalable applications.",
    thumbnail: "/placeholder-2.jpg",
    date: "January 3, 2026",
    readTime: "12 min read",
    content: [
      "TypeScript has become the de facto standard for building large-scale JavaScript applications. Understanding its type system deeply is crucial for writing maintainable code.",
      "Use strict mode to catch potential bugs early. Enable 'strict' in your tsconfig.json to activate all strict type-checking options, including strictNullChecks and strictFunctionTypes.",
      "Prefer interfaces over type aliases for object shapes. Interfaces are more extensible and provide better error messages. Use type aliases for unions, intersections, and mapped types.",
      "Leverage utility types like Partial, Pick, Omit, and Record to create flexible type definitions. These built-in helpers reduce boilerplate and make your code more expressive.",
      "Avoid using 'any' type whenever possible. If you must use it, consider 'unknown' instead, which forces you to perform type checking before using the value. This prevents runtime errors and maintains type safety.",
    ],
  },
  {
    id: 3,
    title: "Tailwind CSS Tips & Tricks",
    summary:
      "Master Tailwind CSS with these practical tips for efficient styling.",
    thumbnail: "/placeholder-3.jpg",
    date: "December 28, 2025",
    readTime: "10 min read",
    content: [
      "Tailwind CSS transforms how we approach styling by providing utility-first classes that speed up development. Understanding its core concepts unlocks tremendous productivity gains.",
      "Use the @apply directive sparingly. While it's tempting to extract repeated utility combinations, overusing it defeats the purpose of utility-first CSS. Reserve it for truly reusable component styles.",
      "Customize your theme in tailwind.config.js to match your design system. Extend colors, spacing, and breakpoints to create a consistent visual language across your application.",
      "Leverage arbitrary values with square brackets for one-off styles: 'w-[347px]' or 'top-[117px]'. This flexibility ensures you're never blocked by the framework's constraints.",
      "Use the JIT (Just-In-Time) compiler for faster builds and unlimited design possibilities. It generates styles on-demand, eliminating the need for PurgeCSS and enabling arbitrary value support.",
    ],
  },
  {
    id: 4,
    title: "React Performance Optimization",
    summary:
      "Improve your React app performance with these proven optimization techniques.",
    thumbnail: "/placeholder-4.jpg",
    date: "December 20, 2025",
    readTime: "15 min read",
    content: [
      "React performance optimization is crucial for delivering smooth user experiences. Understanding when and how to optimize prevents premature optimization while addressing real bottlenecks.",
      "Use React.memo to prevent unnecessary re-renders of functional components. Wrap components that receive the same props frequently to avoid expensive render cycles.",
      "Implement useMemo and useCallback hooks strategically. useMemo caches expensive calculations, while useCallback memoizes function references to prevent child component re-renders.",
      "Code splitting with React.lazy and Suspense reduces initial bundle size. Load components on-demand to improve Time to Interactive (TTI) and First Contentful Paint (FCP) metrics.",
      "Profile your application using React DevTools Profiler. Identify components with excessive render times and optimize them based on data, not assumptions. Measure before and after optimization to validate improvements.",
    ],
  },
  {
    id: 5,
    title: "Building Scalable APIs",
    summary: "Best practices for designing and building scalable REST APIs.",
    thumbnail: "/placeholder-5.jpg",
    date: "December 15, 2025",
    readTime: "14 min read",
    content: [
      "Designing scalable APIs requires careful planning and adherence to established patterns. A well-architected API grows with your application without requiring major refactoring.",
      "Follow RESTful principles consistently. Use appropriate HTTP methods (GET, POST, PUT, DELETE) and status codes (200, 201, 404, 500) to create intuitive, predictable endpoints.",
      "Implement versioning from day one using URL paths (/api/v1/) or headers. This allows you to evolve your API without breaking existing clients, ensuring backward compatibility.",
      "Use pagination, filtering, and sorting for collection endpoints. Limit response sizes to prevent performance degradation and provide query parameters for clients to customize results.",
      "Implement rate limiting and authentication to protect your API from abuse. Use JWT tokens or OAuth 2.0 for secure authentication, and document your security requirements clearly.",
    ],
  },
  {
    id: 6,
    title: "Modern CSS Layout Techniques",
    summary: "Explore modern CSS layout methods including Grid and Flexbox.",
    thumbnail: "/placeholder-6.jpg",
    date: "December 10, 2025",
    readTime: "11 min read",
    content: [
      "Modern CSS layout techniques have revolutionized web design, eliminating the need for complex float-based layouts and positioning hacks. Grid and Flexbox are powerful tools in your arsenal.",
      "CSS Grid excels at two-dimensional layouts. Use it when you need to control both rows and columns simultaneously. Define grid templates and place items precisely where you want them.",
      "Flexbox is perfect for one-dimensional layouts. Whether arranging items in a row or column, Flexbox provides powerful alignment and distribution capabilities with minimal code.",
      "Combine Grid and Flexbox for complex layouts. Use Grid for the overall page structure and Flexbox for component-level layouts. This hybrid approach leverages the strengths of both systems.",
      "Use CSS custom properties (variables) with Grid and Flexbox for responsive designs. Define breakpoint-specific values that adjust your layout dynamically, creating fluid, adaptable interfaces.",
    ],
  },
];
