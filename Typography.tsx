import React from 'react';
import { cn } from '@/lib/utils';

// ============================================================================
// HEADINGS
// ============================================================================

interface TypographyH1Props extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
}

export function TypographyH1({ 
  children, 
  className, 
  ...props 
}: TypographyH1Props) {
  return (
    <h1
      className={cn(
        "scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl",
        className
      )}
      {...props}
    >
      {children}
    </h1>
  );
}

interface TypographyH2Props extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
}

export function TypographyH2({ 
  children, 
  className, 
  ...props 
}: TypographyH2Props) {
  return (
    <h2
      className={cn(
        "scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0",
        className
      )}
      {...props}
    >
      {children}
    </h2>
  );
}

interface TypographyH3Props extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
}

export function TypographyH3({ 
  children, 
  className, 
  ...props 
}: TypographyH3Props) {
  return (
    <h3
      className={cn(
        "scroll-m-20 text-2xl font-semibold tracking-tight",
        className
      )}
      {...props}
    >
      {children}
    </h3>
  );
}

interface TypographyH4Props extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
}

export function TypographyH4({ 
  children, 
  className, 
  ...props 
}: TypographyH4Props) {
  return (
    <h4
      className={cn(
        "scroll-m-20 text-xl font-semibold tracking-tight",
        className
      )}
      {...props}
    >
      {children}
    </h4>
  );
}

// ============================================================================
// BODY TEXT
// ============================================================================

interface TypographyPProps extends React.HTMLAttributes<HTMLParagraphElement> {
  children: React.ReactNode;
}

export function TypographyP({ 
  children, 
  className, 
  ...props 
}: TypographyPProps) {
  return (
    <p
      className={cn(
        "leading-7 [&:not(:first-child)]:mt-6",
        className
      )}
      {...props}
    >
      {children}
    </p>
  );
}

interface TypographyLeadProps extends React.HTMLAttributes<HTMLParagraphElement> {
  children: React.ReactNode;
}

export function TypographyLead({ 
  children, 
  className, 
  ...props 
}: TypographyLeadProps) {
  return (
    <p
      className={cn(
        "text-xl text-muted-foreground",
        className
      )}
      {...props}
    >
      {children}
    </p>
  );
}

interface TypographyLargeProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function TypographyLarge({ 
  children, 
  className, 
  ...props 
}: TypographyLargeProps) {
  return (
    <div
      className={cn(
        "text-lg font-semibold",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

interface TypographySmallProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
}

export function TypographySmall({ 
  children, 
  className, 
  ...props 
}: TypographySmallProps) {
  return (
    <small
      className={cn(
        "text-sm font-medium leading-none",
        className
      )}
      {...props}
    >
      {children}
    </small>
  );
}

interface TypographyMutedProps extends React.HTMLAttributes<HTMLParagraphElement> {
  children: React.ReactNode;
}

export function TypographyMuted({ 
  children, 
  className, 
  ...props 
}: TypographyMutedProps) {
  return (
    <p
      className={cn(
        "text-sm text-muted-foreground",
        className
      )}
      {...props}
    >
      {children}
    </p>
  );
}

// ============================================================================
// SPECIAL ELEMENTS
// ============================================================================

interface TypographyBlockquoteProps extends React.BlockquoteHTMLAttributes<HTMLQuoteElement> {
  children: React.ReactNode;
}

export function TypographyBlockquote({ 
  children, 
  className, 
  ...props 
}: TypographyBlockquoteProps) {
  return (
    <blockquote
      className={cn(
        "mt-6 border-l-2 pl-6 italic",
        className
      )}
      {...props}
    >
      {children}
    </blockquote>
  );
}

interface TypographyInlineCodeProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
}

export function TypographyInlineCode({ 
  children, 
  className, 
  ...props 
}: TypographyInlineCodeProps) {
  return (
    <code
      className={cn(
        "relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold",
        className
      )}
      {...props}
    >
      {children}
    </code>
  );
}

interface TypographyListProps extends React.HTMLAttributes<HTMLUListElement> {
  children: React.ReactNode;
}

export function TypographyList({ 
  children, 
  className, 
  ...props 
}: TypographyListProps) {
  return (
    <ul
      className={cn(
        "my-6 ml-6 list-disc [&>li]:mt-2",
        className
      )}
      {...props}
    >
      {children}
    </ul>
  );
}

// ============================================================================
// TABLE
// ============================================================================

interface TypographyTableProps extends React.TableHTMLAttributes<HTMLTableElement> {
  children: React.ReactNode;
}

export function TypographyTable({ 
  children, 
  className, 
  ...props 
}: TypographyTableProps) {
  return (
    <div className="my-6 w-full overflow-y-auto">
      <table
        className={cn(
          "w-full",
          className
        )}
        {...props}
      >
        {children}
      </table>
    </div>
  );
}

interface TypographyTableHeaderProps extends React.HTMLAttributes<HTMLTableSectionElement> {
  children: React.ReactNode;
}

export function TypographyTableHeader({ 
  children, 
  className, 
  ...props 
}: TypographyTableHeaderProps) {
  return (
    <thead className={className} {...props}>
      {children}
    </thead>
  );
}

interface TypographyTableBodyProps extends React.HTMLAttributes<HTMLTableSectionElement> {
  children: React.ReactNode;
}

export function TypographyTableBody({ 
  children, 
  className, 
  ...props 
}: TypographyTableBodyProps) {
  return (
    <tbody className={className} {...props}>
      {children}
    </tbody>
  );
}

interface TypographyTableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
  children: React.ReactNode;
}

export function TypographyTableRow({ 
  children, 
  className, 
  ...props 
}: TypographyTableRowProps) {
  return (
    <tr
      className={cn(
        "m-0 border-t p-0 even:bg-muted",
        className
      )}
      {...props}
    >
      {children}
    </tr>
  );
}

interface TypographyTableHeadProps extends React.ThHTMLAttributes<HTMLTableCellElement> {
  children: React.ReactNode;
}

export function TypographyTableHead({ 
  children, 
  className, 
  ...props 
}: TypographyTableHeadProps) {
  return (
    <th
      className={cn(
        "border px-4 py-2 text-left font-bold [&[align=center]]:text-center [&[align=right]]:text-right",
        className
      )}
      {...props}
    >
      {children}
    </th>
  );
}

interface TypographyTableCellProps extends React.TdHTMLAttributes<HTMLTableCellElement> {
  children: React.ReactNode;
}

export function TypographyTableCell({ 
  children, 
  className, 
  ...props 
}: TypographyTableCellProps) {
  return (
    <td
      className={cn(
        "border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right",
        className
      )}
      {...props}
    >
      {children}
    </td>
  );
}
