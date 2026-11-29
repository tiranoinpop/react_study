import React, { Component } from 'react';

// 예제 26 : state 를 직접 바꾼 뒤 forceUpdate() 로 render() 를 강제로 호출한다
class R026_ForceUpdate extends Component {
    constructor(props) {
        super(props);
        this.state = {
            StateString: 'react',
        }
    }

    StateChange = () => {
        this.state.StateString = '리액트';    // 직접 변경 : 여기까지는 화면 그대로
        this.forceUpdate();                    // render() 강제 호출 → 화면 갱신
    }

    render() {
        return (
            <div style={{padding: "0px"}}>
                <button onClick={(e) => this.StateChange('direct', e)}>state 직접 변경 + forceUpdate</button><br/>
                [state 변경 후 강제 화면 업데이트] StateString : {this.state.StateString}
            </div>
        )
    }
}

export default R026_ForceUpdate;
