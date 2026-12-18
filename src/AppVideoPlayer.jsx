import { Component } from "react";
import { Container } from "./components/Container/Container";
import { VideoList } from "./components/VideoList/VideoList";
import videos from "./videos.json"
import {Player} from "./components/Player/Player";


class AppVideoPlayer extends Component {
    state = {
        selectedVideo: null
    }

    selectVideo = (link) => {
        this.setState({ selectedVideo: link});
    }

    render() {
        return (
            <Container>
                <h1 style={{fontSize: 35}}>Вибране відео: {this.state.selectedVideo}</h1>
                <VideoList videos={videos} onSelect={this.selectVideo} />
                <Player url={this.state.selectedVideo} />
            </Container>
        )
    }
}
export default AppVideoPlayer