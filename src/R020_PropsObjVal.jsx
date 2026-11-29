import React, { Component } from 'react';
import datatype from 'prop-types';

// 예제 20 : 객체형 props
class R020_PropsObjVal extends Component {
    render() {
        let {
            ObjectJson
        } = this.props                          // render 안의 지역 변수로 꺼낸다
        return (
            <div style={{padding: "0px"}}>
                {JSON.stringify(ObjectJson)}
                <br/>
                react : {ObjectJson.react} / twohundred : {ObjectJson.twohundred}
            </div>
        )
    }
}

// shape : 객체 안의 키마다 자료형을 적는다 (React 19 에서는 경고 없음)
R020_PropsObjVal.propTypes = {
    ObjectJson : datatype.shape({
        react : datatype.string,
        twohundred : datatype.number,
    })
}

export default R020_PropsObjVal;
