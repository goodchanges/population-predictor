import React from 'react';
import TableRow from './TableRow'; 

// ✅ PROPS -> FUNCTIONAL -> PARENT
const User = (props) => {
  return (
    <div className="table-container">
      <h2>Demographic Projection Table</h2>
      {props.data.length > 0 ? (
        // Add custom class "vibrant-table" for the new styling
        <table border="1" className="vibrant-table">
          <thead>
            <tr>
              <th style={{textAlign: 'center'}}>Year</th>
              <th>Starting Population</th>
              <th>New Births/Growth</th>
              <th>Ending Population</th>
            </tr>
          </thead>
          <tbody>
            {/* Iterating through data and passing props to the Functional Child */}
            {props.data.map((row, index) => (
              <TableRow key={index} rowData={row} />
            ))}
          </tbody>
        </table>
      ) : (
        // Add class "no-data" for clean placeholder styling
        <p className="no-data">Please click Predict Growth to generate the table.</p>
      )}
    </div>
  );
};

export default User;