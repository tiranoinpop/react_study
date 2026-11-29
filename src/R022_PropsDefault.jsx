import React, { Component } from 'react';

// 예제 22 : props 기본값
class R022_PropsDefault extends Component {
    render() {
        let {
            ReactString,
            ReactNumber
        } = this.props
        return (
            <div style={{padding: "0px"}}>
                {ReactString}{ReactNumber}
            </div>
        )
    }
}

// 부모가 넘기지 않은(undefined) props 에만 기본값이 들어간다
R022_PropsDefault.defaultProps = {
    ReactString : "리액트",
    ReactNumber : 400,
}

export default R022_PropsDefault;
