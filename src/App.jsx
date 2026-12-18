import { Component } from 'react'
import './App.css'
import { Container } from './components/Container/Container'
import { OpenBtn } from './components/OpenBtn/OpenBtn';
import { Modal } from './components/Modal/Modal';

class App extends Component {
  state = {
    isShowModal: false
  }

  toggleModal = () => {
    this.setState({ isShowModal: !this.state.isShowModal });
    console.log(this.state.isShowModal);
  }

  render() {
    return (
      <>
        <Container>
          <OpenBtn onClick={this.toggleModal} />
          {this.state.isShowModal && (
            <Modal onClose={this.toggleModal}>
              <button type="button" onClick={() => this.toggleModal()}>
                X
              </button>
              <h1>Lorem ipsum dolor sit amet.</h1>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse
                numquam nesciunt laborum suscipit neque aut.
              </p>
            </Modal>
          )}
        </Container>
      </>
    );
  }
  
}

export default App
