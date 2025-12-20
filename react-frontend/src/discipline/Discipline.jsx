import React from 'react';

class Discipline extends React.Component {
  render() {
    return React.createElement("div", {
            id: this.props.id,
            style: this.props.style, 
        },
        this.props.content
    );
  }
}

export default Discipline;