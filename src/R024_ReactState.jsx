import React, { Component } from 'react';

// 예제 24 : state 초기화와 사용
class R024_ReactState extends Component {
    constructor(props) {
        super(props);
        this.state = {
            StateString: this.props.reactString,    // 부모가 준 props 로 초기값을 정함
            StateNumber: 200,
        }
    }

    render() {
        return (
            <div style={{padding: "0px"}}>
                {this.state.StateString}{this.state.StateNumber}
            </div>
        )
    }
}

export default R024_ReactState;
