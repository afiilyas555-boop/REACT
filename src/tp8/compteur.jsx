
import React from "react";

class Compteur extends React.Component {

    constructor() {
        super();

        this.state = {
            nombre: 0
        };
    }

    increment = () => {
        this.setState({
            nombre: this.state.nombre + 1
        });
    };

    decrement = () => {
        this.setState({
            nombre: this.state.nombre - 1
        });
    };

    render() {
        return (
            <div>
                <h1>Compteur</h1>

                <h2>{this.state.nombre}</h2>

                <button onClick={this.increment}>+</button>

                <button onClick={this.decrement}>-</button>
            </div>
        );
    }
}

export default Compteur;
