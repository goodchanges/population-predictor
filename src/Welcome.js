import React, { Component } from 'react';

class Welcome extends Component {
  render() {
    // ✅ PROPS -> CLASS -> CHILD
    return (
      <div className="welcome-header">
        <h1>
          {/* Add a sleek "leaf" icon next to the title */}
          <i className="fa-solid fa-seedling fa-xs" style={{marginRight: '15px', color: '#1abc9c'}}></i>
          {this.props.title}
        </h1>
        <p>Enter the starting metrics below to predict future populations using a recursive exponential growth model.</p>
      </div>
    );
  }
}

export default Welcome;