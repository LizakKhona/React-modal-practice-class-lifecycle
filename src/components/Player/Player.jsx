import { Component } from "react";
import React from 'react'
import ReactPlayer from 'react-player'
import "./Player.css"
import { Modal } from "../Modal/Modal";


export class Player extends Component {
  state = {
    isVideoLoaded: false,
    isShowModal: false,
  };

  componentDidUpdate(prevProps) {
    if (prevProps.url !== this.props.url) {
      this.setState({ isVideoLoaded: true });
    }
  }

    closeModal = () => {
        this.setState({isShowModal: false})
    }

  render() {
    return (
      <>
        <div onClick={() => this.setState({isShowModal: true})}>
          {this.props.url && (
            <ReactPlayer className="player" src={this.props.url} />
          )}
        </div>
        <div>
          {this.state.isShowModal && (
            <Modal onClose={this.closeModal}>
              <ReactPlayer className="playerInModal" src={this.props.url} />
            </Modal>
          )}
        </div>
      </>
    );
  }
}