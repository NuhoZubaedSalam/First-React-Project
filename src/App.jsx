import { Fragment, useState } from "react";
import "./App.css";

function App() {
    const platform = "iOS 26"
    const dummyVar = 102

    const [counter, setCounter] = useState(77)

    function increaseNumber() {
        setCounter(counter+1)
    }

    function decreaseNumber() {
        setCounter(counter-1)
    }

    return (
        <Fragment>
            <h1>Counter {counter}</h1>
            <button onClick={increaseNumber}>Increase</button>
            <button onClick={decreaseNumber}>Decrease</button>

            <Phone></Phone>
            <div>
                <h1>Hello React</h1>
            </div>
            <Device></Device>
            
            <Phone os={platform}></Phone>
            <Device></Device>
            <Device dummy={dummyVar}></Device>
        </Fragment>
    );
}

// External CSS with React
const myDesign = {
    color: 'white',
    backgroundColor: 'orange',
    fontSize: '18px', 
    textAlign: 'center'
}


function Device(props) {
    const name = "MacBook Pro 17"
    return (
        <div className="container">
            <h3 style={myDesign}>This is from "Device" {props.dummy}</h3>
            <p className="container2">Dummy text ({name})</p>
            <p>Dummy text</p>
            <p className="container2">Dummy text ({name})</p>
            <p>Dummy text</p>
        </div>
    )
}

const users = ["Alfred", "James", "Jeremy", "Carly"]

function Phone(props) {
    return (
        <div>
            <h4 style={{color: "purple", border: '2px solid green', padding: '20px'}}>My phone is running: {props.os} {users.map(user => <li key={user}>{user}</li>)}</h4>
        </div>
    )
}

export default App;
