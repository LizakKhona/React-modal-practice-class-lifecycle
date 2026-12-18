import { Component } from "react";
import "./Modal.css"
import { createPortal } from "react-dom";

const modalRoot = document.querySelector("#modalRoot")

export class Modal extends Component {

    componentDidMount() {
        window.addEventListener("keydown", this.handleKeydown)
    }

    handleKeydown = (event) => {
        if (event.code === "Escape") {
            console.log("Натиснули на Escape");
            this.props.onClose()
        }
    }

    componentWillUnmount() {
        window.removeEventListener("keydown", this.handleKeydown);
    }


    handleBackdropClick = (event) => {
        console.log("event", event);
        console.log("event.target", event.target);
        console.log("event.currentTarget", event.currentTarget);
        if (event.target === event.currentTarget) {
            this.props.onClose()
        }
    }

    render() {
        return createPortal(
          <div className="backdrop" onClick={this.handleBackdropClick}>
            <div className="modal">{this.props.children}</div>
          </div>,
          modalRoot,
        );
    }
}