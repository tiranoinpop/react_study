import React, { Component } from 'react';

// 예제 33 : 배열에 담아 둔 element 들을 map() 으로 나열한다
class R033_ReturnMap extends Component {
    render() {
        const element_Array = [
            <li key="1">react</li>,          // key : 목록의 각 항목을 구분하는 값 (없으면 콘솔 경고)
            <li key="2">200</li>,
            <li key="3">Array map</li>,
        ]
        return (
            <ul>
                {element_Array.map((array_val) => array_val)}
            </ul>
        )
    }
}

export default R033_ReturnMap;
