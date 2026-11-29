import React, { Component } from 'react';
import datatype from 'prop-types';

// 예제 21 : 필수 props
class R021_PropsRequired extends Component {
    render() {
        let {
            ReactString
        } = this.props
        return (
            <div style={{padding: "0px"}}>
                ReactString : {ReactString === undefined ? '(전달받지 못함 : undefined)' : ReactString}
            </div>
        )
    }
}

// 자료형 뒤에 .isRequired 를 붙이면 "꼭 넘겨야 하는 값" (React 19 에서는 경고 없음)
R021_PropsRequired.propTypes = {
    ReactString : datatype.string.isRequired,
}

export default R021_PropsRequired;
