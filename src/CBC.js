import React, { Component } from 'react';

export default class CBC extends Component {
  render() {
    return (
      <div>
        <p>I am class based component {this.props.value}</p>
      </div>
    );
  }
}