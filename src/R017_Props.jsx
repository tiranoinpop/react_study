import React, { Component} from 'react';

class R017_Props extends Component {
    render() {
        let text = this.props.message;     // this.props : React 가 정한 것 / message : 내가 정한 이름
        text += ' from App.js'
        return (
            <div>{text}</div>
        )
    }
}

export default R017_Props;