import React, { Component } from 'react';

// 예제 25 : state 를 직접 바꾸면 화면이 안 바뀌고, setState() 로 바꿔야 render() 가 다시 호출된다
class R025_SetState extends Component {
    constructor(props) {
        super(props);
        this.state = {
            StateString: 'react',
        }
    }

    StateChange = (flag) => {
        if (flag === 'direct') this.state.StateString = '리액트';        // ✗ 값만 바뀜 (render 호출 안 됨)
        if (flag === 'setstate') this.setState({StateString: '리액트'});   // ✓ 값 변경 + render 호출
    }

    render() {
        return (
            <div style={{padding: "0px"}}>
                <button onClick={(e) => this.StateChange('direct', e)}>state 직접 변경</button>
                <button onClick={(e) => this.StateChange('setstate', e)}>setState로 state 변경</button><br/>
                [state 변경하기] StateString : {this.state.StateString}
            </div>
        )
    }
}

export default R025_SetState;
