import React from 'react';

// 예제 30 : 함수형 컴포넌트 - props 를 매개변수로 받고, render() 없이 return 으로 화면을 그린다
function R030_FunctionComponent(props) {
    let { contents } = props;
    return (
        <h2>{contents}</h2>
    )
}

export default R030_FunctionComponent;
