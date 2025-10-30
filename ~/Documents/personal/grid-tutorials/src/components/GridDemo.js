'use client';

import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus, vs } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useTheme } from 'next-themes';

const DemoComponents = {
  'display-grid': DisplayGridDemo,
  'template-columns': TemplateColumnsDemo,
  'template-rows': TemplateRowsDemo,
  'template-areas': TemplateAreasDemo,
  'grid-template': GridTemplateDemo,
  'gap': GapDemo,
  'row-gap': RowGapDemo,
  'column-gap': ColumnGapDemo,
  'auto-columns': AutoColumnsDemo,
  'auto-rows': AutoRowsDemo,
  'auto-flow': AutoFlowDemo,
  'grid-shorthand': GridShorthandDemo,
  'row-start': RowStartDemo,
  'row-end': RowEndDemo,
  'column-start': ColumnStartDemo,
  'column-end': ColumnEndDemo,
  'grid-row': GridRowDemo,
  'grid-column': GridColumnDemo,
  'grid-area': GridAreaDemo,
  'justify-items': JustifyItemsDemo,
  'align-items': AlignItemsDemo,
  'place-items': PlaceItemsDemo,
  'justify-content': JustifyContentDemo,
  'align-content': AlignContentDemo,
  'place-content': PlaceContentDemo,
  'justify-self': JustifySelfDemo,
  'align-self': AlignSelfDemo,
  'place-self': PlaceSelfDemo,
  'minmax': MinmaxDemo,
  'repeat': RepeatDemo,
  'fit-content': FitContentDemo,
  'subgrid': SubgridDemo,
};

export default function GridDemo({ property }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  
  const DemoComponent = DemoComponents[property.demo] || DefaultDemo;
  
  return (
    <div className="w-full space-y-6">
      <div className="prose prose-lg max-w-none dark:prose-invert">
        <ReactMarkdown
          components={{
            strong: ({ children }) => (
              <strong className="text-purple-600 dark:text-purple-400 font-bold">
                {children}
              </strong>
            ),
            code: ({ children }) => (
              <code className="bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 px-1.5 py-0.5 rounded text-sm font-mono">
                {children}
              </code>
            ),
          }}
        >
          {property.description}
        </ReactMarkdown>
      </div>
      
      <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 p-6 rounded-2xl border-2 border-purple-200 dark:border-purple-800 shadow-xl">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-purple-900 dark:text-purple-100 mb-2 flex items-center gap-2">
            <span className="text-2xl">{property.icon}</span>
            Interactive Demo
          </h3>
          <p className="text-sm text-purple-700 dark:text-purple-300">
            Watch the grid transform as you interact with the property!
          </p>
        </div>
        
        <DemoComponent property={property} />
        
        {property.examples && (
          <div className="mt-6 space-y-4">
            <h4 className="text-sm font-semibold text-purple-900 dark:text-purple-100">
              Try different values:
            </h4>
            <div className="flex flex-wrap gap-2">
              {property.examples.map((example, idx) => (
                <ExampleButton
                  key={idx}
                  example={example}
                  property={property}
                />
              ))}
            </div>
          </div>
        )}
      </div>
      
      <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800">
        <h4 className="text-sm font-semibold mb-2 text-gray-900 dark:text-gray-100">
          Syntax:
        </h4>
        <SyntaxHighlighter
          language="css"
          style={isDark ? vscDarkPlus : vs}
          customStyle={{
            borderRadius: '0.5rem',
            fontSize: '0.875rem',
            padding: '1rem',
          }}
        >
          {property.syntax}
        </SyntaxHighlighter>
      </div>
    </div>
  );
}

function ExampleButton({ example, property }) {
  return (
    <button className="px-3 py-1.5 text-xs font-medium bg-purple-200 dark:bg-purple-800 text-purple-900 dark:text-purple-100 rounded-lg hover:bg-purple-300 dark:hover:bg-purple-700 transition-colors">
      {example.label}
    </button>
  );
}

// Default Demo Component
function DefaultDemo({ property }) {
  return (
    <div className="grid grid-cols-3 gap-4 p-4 bg-white dark:bg-gray-800 rounded-lg">
      {[1, 2, 3, 4, 5, 6].map((num) => (
        <motion.div
          key={num}
          className="bg-purple-500 dark:bg-purple-600 rounded-lg p-4 text-white font-bold flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: num * 0.1 }}
        >
          {num}
        </motion.div>
      ))}
    </div>
  );
}

// Individual Demo Components
function DisplayGridDemo() {
  return (
    <div className="grid grid-cols-3 gap-4 p-6 bg-white dark:bg-gray-800 rounded-lg min-h-[200px]">
      {[1, 2, 3, 4, 5, 6].map((num) => (
        <motion.div
          key={num}
          className="bg-gradient-to-br from-purple-400 to-purple-600 dark:from-purple-500 dark:to-purple-700 rounded-lg p-4 text-white font-bold flex items-center justify-center shadow-lg"
          whileHover={{ scale: 1.05, rotate: 2 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: num * 0.1 }}
        >
          <span className="text-2xl">🎯</span>
        </motion.div>
      ))}
    </div>
  );
}

function TemplateColumnsDemo({ property }) {
  const [value, setValue] = React.useState('repeat(3, 1fr)');
  
  return (
    <div className="space-y-4">
      <div className="flex gap-2 flex-wrap">
        {property.examples.map((ex, idx) => (
          <button
            key={idx}
            onClick={() => setValue(ex.value)}
            className="px-3 py-1.5 text-xs bg-purple-200 dark:bg-purple-800 text-purple-900 dark:text-purple-100 rounded hover:bg-purple-300 dark:hover:bg-purple-700"
          >
            {ex.label}
          </button>
        ))}
      </div>
      <div
        className="grid gap-4 p-6 bg-white dark:bg-gray-800 rounded-lg"
        style={{ gridTemplateColumns: value }}
      >
        {[1, 2, 3, 4, 5, 6].map((num) => (
          <motion.div
            key={num}
            className="bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg p-6 text-white font-bold text-center"
            whileHover={{ scale: 1.05 }}
            layout
          >
            Item {num}
          </motion.div>
        ))}
      </div>
      <code className="block text-xs text-purple-700 dark:text-purple-300 bg-purple-100 dark:bg-purple-900 p-2 rounded">
        grid-template-columns: {value};
      </code>
    </div>
  );
}

function TemplateRowsDemo() {
  return (
    <div className="grid grid-cols-3 gap-4 p-6 bg-white dark:bg-gray-800 rounded-lg" style={{ gridTemplateRows: 'repeat(3, 100px)' }}>
      {[1, 2, 3, 4, 5, 6].map((num) => (
        <motion.div
          key={num}
          className="bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg p-4 text-white font-bold flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: num * 0.1 }}
        >
          Row {Math.ceil(num / 2)}
        </motion.div>
      ))}
    </div>
  );
}

function TemplateAreasDemo() {
  return (
    <div
      className="grid gap-4 p-6 bg-white dark:bg-gray-800 rounded-lg"
      style={{
        gridTemplateAreas: `
          "header header header"
          "sidebar main main"
          "footer footer footer"
        `,
        gridTemplateRows: '60px 1fr 60px',
        gridTemplateColumns: '200px 1fr 1fr',
      }}
    >
      <motion.div
        className="bg-gradient-to-r from-purple-500 to-purple-700 rounded-lg p-4 text-white font-bold flex items-center justify-center"
        style={{ gridArea: 'header' }}
        whileHover={{ scale: 1.02 }}
      >
        📰 Header
      </motion.div>
      <motion.div
        className="bg-purple-400 rounded-lg p-4 text-white font-bold flex items-center justify-center"
        style={{ gridArea: 'sidebar' }}
        whileHover={{ scale: 1.02 }}
      >
        📋 Sidebar
      </motion.div>
      <motion.div
        className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg p-4 text-white font-bold flex items-center justify-center"
        style={{ gridArea: 'main' }}
        whileHover={{ scale: 1.02 }}
      >
        📄 Main Content
      </motion.div>
      <motion.div
        className="bg-purple-500 rounded-lg p-4 text-white font-bold flex items-center justify-center"
        style={{ gridArea: 'footer' }}
        whileHover={{ scale: 1.02 }}
      >
        👣 Footer
      </motion.div>
    </div>
  );
}

// Add more demo components...
// For brevity, I'll create simplified versions and expand them

function GapDemo({ property }) {
  const [gap, setGap] = React.useState('20px');
  
  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {property.examples.map((ex, idx) => (
          <button
            key={idx}
            onClick={() => setGap(ex.value)}
            className="px-3 py-1.5 text-xs bg-purple-200 dark:bg-purple-800 text-purple-900 dark:text-purple-100 rounded"
          >
            {ex.label}
          </button>
        ))}
      </div>
      <div
        className="grid grid-cols-3 bg-white dark:bg-gray-800 rounded-lg p-6"
        style={{ gap }}
      >
        {[1, 2, 3, 4, 5, 6].map((num) => (
          <motion.div
            key={num}
            className="bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg p-6 text-white font-bold flex items-center justify-center"
            whileHover={{ scale: 1.1 }}
          >
            {num}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// Continue with other demo components (abbreviated for space)
function AutoFlowDemo({ property }) {
  const [flow, setFlow] = React.useState('row');
  
  return (
    <div className="space-y-4">
      <div className="flex gap-2 flex-wrap">
        {property.examples.map((ex, idx) => (
          <button
            key={idx}
            onClick={() => setFlow(ex.value)}
            className="px-3 py-1.5 text-xs bg-purple-200 dark:bg-purple-800 text-purple-900 dark:text-purple-100 rounded"
          >
            {ex.label}
          </button>
        ))}
      </div>
      <div
        className="grid grid-cols-4 gap-4 p-6 bg-white dark:bg-gray-800 rounded-lg"
        style={{ gridAutoFlow: flow }}
      >
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
          <motion.div
            key={num}
            className={`bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg p-4 text-white font-bold flex items-center justify-center ${
              num === 5 ? 'col-span-2' : num === 7 ? 'row-span-2' : ''
            }`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: num * 0.05 }}
          >
            {num}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// Simplified versions of remaining demos - I'll need to add React import and expand all
// Let me create a comprehensive file with all demos properly implemented

