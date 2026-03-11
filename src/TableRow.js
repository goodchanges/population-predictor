import React from 'react';

// ✅ PROPS -> FUNCTIONAL -> CHILD
const TableRow = (props) => {
  const { year, start, growth, end } = props.rowData;
  
  // Using .toLocaleString() to add commas to large numbers (e.g., 1,000)
  return (
    <tr>
      {/* Adding custom cell CSS classes for specialized styling */}
      <td className="cell-year">{year}</td>
      <td className="cell-start">{start.toLocaleString()}</td>
      
      {/* Make growth vibrant and positive with a '+' indicator */}
      <td className="cell-growth">
          <i className="fa-solid fa-arrow-up" style={{marginRight: '8px', fontSize: '0.9rem'}}></i>
          {growth.toLocaleString()}
      </td>
      
      <td className="cell-end">{end.toLocaleString()}</td>
    </tr>
  );
};

export default TableRow;