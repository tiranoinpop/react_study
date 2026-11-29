import React, { Component, Fragment } from 'react';

// 예제 32 : 여러 요소를 return 할 때 불필요한 div 없이 하나로 묶는다
class R032_Fragments extends Component {
    render() {
        return (
            <Fragment>
                <p>P TAG</p>
                <span>SPAN TAG</span>
            </Fragment>
        )
        // 짧은 문법 : <> ... </> 도 같다
    }
}

export default R032_Fragments;
