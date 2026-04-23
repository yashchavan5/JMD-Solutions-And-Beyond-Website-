const fs = require('fs');
const path = require('path');

const content = fs.readFileSync('src/App.jsx', 'utf-8');

const markers = [
  { name: 'StarField', comment: '// Starfield Background Component' },
  { name: 'Navbar', comment: '// Navbar Component' },
  { name: 'HeroSection', comment: '// Hero Section' },
  { name: 'ServicesSection', comment: '// Services Section' },
  { name: 'WhyChooseUsSection', comment: '// Why Choose Us Section' },
  { name: 'ClientsSection', comment: '// Clients Section' },
  { name: 'ContactSection', comment: '// Contact Section' },
  { name: 'Footer', comment: '// Footer' },
  { name: 'App', comment: '// Main App Component' }
];

if (!fs.existsSync('src/components')) {
  fs.mkdirSync('src/components');
}

const imports = `import React, { useState, useEffect, useRef } from 'react';\nimport { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';\n\n`;

for (let i = 0; i < markers.length - 1; i++) {
  const startMarker = markers[i].comment;
  const endMarker = markers[i+1].comment;
  
  const startIndex = content.indexOf(startMarker);
  const endIndex = content.indexOf(endMarker);
  
  if (startIndex === -1 || endIndex === -1) {
    console.error(`Could not find markers for ${markers[i].name}`);
    continue;
  }
  
  const componentContent = content.substring(startIndex, endIndex);
  
  const fileContent = imports + componentContent + `\nexport default ${markers[i].name};\n`;
  fs.writeFileSync(`src/components/${markers[i].name}.jsx`, fileContent);
}

// App.jsx
const appStartIndex = content.indexOf('// Main App Component');
const appContent = content.substring(appStartIndex);
const appImports = markers.slice(0, -1).map(m => `import ${m.name} from './components/${m.name}';`).join('\n');
const finalApp = `import React from 'react';\n` + appImports + `\n\n` + appContent;
fs.writeFileSync('src/App.jsx', finalApp);
console.log('Split successful');
