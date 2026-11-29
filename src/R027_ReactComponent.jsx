import React, { Component } from 'react';

// 예제 27 : Component : setState 를 부르면 값이 같아도 항상 render() 를 다시 호출한다
// 결과는 F12 → Console 의 'render() 실행' 로그로 확인한다
class R027_ReactComponent extends Component {
    constructor(props) {
        super(props);
        this.state = {
            StateString: 'react',
            StateArrayObj: ['react', { react: '200' }],
        }
    }

    buttonClick = (type) => {
        if (type === 'String') {
            this.setState({ StateString: 'react' });                          // 같은 문자열
        } else {
            this.setState({ StateArrayObj: ['react', { react: '200' }] });    // 내용은 같지만 새로 만든 배열
        }
    }

    render() {
        console.log('[Component] render() 실행');
        return (
            <div style={{padding: "0px"}}>
                [Component]{' '}
                <button onClick={() => this.buttonClick('String')}>문자열 변경</button>
                <button onClick={() => this.buttonClick('ArrayObject')}>객체 배열 변경</button>
            </div>
        )
    }
}

export default R027_ReactComponent;
