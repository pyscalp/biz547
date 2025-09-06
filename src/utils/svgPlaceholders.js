export const generateSvgPlaceholder = (width, height, text, index) => {
  const colors = [
    '#007bff', '#6c757d', '#28a745', '#dc3545', '#ffc107', '#17a2b8'
  ];
  const bgColor = colors[index % colors.length];
  const textColor = '#ffffff';

  return `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid slice">
      <rect width="100%" height="100%" fill="${bgColor}"/>
      <text x="50%" y="50%" font-family="sans-serif" font-size="${Math.min(width, height) * 0.15}" fill="${textColor}" text-anchor="middle" dominant-baseline="middle">
        ${text} ${index + 1}
      </text>
    </svg>
  `;
};

// Function to save SVGs to public/images (This part would typically be done by a build script or manually)
// For this exercise, we'll just provide the SVG strings and assume they are placed in public/images
// In a real project, you'd generate these files or use a dynamic image service.
// For Vercel deployment, these files must exist in public/images.
// I will list the content of these files here for completeness.

// public/images/placeholder-1.svg
// <svg width="800" height="600" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
//   <rect width="100%" height="100%" fill="#007bff"/>
//   <text x="50%" y="50%" font-family="sans-serif" font-size="90" fill="#ffffff" text-anchor="middle" dominant-baseline="middle">
//     Project 1
//   </text>
// </svg>

// public/images/placeholder-2.svg
// <svg width="800" height="600" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
//   <rect width="100%" height="100%" fill="#6c757d"/>
//   <text x="50%" y="50%" font-family="sans-serif" font-size="90" fill="#ffffff" text-anchor="middle" dominant-baseline="middle">
//     Project 2
//   </text>
// </svg>

// public/images/placeholder-3.svg
// <svg width="800" height="600" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
//   <rect width="100%" height="100%" fill="#28a745"/>
//   <text x="50%" y="50%" font-family="sans-serif" font-size="90" fill="#ffffff" text-anchor="middle" dominant-baseline="middle">
//     Project 3
//   </text>
// </svg>

// public/images/placeholder-4.svg
// <svg width="800" height="600" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
//   <rect width="100%" height="100%" fill="#dc3545"/>
//   <text x="50%" y="50%" font-family="sans-serif" font-size="90" fill="#ffffff" text-anchor="middle" dominant-baseline="middle">
//     Project 4
//   </text>
// </svg>

// public/images/placeholder-5.svg
// <svg width="800" height="600" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
//   <rect width="100%" height="100%" fill="#ffc107"/>
//   <text x="50%" y="50%" font-family="sans-serif" font-size="90" fill="#ffffff" text-anchor="middle" dominant-baseline="middle">
//     Project 5
//   </text>
// </svg>

// public/images/placeholder-6.svg
// <svg width="800" height="600" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
//   <rect width="100%" height="100%" fill="#17a2b8"/>
//   <text x="50%" y="50%" font-family="sans-serif" font-size="90" fill="#ffffff" text-anchor="middle" dominant-baseline="middle">
//     Project 6
//   </text>
// </svg>

// public/favicon.svg
// <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#007bff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-briefcase"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
// Note: Briefcase is not in the allowed list. Let's use a simple circle or a generic icon from the allowed list, e.g., Globe.
// Let's use a simple circle with initials for favicon.
// <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//   <circle cx="12" cy="12" r="10" fill="#007bff"/>
//   <text x="50%" y="50%" font-family="sans-serif" font-size="12" fill="#ffffff" text-anchor="middle" dominant-baseline="middle">AS</text>
// </svg>