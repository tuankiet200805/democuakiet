import React, { Component } from "react";

// ===== 1. Props with Functional Component =====
const MyComponent = (props) => {
  return (
    <div>
      <h1>{props.prop1}</h1>
      <p>{props.prop2}</p>
    </div>
  );
};

// ===== 2. Initial State Demo =====
class InitialStateDemo extends Component {
  state = {
    first: false,
    second: true,
  };

  render() {
    return (
      <main>
        <button disabled={this.state.first}>First</button>
        <button disabled={this.state.second}>Second</button>
      </main>
    );
  }
}

// ===== 3. Creating State Demo =====
class CreatingStateDemo extends Component {
  state = {
    heading: "React Awesomesauce (Busy)",
    content: "Loading...",
  };

  constructor() {
    super();
    setTimeout(() => {
      this.setState({
        heading: "React Awesomesauce",
        content: "Done!",
      });
    }, 3000);
  }

  render() {
    return (
      <main>
        <h2>{this.state.heading}</h2>
        <p>{this.state.content}</p>
      </main>
    );
  }
}

// ===== 4. Merging State Demo =====
class MergingStateDemo extends Component {
  state = {
    first: "loading...",
    second: "loading...",
    third: "loading...",
    fourth: "loading...",
    doneMessage: "finished!",
  };

  constructor() {
    super();
    setTimeout(() => this.setState({ first: "done!" }), 1000);
    setTimeout(() => this.setState({ second: "done!" }), 2000);
    setTimeout(() => this.setState({ third: "done!" }), 3000);
    setTimeout(() => {
      this.setState({ fourth: this.state.doneMessage });
    }, 4000);
  }

  render() {
    return (
      <ul>
        <li>First: {this.state.first}</li>
        <li>Second: {this.state.second}</li>
        <li>Third: {this.state.third}</li>
        <li>Fourth: {this.state.fourth}</li>
      </ul>
    );
  }
}

// ===== App Wrapper =====
function App() {
  return (
    <div style={{ fontFamily: "Arial", padding: "20px" }}>
      <h2>React Props & State Demo</h2>

      <h3>1. Props with Functional Component</h3>
      <MyComponent
        prop1="FPT University"
        prop2="Hello all Students!"
      />

      <h3>2. Setting Initial State</h3>
      <InitialStateDemo />

      <h3>3. Creating State (Async update)</h3>
      <CreatingStateDemo />

      <h3>4. Merging Component State</h3>
      <MergingStateDemo />
    </div>
  );
}

export default App;
