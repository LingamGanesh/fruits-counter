import {Component} from 'react'
import './index.css'

class FruitsCounter extends Component {
  state = {
    mangoCount: 0,
    bananaCount: 0,
  }
  EatMango = () => {
    this.setState(prevState => ({mangoCount: prevState.mangoCount + 1}))
  }
  Eatbanana = () => {
    this.setState(prevState => ({bananaCount: prevState.bananaCount + 1}))
  }
  render() {
    const {mangoCount, bananaCount} = this.state
    return (
      <div className="main-container">
        <div className="Fruits-container">
          <h1 className="main-heading">
            I'm ate <span>{mangoCount} </span>mangos <span>{bananaCount}</span>{' '}
            Banana
          </h1>
          <div className="fruit-button-container">
            <div>
              <img
                src="https://assets.ccbp.in/frontend/react-js/mango-img.png"
                className="img"
              />
              <button onClick={this.EatMango}>Eat Mango</button>
            </div>
            <div>
              <img
                src="https://assets.ccbp.in/frontend/react-js/banana-img.png"
                className="img"
              />
              <button onClick={this.Eatbanana}>Eat Banana</button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}
export default FruitsCounter
