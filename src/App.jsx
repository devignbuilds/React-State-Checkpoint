import React, { Component } from "react";
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      Person: {
        fullName: "John Doe",
        bio: "Passionate full-stack developer who loves React and Vite.",
        imgSrc: "https://via.placeholder.com/150",
        profession: "Software Developer",
      },
      shows: false,
      timeSinceMount: 0,
    };
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        timeSinceMount: prevState.timeSinceMount + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

  render() {
    const { Person, shows, timeSinceMount } = this.state;

    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>React + Vite Checkpoint</h1>

        <button onClick={this.toggleShow}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && (
          <div style={{ marginTop: "20px" }}>
            <img src={Person.imgSrc} alt="profile" />
            <h2>{Person.fullName}</h2>
            <h4>{Person.profession}</h4>
            <p>{Person.bio}</p>
          </div>
        )}

        <h3 style={{ marginTop: "30px" }}>
          Component mounted since: {timeSinceMount} seconds
        </h3>
      </div>
    );
  }
}

export default App;
