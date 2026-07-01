import React, { Component } from 'react';
import Toolbar from './Toolbar';
import ProjectList from './ProjectList';

class Portfolio extends Component {
  constructor(props) {
    super(props);
    // полный список проектов из пропсов
    this.state = {
      selectedFilter: 'All'
    };
    this.handleFilterChange = this.handleFilterChange.bind(this);
  }

  handleFilterChange(filter) {
    this.setState({ selectedFilter: filter });
  }

  getUniqueCategories() {
    // Получаем все категории из projects, добавляем "All" и убираем дубликаты
    const categories = this.props.projects.map(p => p.category);
    return ['All', ...new Set(categories)];
  }

  getFilteredProjects() {
    const { selectedFilter } = this.state;
    const { projects } = this.props;
    if (selectedFilter === 'All') {
      return projects;
    }
    return projects.filter(p => p.category === selectedFilter);
  }

  render() {
    const filters = this.getUniqueCategories();
    const filteredProjects = this.getFilteredProjects();

    return (
      <div className="portfolio">
        <Toolbar
          filters={filters}
          selected={this.state.selectedFilter}
          onSelectFilter={this.handleFilterChange}
        />
        <ProjectList projects={filteredProjects} />
      </div>
    );
  }
}

export default Portfolio;
