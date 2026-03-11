import React, { Component } from 'react';
import Welcome from './Welcome';
import User from './User';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    // ✅ STATE -> CLASS -> NORMAL (Initial State)
    this.state = {
      population: 1000,
      rate: 5,
      years: 10,
      tableData: []
    };
  }

  // ✅ RECURSIVE MATHEMATICAL CALCULATION
  calculatePopulation = (currentPop, rate, years, currentYear = 1, results = []) => {
    // Base case: stop calculating when the target years are reached
    if (currentYear > years) {
      return results;
    }
    
    // Math: New Births/Growth. Rounding because decimals aren't real people!
    let growth = Math.round(currentPop * (rate / 100));
    let endPop = currentPop + growth;
    
    results.push({
      year: currentYear,
      start: currentPop,
      growth: growth,
      end: endPop
    });

    // Recursive call: Pass this year's ending population as next year's starting principal
    return this.calculatePopulation(endPop, rate, years, currentYear + 1, results);
  }

  handleCalculate = (e) => {
    e.preventDefault();
    const data = this.calculatePopulation(
      parseInt(this.state.population),
      parseFloat(this.state.rate),
      parseInt(this.state.years)
    );
    
    // ✅ STATE -> CLASS -> SETSTATE
    this.setState({ tableData: data });
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  }

  render() {
    return (
      <div className="app-container">
        {/* ✅ PROPS -> CLASS -> PARENT passing to CHILD */}
        <Welcome title="Population Growth Predictor" />

        <div className="form-container">
          {/* ✅ The calculator form */}
          <form style={{display: 'contents'}} onSubmit={this.handleCalculate}>
            
            <div className="form-group">
              <label>Starting Population: </label>
              <div className="input-icon-wrapper">
                <input type="number" name="population" value={this.state.population} onChange={this.handleChange} required />
                <i className="fa-solid fa-users"></i> {/* Add Icon */}
              </div>
            </div>
            
            <div className="form-group">
              <label>Growth Rate (%): </label>
              <div className="input-icon-wrapper">
                <input type="number" step="0.1" name="rate" value={this.state.rate} onChange={this.handleChange} required />
                <i className="fa-solid fa-chart-line"></i> {/* Add Icon */}
              </div>
            </div>
            
            <div className="form-group">
              <label>Years to Predict: </label>
              <div className="input-icon-wrapper">
                <input type="number" name="years" value={this.state.years} onChange={this.handleChange} required />
                <i className="fa-solid fa-calendar-days"></i> {/* Add Icon */}
              </div>
            </div>
            
            {/* Standardizing the button looks with a CSS class */}
            <button type="submit" className="calc-button">
              Predict Growth <i className="fa-solid fa-rocket" style={{marginLeft: '10px'}}></i>
            </button>
          </form>
        </div>

        {/* ✅ Passing the calculated table data to the functional components */}
        <User data={this.state.tableData} />
      </div>
    );
  }
}

export default App;