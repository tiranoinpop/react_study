import React, { PureComponent } from 'react';

// 예제 28 : PureComponent : 이전 값과 얕은 비교(shallow compare)해서 같으면 render() 를 건너뛴다
// 결과는 F12 → Console 의 'render() 실행' 로그로 확인한다
class R028_ReactPureComponent extends PureComponent {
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
        console.log('[PureComponent] render() 실행');
        return (
            <div style={{padding: "0px"}}>
                [PureComponent]{' '}
                <button onClick={() => this.buttonClick('String')}>문자열 변경</button>
                <button onClick={() => this.buttonClick('ArrayObject')}>객체 배열 변경</button>
            </div>
        )
    }
}

export default R028_ReactPureComponent;
