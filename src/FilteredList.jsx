import React, { Component } from 'react';
import List from './List';

class FilteredList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      search: "",
      type: "All"
    };
  }

  onSearch = (event) => {
    this.setState({
      search: event.target.value
    });
  }

  onFilter = (event) => {
    this.setState({
      type: event.target.value
    });
  }

  filterItem = (item) => {
    // Filter by search text
    const matchesSearch = item.name.toLowerCase().indexOf(this.state.search.toLowerCase()) !== -1;
    
    // Filter by type (All, Fruit, or Vegetable)
    const matchesType = this.state.type === "All" || item.type === this.state.type;
    
    // Item must match both filters
    return matchesSearch && matchesType;
  }

  render() {
    return (
      <div className="filter-list">
        <h1>Produce Search</h1>
        <input 
          type="text" 
          placeholder="Search" 
          onChange={this.onSearch}
        />
        <select value={this.state.type} onChange={this.onFilter}>
          <option value="All">All</option>
          <option value="Fruit">Fruit</option>
          <option value="Vegetable">Vegetable</option>
        </select>
        <List items={this.props.items.filter(this.filterItem)} />
      </div>
    );
  }
}

export default FilteredList;