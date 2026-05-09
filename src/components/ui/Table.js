'use client';

import React from 'react';
import { Table as HeroTable } from '@heroui/react';

/**
 * Reusable Table component for LibraAspire
 * Wraps HeroUI v3 Table compound components
 */
const Table = ({ 
  columns = [], 
  data = [], 
  renderCell, 
  ariaLabel = 'Data table',
  emptyContent = 'No data found.',
  className = '',
  loading = false,
  ...props 
}) => {
  return (
    <div className="w-full overflow-x-auto heroui-table-container">
      <HeroTable className={`w-full min-w-[640px] lg:min-w-full ${className}`} {...props}>
        <HeroTable.ScrollContainer className="heroui-card border border-border/50 rounded-2xl shadow-sm overflow-hidden bg-surface">
        <HeroTable.Content aria-label={ariaLabel} className="w-full text-left">
          <HeroTable.Header className="bg-slate-50/50 border-b border-border/50">
            {columns.map((col, idx) => (
              <HeroTable.Column 
                key={col.id} 
                id={col.id}
                isRowHeader={idx === 0}
                className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-secondary"
              >
                {col.label}
              </HeroTable.Column>
            ))}
          </HeroTable.Header>
          <HeroTable.Body 
            items={loading ? [] : data}
            renderEmptyState={() => (
              <div className="flex flex-col items-center justify-center py-12 text-secondary">
                {loading ? (
                  <div className="w-full space-y-4 px-6">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="flex gap-4">
                        <div className="h-4 w-full bg-slate-100 animate-pulse rounded" />
                        <div className="h-4 w-full bg-slate-100 animate-pulse rounded" />
                        <div className="h-4 w-full bg-slate-100 animate-pulse rounded" />
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm font-medium">{emptyContent}</p>
                )}
              </div>
            )}
          >
            {(item) => (
              <HeroTable.Row key={item.id} id={item.id} className="border-b border-border/30 last:border-0 hover:bg-slate-50/50 transition-colors">
                {columns.map((col) => (
                  <HeroTable.Cell key={col.id} className="px-6 py-4 text-sm text-primary font-medium">
                    {renderCell ? renderCell(item, col.id) : item[col.id]}
                  </HeroTable.Cell>
                ))}
              </HeroTable.Row>
            )}
          </HeroTable.Body>
        </HeroTable.Content>
      </HeroTable.ScrollContainer>
      </HeroTable>
    </div>
  );
};

// Attach subcomponents
Table.ScrollContainer = HeroTable.ScrollContainer;
Table.Content = HeroTable.Content;
Table.Header = HeroTable.Header;
Table.Column = HeroTable.Column;
Table.Body = HeroTable.Body;
Table.Row = HeroTable.Row;
Table.Cell = HeroTable.Cell;
Table.Footer = HeroTable.Footer;

export { Table };
