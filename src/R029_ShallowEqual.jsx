import React, { Component } from 'react';
import { shallowEqualArrays } from 'shallow-equal';    // npm install shallow-equal

// 예제 29 : PureComponent 가 쓰는 것과 같은 "얕은 비교" 를 직접 해 본다
// 결과는 F12 → Console 에서 확인한다
class R029_ShallowEqual extends Component {
    componentDidMount() {
        const obj = { react: '200' };
        const Array1 = ['리액트', obj];
        const Array2 = ['리액트', obj];                 // Array1 과 같은 obj(같은 주소)를 담음
        const Array3 = ['리액트', { react: '200' }];    // 내용은 같지만 새로 만든 객체(다른 주소)

        console.log('Array1 === Array2 : ' + (Array1 === Array2));                          // false : 배열 주소가 다름
        console.log('shallowEqualArrays(Array1, Array2) : ' + shallowEqualArrays(Array1, Array2));  // true  : 요소끼리 === 비교
        console.log('shallowEqualArrays(Array2, Array3) : ' + shallowEqualArrays(Array2, Array3));  // false : 두 번째 요소의 주소가 다름
    }

    render() {
        return (
            <h2>[THIS IS ShallowEqual]</h2>
        )
    }
}

export default R029_ShallowEqual;
