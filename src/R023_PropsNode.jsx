import React, { Component } from 'react';

// 예제 23 : 태그 사이에 넣은 노드를 this.props.children 으로 받는다
class R023_PropsNode extends Component {
    render() {
        return (
            <div style={{padding: "0px"}}>
                {this.props.children}
            </div>
        )
    }
}

export default R023_PropsNode;
