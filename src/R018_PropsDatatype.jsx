import React, {Component} from 'react';
import datatype from 'prop-types';

class R018_PropsDatatype extends Component {
    componentDidMount() {
        this.props.Function();      // 함수 props 는 받아서 호출해 쓴다
    }

    render() {
        let {
            String, Number, Boolean, Array, ObjectJson, Function
        } = this.props
        return (
        <div style={{padding: "0px"}}>
            <p>StringProps: {String}</p>
            <p>NumbersProps: {Number}</p>
            <span>BooleanProps: {Boolean.toString()}</span>
            <p>ArrayProps: {Array.toString()}</p>
            <p>Object JsonProps: {JSON.stringify(ObjectJson)}</p>
            <p>FunctionProps: {typeof Function}</p>
        </div>
        )
    }

    
}

// React 19 부터 propTypes 검사는 하지 않는다 (타입이 틀려도 경고 없음)
R018_PropsDatatype.propTypes = {
    String : datatype.string,
    Number: datatype.number,
    Boolean: datatype.bool,
    Array: datatype.array,
    ObjectJson : datatype.object,
    Function : datatype.func,
}

export default R018_PropsDatatype;